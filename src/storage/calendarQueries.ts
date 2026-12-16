import { normalizeCalendarDay, safeNormalizeCalendarDay } from '@/src/schemas/calendarDaySchema';
import { getCalendarDbKey } from '@/src/storage/secureSecrets';
import type { Appointment, CalendarDay } from '@/src/types/calendarItemTypes';
import type { CycleDataRow } from '@/src/types/insightsTypes';
import { fillDateGaps } from '@/src/utils/calendarDayHelpers';
import {
  CALENDAR_HISTORY_START,
  getFirstDayOfMonthYearsAgo,
  getIsoDateDaysAgo,
  getIsoDateMonthsAhead,
  getTodayIsoDate,
  isoToLocalDateYmd,
} from '@/src/utils/datesHelper';
import { File, Paths } from 'expo-file-system';
import * as SQLite from 'expo-sqlite';
import type { RawCalendarDayRow } from './calendarTypes';

// ── Singleton connection ─────────────────────────────────────────────────────

let _db: SQLite.SQLiteDatabase | null = null;
/** In-flight open so concurrent callers share one native handle (Android NPE). */
let _dbOpenPromise: Promise<SQLite.SQLiteDatabase> | null = null;
/** Ensure plaintext → SQLCipher migration runs at most once per JS session. */
let _plaintextMigrationAttempted = false;


const CALENDAR_DB_NAME = 'calendar.sqlite';
/** Side file used while building the encrypted copy; plaintext is kept until swap. */
const CALENDAR_DB_MIGRATING_NAME = 'calendar.migrating.sqlite';
const PLAINTEXT_MIGRATION_BACKUP_NAME = 'calendar-plaintext-migration-backup.json';

const isDeadNativeDbError = (err: unknown): boolean => {
  const msg = err instanceof Error ? err.message : String(err);
  return (
    msg.includes('NullPointerException') ||
    msg.includes('NativeDatabase.prepareAsync') ||
    msg.includes('shared object that was already released')
  );
};

const isLikelyPlaintextOrKeyError = (err: unknown): boolean => {
  const msg = (err instanceof Error ? err.message : String(err)).toLowerCase();
  return (
    msg.includes('file is not a database') ||
    msg.includes('not a database') ||
    msg.includes('file is encrypted') ||
    msg.includes('sqlite_notadb') ||
    msg.includes('error code 26')
  );
};

const deleteCalendarDbFiles = async (databaseName = CALENDAR_DB_NAME): Promise<void> => {
  try {
    await SQLite.deleteDatabaseAsync(databaseName);
    console.log(`[calendarQueries] Deleted ${databaseName}`);
  } catch (err) {
    console.warn(`[calendarQueries] Failed deleting ${databaseName}`, err);
  }
};

/**
 * Apply SQLCipher key immediately after open, before any other SQL.
 * Verifies the binary actually includes SQLCipher.
 */
const applyCalendarDbKey = async (db: SQLite.SQLiteDatabase): Promise<string> => {
  const cipher = await db.getFirstAsync<{ cipher_version: string }>(
    'PRAGMA cipher_version',
  );
  if (cipher == null) {
    throw new Error(
      'SQLCipher is not available in this build. Set useSQLCipher in the expo-sqlite plugin and rebuild the native app.',
    );
  }
  console.log('[calendarQueries] SQLCipher version:', cipher.cipher_version);

  const key = await getCalendarDbKey();
  console.log('[calendarQueries] Applying PRAGMA key (length):', key.length);
  await db.execAsync(`PRAGMA key = '${key}'`);
  return key;
};

type PlaintextDump = {
  calendarDays: Record<string, unknown>[];
  cycleData: Record<string, unknown>[];
  reminders: Record<string, unknown>[];
};

const migrationBackupFile = () =>
  new File(Paths.document, PLAINTEXT_MIGRATION_BACKUP_NAME);

const writeMigrationBackup = async (dump: PlaintextDump): Promise<void> => {
  const file = migrationBackupFile();
  if (file.exists) {
    file.delete();
  }
  file.create();
  await file.write(JSON.stringify(dump));
  console.log(
    `[calendarQueries] Wrote plaintext migration backup days=${dump.calendarDays.length} cycles=${dump.cycleData.length} reminders=${dump.reminders.length}`,
  );
};

const readMigrationBackup = (): PlaintextDump | null => {
  const file = migrationBackupFile();
  if (!file.exists) return null;
  try {
    const parsed = JSON.parse(file.textSync()) as Partial<PlaintextDump>;
    if (!Array.isArray(parsed.calendarDays) || !Array.isArray(parsed.cycleData)) {
      return null;
    }
    return {
      calendarDays: parsed.calendarDays,
      cycleData: parsed.cycleData,
      reminders: Array.isArray(parsed.reminders) ? parsed.reminders : [],
    };
  } catch (err) {
    console.warn('[calendarQueries] Failed reading plaintext migration backup', err);
    return null;
  }
};

const clearMigrationBackup = (): void => {
  const file = migrationBackupFile();
  if (file.exists) {
    file.delete();
    console.log('[calendarQueries] Cleared plaintext migration backup');
  }
};

const toFiniteInt = (value: unknown, fallback: number): number => {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
};

/** Insert dump rows; skips invalid PKs / NOT NULL fields instead of aborting the whole migration. */
const insertDumpIntoEncryptedDb = async (
  db: SQLite.SQLiteDatabase,
  dump: PlaintextDump,
): Promise<{ days: number; cycles: number; reminders: number }> => {
  await initCalendarSchema(db);
  let days = 0;
  let cycles = 0;
  let reminders = 0;

  await db.withTransactionAsync(async () => {
    for (const row of dump.calendarDays) {
      if (row.date == null || row.date === '') {
        console.warn('[calendarQueries] Skipping CalendarDay with empty date during cipher migration');
        continue;
      }
      await db.runAsync(
        `INSERT OR REPLACE INTO CalendarDay (
          date, note, isBleeding, isPredictedBleedingDay, bleeding, emotions,
          body, sexualActivity, contraception, tests, appointments
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          String(row.date),
          (row.note as string | null) ?? null,
          toFiniteInt(row.isBleeding, 0),
          toFiniteInt(row.isPredictedBleedingDay, 0),
          (row.bleeding as string | null) ?? null,
          (row.emotions as string | null) ?? null,
          (row.body as string | null) ?? null,
          (row.sexualActivity as string | null) ?? null,
          (row.contraception as string | null) ?? null,
          (row.tests as string | null) ?? null,
          (row.appointments as string | null) ?? '[]',
        ],
      );
      days += 1;
    }

    for (const row of dump.cycleData) {
      if (row.startDate == null || row.startDate === '') {
        console.warn('[calendarQueries] Skipping CycleData with empty startDate during cipher migration');
        continue;
      }
      await db.runAsync(
        `INSERT OR REPLACE INTO CycleData (
          startDate, endDate, cycleLength, periodLength, isCompleted
        ) VALUES (?, ?, ?, ?, ?)`,
        [
          String(row.startDate),
          (row.endDate as string | null) ?? null,
          row.cycleLength == null ? null : toFiniteInt(row.cycleLength, 0),
          toFiniteInt(row.periodLength, 0),
          toFiniteInt(row.isCompleted, 0),
        ],
      );
      cycles += 1;
    }

    for (const row of dump.reminders ?? []) {
      if (row.id == null || row.id === '') {
        console.warn('[calendarQueries] Skipping Reminder with empty id during cipher migration');
        continue;
      }
      if (row.title == null || row.title === '') {
        console.warn(
          `[calendarQueries] Skipping Reminder id=${String(row.id)} with empty title during cipher migration`,
        );
        continue;
      }
      if (row.date == null || row.date === '') {
        console.warn(
          `[calendarQueries] Skipping Reminder id=${String(row.id)} with empty date during cipher migration`,
        );
        continue;
      }
      await db.runAsync(
        `INSERT OR REPLACE INTO Reminder (
          id, title, details, date, time, repeat, notificationId
        ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          String(row.id),
          String(row.title),
          (row.details as string | null) ?? null,
          String(row.date),
          (row.time as string | null) ?? null,
          (row.repeat as string | null) ?? 'none',
          (row.notificationId as string | null) ?? null,
        ],
      );
      reminders += 1;
    }
  });

  const dayCount = await db.getFirstAsync<{ c: number }>('SELECT COUNT(*) AS c FROM CalendarDay');
  const cycleCount = await db.getFirstAsync<{ c: number }>('SELECT COUNT(*) AS c FROM CycleData');
  const reminderCount = await db.getFirstAsync<{ c: number }>('SELECT COUNT(*) AS c FROM Reminder');
  if (
    (dayCount?.c ?? 0) < days ||
    (cycleCount?.c ?? 0) < cycles ||
    (reminderCount?.c ?? 0) < reminders
  ) {
    throw new Error(
      `[calendarQueries] Encrypted DB verify failed (expected days>=${days} cycles>=${cycles} reminders>=${reminders}, got days=${dayCount?.c} cycles=${cycleCount?.c} reminders=${reminderCount?.c})`,
    );
  }

  return { days, cycles, reminders };
};

const buildEncryptedMigratingDb = async (dump: PlaintextDump): Promise<void> => {
  await deleteCalendarDbFiles(CALENDAR_DB_MIGRATING_NAME);

  const encrypted = await SQLite.openDatabaseAsync(CALENDAR_DB_MIGRATING_NAME, {
    useNewConnection: true,
  });
  try {
    await applyCalendarDbKey(encrypted);
    const inserted = await insertDumpIntoEncryptedDb(encrypted, dump);
    await encrypted.execAsync('PRAGMA wal_checkpoint(FULL)');
    console.log(
      `[calendarQueries] Encrypted migrating DB ready days=${inserted.days} cycles=${inserted.cycles} reminders=${inserted.reminders}`,
    );
  } finally {
    await encrypted.closeAsync().catch(() => {});
  }
};

/**
 * expo-sqlite returns a filesystem path on Android/iOS (e.g. …/files/SQLite).
 * expo-file-system File requires an absolute file:// URI — plain paths throw
 * "URI is not absolute" on Android.
 */
const toFileUri = (pathOrUri: string): string => {
  if (pathOrUri.startsWith('file:')) {
    return pathOrUri;
  }
  const absolute = pathOrUri.startsWith('/') ? pathOrUri : `/${pathOrUri}`;
  return `file://${absolute}`;
};

/** Replace plaintext calendar.sqlite with the verified migrating encrypted file. */
const swapMigratingDbIntoPlace = async (): Promise<void> => {
  const dbDir = SQLite.defaultDatabaseDirectory;
  if (dbDir == null || dbDir === '') {
    throw new Error('[calendarQueries] defaultDatabaseDirectory unavailable for DB swap');
  }

  const dbDirUri = toFileUri(dbDir);
  const migrating = new File(dbDirUri, CALENDAR_DB_MIGRATING_NAME);
  const main = new File(dbDirUri, CALENDAR_DB_NAME);
  if (!migrating.exists) {
    throw new Error('[calendarQueries] Migrating encrypted DB file missing before swap');
  }

  const bytes = migrating.bytesSync();
  if (main.exists) {
    main.delete();
  }
  // Remove leftover WAL/SHM from the old plaintext handle if present.
  for (const suffix of ['-wal', '-shm']) {
    const side = new File(dbDirUri, `${CALENDAR_DB_NAME}${suffix}`);
    if (side.exists) side.delete();
  }

  main.create();
  await main.write(bytes);

  migrating.delete();
  for (const suffix of ['-wal', '-shm']) {
    const side = new File(dbDirUri, `${CALENDAR_DB_MIGRATING_NAME}${suffix}`);
    if (side.exists) side.delete();
  }
};

/**
 * If a previous cipher migration died after deleting plaintext, re-import from
 * the durable JSON backup into calendar.sqlite.
 */
const restoreFromMigrationBackupIfNeeded = async (): Promise<boolean> => {
  const dump = readMigrationBackup();
  if (!dump) return false;
  if (
    dump.calendarDays.length === 0 &&
    dump.cycleData.length === 0 &&
    dump.reminders.length === 0
  ) {
    clearMigrationBackup();
    return false;
  }

  console.warn(
    `[calendarQueries] Restoring calendar from plaintext migration backup days=${dump.calendarDays.length} cycles=${dump.cycleData.length} reminders=${dump.reminders.length}`,
  );

  await deleteCalendarDbFiles(CALENDAR_DB_NAME);
  const encrypted = await SQLite.openDatabaseAsync(CALENDAR_DB_NAME, {
    useNewConnection: true,
  });
  try {
    await applyCalendarDbKey(encrypted);
    await insertDumpIntoEncryptedDb(encrypted, dump);
  } finally {
    await encrypted.closeAsync().catch(() => {});
  }
  clearMigrationBackup();
  return true;
};

/**
 * If an older plaintext calendar.sqlite exists, copy its rows into a new
 * encrypted DB (same filename) using the per-device SecureStore key.
 *
 * Safety: plaintext is not removed until a verified encrypted side-file exists.
 * A JSON backup is also written first for crash recovery.
 */
const migratePlaintextCalendarDbIfNeeded = async (): Promise<void> => {
  if (_plaintextMigrationAttempted) return;
  _plaintextMigrationAttempted = true;

  // Recover from a previous interrupted migration before touching plaintext.
  try {
    if (await restoreFromMigrationBackupIfNeeded()) {
      return;
    }
  } catch (err) {
    console.error(`[calendarQueries] Backup restore failed`, err);
  }

  let plain: SQLite.SQLiteDatabase | null = null;
  try {
    plain = await SQLite.openDatabaseAsync(CALENDAR_DB_NAME, {
      useNewConnection: true,
    });
    // Readable without a key ⇒ plaintext (or empty new file).
    await plain.getFirstAsync('SELECT 1 AS ok');
  } catch {
    if (plain) {
      try {
        await plain.closeAsync();
      } catch {
        /* ignore */
      }
    }
    console.log(
      '[calendarQueries] Existing DB is not plaintext (likely already encrypted); skip migration',
    );
    return;
  }

  try {
    const tables = await plain.getAllAsync<{ name: string }>(
      "SELECT name FROM sqlite_master WHERE type='table'",
    );
    const tableNames = new Set(tables.map((t) => t.name));
    console.log('[calendarQueries] Plaintext tables:', [...tableNames]);

    if (!tableNames.has('CalendarDay') && !tableNames.has('CycleData') && !tableNames.has('Reminder')) {
      console.log(
        '[calendarQueries] Plaintext DB has no calendar tables; will recreate encrypted',
      );
      await plain.closeAsync();
      plain = null;
      await deleteCalendarDbFiles();
      return;
    }

    const dump: PlaintextDump = {
      calendarDays: tableNames.has('CalendarDay')
        ? await plain.getAllAsync('SELECT * FROM CalendarDay')
        : [],
      cycleData: tableNames.has('CycleData')
        ? await plain.getAllAsync('SELECT * FROM CycleData')
        : [],
        reminders: tableNames.has('Reminder')
        ? await plain.getAllAsync('SELECT * FROM Reminder')
        : [],
    };
    console.log(
      `[calendarQueries] Migrating plaintext → encrypted: days=${dump.calendarDays.length} cycles=${dump.cycleData.length} reminders=${dump.reminders.length}`,
    );

    // Durable backup BEFORE any destructive sqlite work.
    await writeMigrationBackup(dump);

    await plain.closeAsync();
    plain = null;

    // Build encrypted copy beside the plaintext file (plaintext still on disk).
    await buildEncryptedMigratingDb(dump);

    // Only now replace plaintext with the verified encrypted bytes.
    await swapMigratingDbIntoPlace();
    clearMigrationBackup();
    console.log('[calendarQueries] Plaintext → encrypted migration complete');
  } catch (err) {
    if (plain) {
      try {
        await plain.closeAsync();
      } catch {
        /* ignore */
      }
    }
    await deleteCalendarDbFiles(CALENDAR_DB_MIGRATING_NAME).catch(() => {});
    console.error(`[calendarQueries] Plaintext → encrypted migration failed`, err);
    throw err;
  }
};

const openEncryptedCalendarDb = async (
  useNewConnection: boolean,
): Promise<SQLite.SQLiteDatabase> => {
  const db = await SQLite.openDatabaseAsync(
    CALENDAR_DB_NAME,
    useNewConnection ? { useNewConnection: true } : undefined,
  );
  await applyCalendarDbKey(db);
  await initCalendarSchema(db);
  // prepareAsync-based ping — execAsync can silently "succeed" on a dead handle.
  await db.getFirstAsync('SELECT 1 AS ok');
  return db;
};

const createAndInitCalendarDb = async (
  useNewConnection: boolean,
): Promise<SQLite.SQLiteDatabase> => {
  try {
    return await openEncryptedCalendarDb(useNewConnection);
  } catch (err) {
    if (!isLikelyPlaintextOrKeyError(err)) throw err;
    console.warn(
      '[calendarQueries] Encrypted open failed; attempting plaintext migration',
      err,
    );
    await migratePlaintextCalendarDbIfNeeded();
    return openEncryptedCalendarDb(true);
  }
};

/**
 * Returns the shared calendar.sqlite connection. Opens and initialises the
 * schema on the first call; returns the cached instance on subsequent calls.
 * Does NOT use SQLiteProvider / useSQLiteContext so it can be called from
 * anywhere — Home, Calendar, useTrackForm, and the migration script — without
 * competing with the info tab's zipcode.db provider.
 *
 * Concurrent first opens are coalesced. On Android, a poisoned cached native
 * handle (expo-sqlite NPE) is recovered once via `useNewConnection: true`.
 */
export const openCalendarDb = async (): Promise<SQLite.SQLiteDatabase> => {
  if (_db) {
    return _db;
  }
  if (_dbOpenPromise) {
    return _dbOpenPromise;
  }

  _dbOpenPromise = (async () => {
    try {
      let db: SQLite.SQLiteDatabase;
      try {
        db = await createAndInitCalendarDb(false);
      } catch (err) {
        if (!isDeadNativeDbError(err)) throw err;
        console.warn(
          '[calendarQueries] calendar.sqlite native handle dead; reopening with useNewConnection',
        );
        db = await createAndInitCalendarDb(true);
      }
      _db = db;
      return db;
    } catch (err) {
      _dbOpenPromise = null;
      throw err;
    }
  })();

  return _dbOpenPromise;
};

/** Drop the JS singleton so the next open can recover a dead Android handle. */
export const resetCalendarDb = (): void => {
  _db = null;
  _dbOpenPromise = null;
};

/**
 * Run a calendar DB operation; on Android native-handle NPE, reset and retry once.
 */
export const withCalendarDb = async <T>(
  fn: (db: SQLite.SQLiteDatabase) => Promise<T>,
): Promise<T> => {
  try {
    return await fn(await openCalendarDb());
  } catch (err) {
    if (!isDeadNativeDbError(err)) throw err;
    console.warn('[calendarQueries] Retrying after dead native DB handle');
    resetCalendarDb();
    const db = await createAndInitCalendarDb(true);
    _db = db;
    _dbOpenPromise = Promise.resolve(db);
    return await fn(db);
  }
};

// ── Schema ───────────────────────────────────────────────────────────────────

const initCalendarSchema = async (db: SQLite.SQLiteDatabase): Promise<void> => {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS CalendarDay (
      date                    TEXT PRIMARY KEY,
      note                    TEXT,
      isBleeding              INTEGER NOT NULL DEFAULT 0,
      isPredictedBleedingDay  INTEGER NOT NULL DEFAULT 0,
      bleeding                TEXT,
      emotions                TEXT,
      body                    TEXT,
      sexualActivity          TEXT,
      contraception           TEXT,
      tests                   TEXT,
      appointments            TEXT NOT NULL DEFAULT '[]'
    );

    CREATE TABLE IF NOT EXISTS CycleData (
      startDate    TEXT PRIMARY KEY,
      endDate      TEXT,
      cycleLength  INTEGER,
      periodLength INTEGER NOT NULL,
      isCompleted  INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS Reminder (
      id             TEXT PRIMARY KEY,
      title          TEXT NOT NULL,
      details        TEXT,
      date           TEXT NOT NULL,
      time           TEXT,
      repeat         TEXT NOT NULL DEFAULT 'none',
      notificationId TEXT
    );
  `);
};

// ── Row → CalendarDay ────────────────────────────────────────────────────────
//
// Every SQLite read runs through safeNormalizeCalendarDay() so a row with
// malformed/legacy-shaped JSON (e.g. written by an earlier app version) is
// logged and skipped instead of crashing the caller.

const parseRow = (row: RawCalendarDayRow): CalendarDay | null => {
  try {
    const rough = {
      date: row.date,
      note: row.note,
      isBleeding: row.isBleeding === 1,
      isPredictedBleedingDay: row.isPredictedBleedingDay === 1,
      bleeding: row.bleeding ? JSON.parse(row.bleeding) : undefined,
      emotions: row.emotions ? JSON.parse(row.emotions) : undefined,
      body: row.body ? JSON.parse(row.body) : undefined,
      sexualActivity: row.sexualActivity ? JSON.parse(row.sexualActivity) : undefined,
      contraception: row.contraception ? JSON.parse(row.contraception) : undefined,
      tests: row.tests ? JSON.parse(row.tests) : undefined,
      appointments: row.appointments ? JSON.parse(row.appointments) : [],
    };

    const result = safeNormalizeCalendarDay(rough);
    if (!result.success) {
      console.warn(`[calendarQueries] Skipping malformed CalendarDay row date=${row.date}:`, result.error.message);
      return null;
    }
    return result.data;
  } catch (err) {
    console.warn(`[calendarQueries] Failed to parse CalendarDay row date=${row.date}:`, err);
    return null;
  }
};

// ── CalendarDay → SQL params ─────────────────────────────────────────────────

const serializeDay = (day: CalendarDay): SQLite.SQLiteBindParams => [
  day.date,
  day.note ?? null,
  day.isBleeding ? 1 : 0,
  day.isPredictedBleedingDay ? 1 : 0,
  day.bleeding != null ? JSON.stringify(day.bleeding) : null,
  day.emotions != null ? JSON.stringify(day.emotions) : null,
  day.body != null ? JSON.stringify(day.body) : null,
  day.sexualActivity != null ? JSON.stringify(day.sexualActivity) : null,
  day.contraception != null ? JSON.stringify(day.contraception) : null,
  day.tests != null ? JSON.stringify(day.tests) : null,
  JSON.stringify(day.appointments ?? []),
];

// ── CRUD ─────────────────────────────────────────────────────────────────────

/**
 * Returns the CalendarDay for the given ISO date string, or null if no row
 * exists yet for that date.
 */
export const getCalendarDayByDate = async (date: string): Promise<CalendarDay | null> => {
  return withCalendarDb(async (db) => {
    const row = await db.getFirstAsync<RawCalendarDayRow>(
      'SELECT * FROM CalendarDay WHERE date = ?',
      [date],
    );
    return row ? parseRow(row) : null;
  });
};

/**
 * Inserts or replaces the CalendarDay row for the given day's date.
 * normalizeCalendarDay() is the final gate before every write — it throws on
 * a genuinely invalid shape so bugs surface immediately at the save call site.
 */
export const upsertCalendarDay = async (day: CalendarDay): Promise<void> => {
  const normalized = normalizeCalendarDay(day);
  await withCalendarDb(async (db) => {
    await db.runAsync(
      `INSERT OR REPLACE INTO CalendarDay
         (date, note, isBleeding, isPredictedBleedingDay,
          bleeding, emotions, body, sexualActivity, contraception, tests, appointments)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      serializeDay(normalized),
    );
  });
};

/**
 * Returns all CalendarDay rows whose date falls within [startDate, endDate]
 * (both inclusive, ISO date strings), sorted oldest-first.
 * Used by the Home Screen (last 10 days) and any range-based queries.
 */
export const getCalendarDaysInRange = async (
  startDate: string,
  endDate: string,
): Promise<CalendarDay[]> => {
  return withCalendarDb(async (db) => {
    const rows = await db.getAllAsync<RawCalendarDayRow>(
      'SELECT * FROM CalendarDay WHERE date BETWEEN ? AND ? ORDER BY date ASC',
      [startDate, endDate],
    );
    return rows.map(parseRow).filter((day): day is CalendarDay => day !== null);
  });
};

/**
 * Returns every CalendarDay row sorted oldest-first.
 * Used by CalendarList to compute marked dates across all history.
 */
export const getAllCalendarDays = async (): Promise<CalendarDay[]> => {
  return withCalendarDb(async (db) => {
    const rows = await db.getAllAsync<RawCalendarDayRow>(
      'SELECT * FROM CalendarDay ORDER BY date ASC',
    );
    return rows.map(parseRow).filter((day): day is CalendarDay => day !== null);
  });
};

/**
 * Returns all CalendarDay rows visible in the Calendar tab:
 * from the first of the month 2 years ago through 12 months ahead of today,
 * matching the calendar's pastScrollRange (24) and futureScrollRange (12).
 * Sorted oldest-first.
 */
export const getCalendarViewDays = async (): Promise<CalendarDay[]> => {
  return getCalendarDaysInRange(getFirstDayOfMonthYearsAgo(2), getIsoDateMonthsAhead(12));
};

/**
 * Returns all CalendarDay rows from the first of the month 2 years ago through
 * today, sorted oldest-first.  e.g. on 2026-07-24 the window starts at 2024-07-01.
 * This is the default window loaded when the Calendar tab mounts.
 */
export const getLastTwoYearsCalendarDays = async (): Promise<CalendarDay[]> => {
  return getCalendarDaysInRange(getFirstDayOfMonthYearsAgo(2), getTodayIsoDate());
};

/**
 * Returns all CalendarDay rows from January 1, 2019 through today,
 * sorted oldest-first.
 */
export const getCalendarDaysSince2019 = async (): Promise<CalendarDay[]> => {
  return getCalendarDaysInRange(CALENDAR_HISTORY_START, getTodayIsoDate());
};

/**
 * Returns a dense, gap-free array of the last 30 days (today inclusive),
 * sorted oldest-first.  Any date that has no row in the database is filled
 * with a stub CalendarDay (date only, all sections absent) so UI components
 * like SwipableTiles always receive a contiguous sequence of 30 entries.
 */
export const getLast30DaysWithGapsFilled = async (): Promise<CalendarDay[]> => {
  const today = getTodayIsoDate();
  const start = getIsoDateDaysAgo(29); // 29 days back + today = 30 days total
  const sparse = await getCalendarDaysInRange(start, today);
  return fillDateGaps(sparse, start, today);
};



/**
 * Returns all appointments across all CalendarDay rows, sorted by date ascending.
 * Used by the Appointments list screen.
 */
export const getAllAppointments = async () => {
  return withCalendarDb(async (db) => {
    const rows = await db.getAllAsync<RawCalendarDayRow>(
      "SELECT date, appointments FROM CalendarDay WHERE appointments != '[]' AND appointments IS NOT NULL ORDER BY date ASC",
    );
    const all = rows.flatMap((row) => {
      try {
        const appts = JSON.parse(row.appointments ?? '[]');
        return Array.isArray(appts) ? appts : [];
      } catch {
        return [];
      }
    });
    return all.sort((a: Record<string, string>, b: Record<string, string>) => {
      const da = a.date ?? '';
      const db2 = b.date ?? '';
      return da.localeCompare(db2);
    });
  });
};

/**
 * Create or update an appointment on its calendar day.
 * When `previousDate` is set and the local calendar day changed, removes the
 * appointment from the old day so edits don't leave a duplicate behind.
 */
export const saveAppointment = async (
  appointment: Appointment,
  previousDate?: string,
): Promise<void> => {
  const newDayDate = isoToLocalDateYmd(appointment.date);

  if (previousDate) {
    const oldDayDate = isoToLocalDateYmd(previousDate);
    if (oldDayDate !== newDayDate) {
      const oldDay = await getCalendarDayByDate(oldDayDate);
      if (oldDay) {
        await upsertCalendarDay({
          ...oldDay,
          appointments: (oldDay.appointments ?? []).filter((a) => a.id !== appointment.id),
        });
      }
    }
  }

  const day = await getCalendarDayByDate(newDayDate);
  const existing = day?.appointments ?? [];
  const filtered = existing.filter((a) => a.id !== appointment.id);
  const base = day ?? {
    date: newDayDate,
    isBleeding: false,
    isPredictedBleedingDay: false,
    note: null,
    appointments: [],
  };

  await upsertCalendarDay({
    ...base,
    appointments: [...filtered, appointment],
  });
};

/**
 * Bulk-inserts an array of CalendarDay objects in a single transaction.
 * Used by the legacy migration to write all migrated rows at once.
 * Each day is re-validated defensively — a single malformed day (e.g. a
 * legacy row that decoded to an unexpected shape) is logged and skipped
 * rather than aborting the whole migration transaction.
 */
/** Keep transactions bounded so multi-year migrations don't stall / fail as one giant write. */
const BULK_UPSERT_BATCH_SIZE = 100;

export const bulkUpsertCalendarDays = async (days: CalendarDay[]): Promise<void> => {
  if (days.length === 0) return;
  await withCalendarDb(async (db) => {
    for (let offset = 0; offset < days.length; offset += BULK_UPSERT_BATCH_SIZE) {
      const chunk = days.slice(offset, offset + BULK_UPSERT_BATCH_SIZE);
      await db.withTransactionAsync(async () => {
        for (const day of chunk) {
          const result = safeNormalizeCalendarDay(day);
          if (!result.success) {
            console.warn(
              `[calendarQueries] Skipping malformed CalendarDay date=${day.date}:`,
              result.error.message,
            );
            continue;
          }
          await db.runAsync(
            `INSERT OR REPLACE INTO CalendarDay
               (date, note, isBleeding, isPredictedBleedingDay,
                bleeding, emotions, body, sexualActivity, contraception, tests, appointments)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            serializeDay(result.data),
          );
        }
      });
      if (days.length > BULK_UPSERT_BATCH_SIZE) {
        console.log(
          `[calendarQueries] bulkUpsert progress ${Math.min(offset + chunk.length, days.length)}/${days.length}`,
        );
      }
    }
  });
};

// ── CycleData CRUD ────────────────────────────────────────────────────────────

type RawCycleDataRow = {
  startDate: string;
  endDate: string | null;
  cycleLength: number | null;
  periodLength: number;
  isCompleted: number;
};

const parseCycleRow = (row: RawCycleDataRow): CycleDataRow => ({
  startDate: row.startDate,
  endDate: row.endDate,
  cycleLength: row.cycleLength,
  periodLength: row.periodLength,
  isCompleted: row.isCompleted === 1 ? 1 : 0,
});

/**
 * Replace every row in CycleData with the freshly derived set.
 * Runs as a single transaction: DELETE all + INSERT new rows.
 */
export const clearAndInsertCycleData = async (cycles: CycleDataRow[]): Promise<void> => {
  await withCalendarDb(async (db) => {
    await db.withTransactionAsync(async () => {
      await db.runAsync('DELETE FROM CycleData');
      for (const cycle of cycles) {
        await db.runAsync(
          `INSERT INTO CycleData (startDate, endDate, cycleLength, periodLength, isCompleted)
           VALUES (?, ?, ?, ?, ?)`,
          [
            cycle.startDate,
            cycle.endDate ?? null,
            cycle.cycleLength ?? null,
            cycle.periodLength,
            cycle.isCompleted,
          ],
        );
      }
    });
  });
};

/**
 * Returns completed cycles (isCompleted = 1), from most recent startDate first.
 * Pass a limit to cap the result set (e.g. 6 for stats).
 */
export const getCompletedCycles = async (limit?: number): Promise<CycleDataRow[]> => {
  return withCalendarDb(async (db) => {
    const sql = limit
      ? 'SELECT * FROM CycleData WHERE isCompleted = 1 ORDER BY startDate DESC LIMIT ?'
      : 'SELECT * FROM CycleData WHERE isCompleted = 1 ORDER BY startDate DESC';
    const rows = await db.getAllAsync<RawCycleDataRow>(sql, limit ? [limit] : []);
    return rows.map(parseCycleRow);
  });
};

/**
 * Returns the current (in-progress) cycle row, or null if none exists.
 */
export const getCurrentCycle = async (): Promise<CycleDataRow | null> => {
  return withCalendarDb(async (db) => {
    const row = await db.getFirstAsync<RawCycleDataRow>(
      'SELECT * FROM CycleData WHERE isCompleted = 0',
    );
    return row ? parseCycleRow(row) : null;
  });
};

/**
 * Returns all cycle rows from most recent startDate first.
 */
export const getAllCycleData = async (): Promise<CycleDataRow[]> => {
  return withCalendarDb(async (db) => {
    const rows = await db.getAllAsync<RawCycleDataRow>(
      'SELECT * FROM CycleData ORDER BY startDate DESC',
    );
    return rows.map(parseCycleRow);
  });
};

/**
 * Delete all CalendarDay rows with a date strictly before the given cutoff
 * (ISO YYYY-MM-DD). Used by auto-delete to purge old tracked data.
 */
export const deleteCalendarDaysBefore = async (cutoffDate: string): Promise<void> => {
  await withCalendarDb(async (db) => {
    await db.runAsync('DELETE FROM CalendarDay WHERE date < ?', [cutoffDate]);
  });
};

/**
 * Delete ALL calendar SQLite data: days (incl. embedded appointments),
 * cycle rows, and reminders. Used by "Delete all data now".
 */
export const deleteAllCalendarData = async (): Promise<void> => {
  await withCalendarDb(async (db) => {
    await db.withTransactionAsync(async () => {
      await db.runAsync('DELETE FROM CalendarDay');
      await db.runAsync('DELETE FROM CycleData');
      await db.runAsync('DELETE FROM Reminder');
    });
  });
};
