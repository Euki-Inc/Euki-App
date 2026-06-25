import type {
  Appointment,
  BleedingSection,
  BodySymptomCounts,
  CalendarDay,
  ContraceptionSection,
  EmotionCounts,
  SexualActivitySection,
  TestsSection,
} from '@/src/types/calendarItemTypes';
import * as SQLite from 'expo-sqlite';
import type { RawCalendarDayRow } from './calendarTypes';

// ── Singleton connection ─────────────────────────────────────────────────────

let _db: SQLite.SQLiteDatabase | null = null;

/**
 * Returns the shared calendar.sqlite connection. Opens and initialises the
 * schema on the first call; returns the cached instance on subsequent calls.
 * Does NOT use SQLiteProvider / useSQLiteContext so it can be called from
 * anywhere — Home, Calendar, useTrackForm, and the migration script — without
 * competing with the info tab's zipcode.db provider.
 */
export const openCalendarDb = async (): Promise<SQLite.SQLiteDatabase> => {
  if (_db) {
    return _db;
  }
  const db = await SQLite.openDatabaseAsync('calendar.sqlite');
  await initCalendarSchema(db);
  _db = db;
  return db;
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
  `);
};

// ── Row → CalendarDay ────────────────────────────────────────────────────────

const parseRow = (row: RawCalendarDayRow): CalendarDay => ({
  date: row.date,
  note: row.note,
  isBleeding: row.isBleeding === 1,
  isPredictedBleedingDay: row.isPredictedBleedingDay === 1,
  bleeding: row.bleeding ? (JSON.parse(row.bleeding) as BleedingSection) : undefined,
  emotions: row.emotions ? (JSON.parse(row.emotions) as EmotionCounts) : undefined,
  body: row.body ? (JSON.parse(row.body) as BodySymptomCounts) : undefined,
  sexualActivity: row.sexualActivity
    ? (JSON.parse(row.sexualActivity) as SexualActivitySection)
    : undefined,
  contraception: row.contraception
    ? (JSON.parse(row.contraception) as ContraceptionSection)
    : undefined,
  tests: row.tests ? (JSON.parse(row.tests) as TestsSection) : undefined,
  appointments: row.appointments ? (JSON.parse(row.appointments) as Appointment[]) : [],
});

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
  const db = await openCalendarDb();
  const row = await db.getFirstAsync<RawCalendarDayRow>(
    'SELECT * FROM CalendarDay WHERE date = ?',
    [date],
  );
  return row ? parseRow(row) : null;
};

/**
 * Inserts or replaces the CalendarDay row for the given day's date.
 */
export const upsertCalendarDay = async (day: CalendarDay): Promise<void> => {
  const db = await openCalendarDb();
  await db.runAsync(
    `INSERT OR REPLACE INTO CalendarDay
       (date, note, isBleeding, isPredictedBleedingDay,
        bleeding, emotions, body, sexualActivity, contraception, tests, appointments)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    serializeDay(day),
  );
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
  const db = await openCalendarDb();
  const rows = await db.getAllAsync<RawCalendarDayRow>(
    'SELECT * FROM CalendarDay WHERE date BETWEEN ? AND ? ORDER BY date ASC',
    [startDate, endDate],
  );
  return rows.map(parseRow);
};

/**
 * Returns every CalendarDay row sorted oldest-first.
 * Used by CalendarList to compute marked dates across all history.
 */
export const getAllCalendarDays = async (): Promise<CalendarDay[]> => {
  const db = await openCalendarDb();
  const rows = await db.getAllAsync<RawCalendarDayRow>(
    'SELECT * FROM CalendarDay ORDER BY date ASC',
  );
  return rows.map(parseRow);
};

/**
 * Bulk-inserts an array of CalendarDay objects in a single transaction.
 * Used by the legacy migration to write all migrated rows at once.
 */
export const bulkUpsertCalendarDays = async (days: CalendarDay[]): Promise<void> => {
  if (days.length === 0) return;
  const db = await openCalendarDb();
  await db.withTransactionAsync(async () => {
    for (const day of days) {
      await db.runAsync(
        `INSERT OR REPLACE INTO CalendarDay
           (date, note, isBleeding, isPredictedBleedingDay,
            bleeding, emotions, body, sexualActivity, contraception, tests, appointments)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        serializeDay(day),
      );
    }
  });
};
