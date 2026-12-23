import { decodeBplist } from '@/modules/bplist-decoder';
import { Directory, File, Paths } from 'expo-file-system';
import * as SQLite from 'expo-sqlite';
import { Platform } from 'react-native';

import type { CalendarDay } from '@/src/types/calendarItemTypes';
import type { AndroidLegacyRow, IosLegacyRow } from '@/src/types/legacyDataTypes';
import { normalizeCalendarDay } from '@/src/schemas/calendarDaySchema';
import { toISODate } from '@/src/utils/datesHelper';
import { bulkUpsertCalendarDays } from './calendarQueries';
import * as LegacyParsers from './legacyParsers';

// ── iOS ZEUKCALENDARITEM row → CalendarDay ────────────────────────────────────

const convertIosRow = (row: IosLegacyRow): CalendarDay => {
  // Decode numeric counter blobs via NSKeyedUnarchiver (requires native module).
  // Emotion and body blobs are handled by text-based parsers below (no native module needed).
  const productsDecoded   = decodeBplist(row.ZBLEEDINGPRODUCTSCOUNTER);
  const clotsDecoded      = decodeBplist(row.ZBLEEDINGCLOTSCOUNTER);
  const sexualDecoded     = decodeBplist(row.ZSEXUALOTHERCOUNTER);
  const pregnancyDecoded  = decodeBplist(row.ZSEXUALPROTECTIONPREGNANCYCOUNTER);
  const stiDecoded        = decodeBplist(row.ZSEXUALPROTECTIONSTICOUNTER);
  const dailyOtherDecoded = decodeBplist(row.ZCONTRACEPTIONDAILYOTHER);

  // Bleeding
  const bleedingSize = LegacyParsers.iosBleedingSize(row.ZBLEEDINGSIZE);
  const productsUsed = LegacyParsers.decodedArrayToBleedingProducts(productsDecoded);
  const clotsArr = Array.isArray(clotsDecoded) ? clotsDecoded.map(Number) : [0, 0];
  const bloodClots = LegacyParsers.bloodClotsFromArray(clotsArr) ?? { small: 0, large: 0 };

  // Emotions — iOS ZEMOTIONS is NSArray<NSNumber> (active indices, same as Android).
  // decodeBplist decodes it properly; falls back to all-false when module unavailable.
  const emotionsDecoded = decodeBplist(row.ZEMOTIONS);
  const emotions = LegacyParsers.decodedArrayToEmotionCounts(emotionsDecoded);

  // Body — iOS ZBODY is NSArray<NSNumber> (active indices).
  const bodyDecoded = decodeBplist(row.ZBODY);
  const body = LegacyParsers.decodedArrayToBodyCounts(bodyDecoded) ?? {};

  // Sexual Activity
  const pregnancyArr = Array.isArray(pregnancyDecoded) ? pregnancyDecoded.map(Number) : [0, 0];
  const stiArr       = Array.isArray(stiDecoded) ? stiDecoded.map(Number) : [0, 0];
  const other        = LegacyParsers.decodedArrayToSexualOther(sexualDecoded);

  // Contraception
  // iOS iud/patch/ring/implant: -1 or NULL = not set → omitted by normalizeCalendarDay below.
  // ZCONTRACEPTIONSHOTV2: 0 = shot given (true), -1 or NULL = not given (false).
  const pill       = LegacyParsers.iosPillStatus(row.ZCONTRACEPTIONPILL);
  const iud        = LegacyParsers.iosIudStatus(row.ZCONTRACEPTIONIUD);
  const implant    = LegacyParsers.iosPatchStatus(row.ZCONTRACEPTIONIMPLANT);
  const patch      = LegacyParsers.iosPatchStatus(row.ZCONTRACEPTIONPATCH);
  const ring       = LegacyParsers.iosPatchStatus(row.ZCONTRACEPTIONRING);
  const dailyOther = LegacyParsers.decodedArrayToDailyOther(dailyOtherDecoded);
  const shot       = row.ZCONTRACEPTIONSHOTV2 === 0;

  // Tests (iOS: 0=positive, 1=negative — verified empirically)
  const pregnancy = LegacyParsers.iosTestResult(row.ZTESTPREGNANCY);
  const sti       = LegacyParsers.iosTestResult(row.ZTESTSTI);

  const appointments = LegacyParsers.parseIosAppointments(row.ZAPPOINTMENTS);

  // Legacy "period" = includeCycleSummary + bleeding/clots (CalendarItem.hasPeriod).
  // Spotting alone with the cycle checkbox off must not become isPeriodBleeding.
  const includeCycleSummary = row.ZINCLUDECYCLESUMMARY > 0;
  const hasClots = bloodClots.small > 0 || bloodClots.large > 0;
  const isPeriodBleeding =
    includeCycleSummary && (bleedingSize !== 'none' || hasClots);

  // normalizeCalendarDay() decides which sections/nested fields have no
  // meaningful data and strips them — no manual "hasBleedingData" /
  // "hasOther" / "hasDailyOther" checks needed here.
  return normalizeCalendarDay({
    date: LegacyParsers.coreDataDateToIso(row.ZDATE),
    note: row.ZNOTE ?? null,
    isPredictedBleedingDay: false,
    bleeding: { size: bleedingSize, bloodClots, productsUsed, isPeriodBleeding },
    emotions,
    body,
    sexualActivity: {
      other,
      pregnancyProtection: { protected: pregnancyArr[0] ?? 0, unprotected: pregnancyArr[1] ?? 0 },
      stiProtection: { protected: stiArr[0] ?? 0, unprotected: stiArr[1] ?? 0 },
    },
    contraception: {
      ...(pill !== undefined ? { pill } : {}),
      dailyOther,
      ...(iud !== undefined ? { iud } : {}),
      ...(implant !== undefined ? { implant } : {}),
      ...(patch !== undefined ? { patch } : {}),
      ...(ring !== undefined ? { ring } : {}),
      shot,
      includeCycleSummary,
    },
    tests: { ...(pregnancy ? { pregnancy } : {}), ...(sti ? { sti } : {}) },
    appointments,
  });
};

// ── Android CalendarItem row → CalendarDay ────────────────────────────────────

const convertAndroidRow = (row: AndroidLegacyRow): CalendarDay => {
  const bleedingSize = LegacyParsers.androidBleedingSize(row.bleeding_size);

  const clotsRaw = LegacyParsers.androidCounterJsonToArray(row.bleeding_clots_counter, 2);
  const bloodClots = LegacyParsers.bloodClotsFromArray(clotsRaw) ?? { small: 0, large: 0 };

  const productsRaw = LegacyParsers.androidCounterJsonToArray(row.bleeding_products_counter, 7);
  const productsUsed = LegacyParsers.androidBleedingProductsToCount(productsRaw);

  const emotions = LegacyParsers.androidEmotionJsonToEmotionCounts(row.emotions);
  const body = LegacyParsers.androidBodyJsonToBodyCounts(row.body) ?? {};

  const sexualOtherArr = LegacyParsers.androidCounterJsonToArray(row.sexual_other_counter, 6);
  const pregnancyArr = LegacyParsers.androidCounterJsonToArray(row.sexual_protection_pregnancy_counter, 2);
  const stiArr = LegacyParsers.androidCounterJsonToArray(row.sexual_protection_sti_counter, 2);

  const pill     = LegacyParsers.androidPillStatus(row.contraception_pills);
  const iud      = LegacyParsers.androidIudStatus(row.contraception_iud);
  const implant  = LegacyParsers.androidPatchStatus(row.contraception_implant);
  const patch    = LegacyParsers.androidPatchStatus(row.contraception_patch);
  const ring     = LegacyParsers.androidPatchStatus(row.contraception_ring);
  const dailyOther = LegacyParsers.androidDailyOtherIndicesToCounts(row.contraception_daily_other);
  // 'SHOT' string means given; 0, '0', null, false mean not given
  const shot = row.contraception_shot != null &&
    row.contraception_shot !== false &&
    row.contraception_shot !== 0 &&
    row.contraception_shot !== '0';

  // Android tests: 0 = positive, 1 = negative (per legacy CalendarItem comment)
  const androidTestMap: Record<string, 'negative' | 'positive'> = { '0': 'positive', '1': 'negative' };
  const pregnancy = androidTestMap[String(row.tests_pregnancy)];
  const sti = androidTestMap[String(row.tests_sti)];

  const appointments = LegacyParsers.parseAndroidAppointments(row.appointments);

  // Same as iOS hasPeriod(): cycle checkbox + bleeding/clots, not "any size".
  const includeCycleSummary = Boolean(row.include_cycle_summary);
  const hasClots = bloodClots.small > 0 || bloodClots.large > 0;
  const isPeriodBleeding =
    includeCycleSummary && (bleedingSize !== 'none' || hasClots);

  // normalizeCalendarDay() decides which sections/nested fields have no
  // meaningful data and strips them — no manual "hasBleedingData" /
  // "hasOther" / "hasDailyOther" checks needed here.
  return normalizeCalendarDay({
    // Local calendar day — native Android dates are local-midnight Unix ms.
    date: toISODate(row.date),
    note: row.note ?? null,
    isPredictedBleedingDay: false,
    bleeding: { size: bleedingSize, bloodClots, productsUsed, isPeriodBleeding },
    emotions,
    body,
    sexualActivity: {
      other: LegacyParsers.arrayToSexualOther(sexualOtherArr),
      pregnancyProtection: { protected: pregnancyArr[0] ?? 0, unprotected: pregnancyArr[1] ?? 0 },
      stiProtection: { protected: stiArr[0] ?? 0, unprotected: stiArr[1] ?? 0 },
    },
    contraception: {
      ...(pill !== undefined ? { pill } : {}),
      dailyOther,
      ...(iud !== undefined ? { iud } : {}),
      ...(implant !== undefined ? { implant } : {}),
      ...(patch !== undefined ? { patch } : {}),
      ...(ring !== undefined ? { ring } : {}),
      shot,
      includeCycleSummary,
    },
    tests: { ...(pregnancy ? { pregnancy } : {}), ...(sti ? { sti } : {}) },
    appointments,
  });
};

// ── Platform migration functions ──────────────────────────────────────────────

export const migrateIosLegacyData = async (): Promise<number> => {
  const docPath = Paths.document.uri;
  const coreDataDir = docPath.replace('/Documents/', '/Library/Application Support/');
  const calendarFile = new File(new Directory(coreDataDir + 'Euki.sqlite'));

  if (!calendarFile.exists) {
    console.log('[Migration] Euki.sqlite not found — skipping iOS migration');
    return 0;
  }

  const legacyDb = await SQLite.openDatabaseAsync('Euki.sqlite', {}, coreDataDir);

  const columns = await legacyDb.getAllAsync<{ name: string; type: string }>(
    'PRAGMA table_info(ZEUKCALENDARITEM)',
  );
  console.log('[Migration] ZEUKCALENDARITEM columns:', columns.map((c) => `${c.name} (${c.type})`));

  const rows = await legacyDb.getAllAsync<IosLegacyRow>(`
    SELECT
      Z_PK, ZDATE, ZNOTE, ZBLEEDINGSIZE, ZBLEEDINGCLOTSCOUNTER,
      ZBLEEDINGPRODUCTSCOUNTER, ZEMOTIONS, ZBODY, ZAPPOINTMENTS,
      ZCONTRACEPTIONPILL, ZCONTRACEPTIONPATCH, ZCONTRACEPTIONRING,
      ZCONTRACEPTIONIUD, ZCONTRACEPTIONIMPLANT, ZCONTRACEPTIONSHOTV2,
      ZCONTRACEPTIONDAILYOTHER, ZINCLUDECYCLESUMMARY,
      ZSEXUALOTHERCOUNTER, ZSEXUALPROTECTIONPREGNANCYCOUNTER,
      ZSEXUALPROTECTIONSTICOUNTER, ZTESTPREGNANCY, ZTESTSTI
    FROM ZEUKCALENDARITEM
  `);

  console.log(`[Migration] iOS found ${rows.length} row(s) in ZEUKCALENDARITEM`);

  const days: CalendarDay[] = [];
  let skipped = 0;
  const logEvery = Math.max(1, Math.floor(rows.length / 10));

  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    try {
      days.push(convertIosRow(row));
    } catch (err) {
      skipped += 1;
      console.warn(`[Migration] Skipping iOS row Z_PK=${row.Z_PK}:`, err);
    }
    // Avoid logging every row — full blob dumps OOM / stall large migrations.
    if (i === 0 || (i + 1) % logEvery === 0 || i === rows.length - 1) {
      console.log(`[Migration] iOS convert progress ${i + 1}/${rows.length}`);
    }
  }

  await bulkUpsertCalendarDays(days);
  console.log(
    `[Migration] iOS: migrated ${days.length} of ${rows.length} rows (skipped ${skipped})`,
  );
  return days.length;
};

export const migrateAndroidLegacyData = async (): Promise<number> => {
  let legacyDb: SQLite.SQLiteDatabase;
  try {
    legacyDb = await SQLite.openDatabaseAsync(
      'euki',
      {},
      '/data/user/0/com.kollectivemobile.euki/databases',
    );
  } catch {
    console.log('[Migration] Android legacy DB not found — skipping Android migration');
    return 0;
  }

  try {
    const tables = await legacyDb.getAllAsync<{ name: string }>(
      "SELECT name FROM sqlite_master WHERE type='table'",
    );
    if (!tables.some((t) => t.name === 'CalendarItem')) {
      console.log('[Migration] CalendarItem table not found in Android DB');
      return 0;
    }

    const rows = await legacyDb.getAllAsync<AndroidLegacyRow>('SELECT * FROM CalendarItem');

    const days: CalendarDay[] = [];
    for (const row of rows) {
      try {
        const day = convertAndroidRow(row);
        console.log(`[Migration] Android converted  date=${row.date}`, day);
        days.push(day);
      } catch (err) {
        console.warn(`[Migration] Skipping Android row date=${row.date}:`, err);
      }
    }

    await bulkUpsertCalendarDays(days);
    console.log(`[Migration] Android: migrated ${days.length} of ${rows.length} rows`);
    return days.length;
  } finally {
    await legacyDb.closeAsync().catch(() => {});
  }
};

/**
 * Entry point called from _layout.tsx on first launch.
 * Runs the platform-appropriate migration and returns total rows migrated.
 */
export const runLegacyCalendarDataMigration = async (): Promise<number> => {
  if (Platform.OS === 'ios') {
    return migrateIosLegacyData();
  }
  return migrateAndroidLegacyData();
};
