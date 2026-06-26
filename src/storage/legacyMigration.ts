import { decodeBplist } from '@/modules/bplist-decoder';
import { Directory, File, Paths } from 'expo-file-system';
import * as SQLite from 'expo-sqlite';
import { Platform } from 'react-native';

import type {
  BleedingSection,
  CalendarDay,
  ContraceptionSection,
  SexualActivitySection,
  TestsSection,
} from '@/src/types/calendarItemTypes';
import type { AndroidLegacyRow, IosLegacyRow } from '@/src/types/legacyDataTypes';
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
  const bloodClots = LegacyParsers.bloodClotsFromArray(clotsArr);
  const hasBleedingData = bleedingSize !== 'none' || bloodClots != null ||
    Object.values(productsUsed).some((v) => v > 0);
  const bleeding: BleedingSection | undefined = hasBleedingData
    ? { size: bleedingSize, ...(bloodClots ? { bloodClots } : {}), productsUsed }
    : undefined;

  // Emotions — iOS ZEMOTIONS is NSArray<NSNumber> (active indices, same as Android).
  // decodeBplist decodes it properly; falls back to all-false when module unavailable.
  const emotionsDecoded = decodeBplist(row.ZEMOTIONS);
  const emotions = LegacyParsers.decodedArrayToEmotionCounts(emotionsDecoded);
  const hasEmotions = Object.values(emotions).some(Boolean);

  // Body — iOS ZBODY is NSArray<NSNumber> (active indices).
  const bodyDecoded = decodeBplist(row.ZBODY);
  const body = LegacyParsers.decodedArrayToBodyCounts(bodyDecoded);

  // Sexual Activity
  const pregnancyArr = Array.isArray(pregnancyDecoded) ? pregnancyDecoded.map(Number) : [0, 0];
  const stiArr       = Array.isArray(stiDecoded) ? stiDecoded.map(Number) : [0, 0];
  const other        = LegacyParsers.decodedArrayToSexualOther(sexualDecoded);
  const hasActivity  = Object.values(other).some((v) => v > 0) ||
    pregnancyArr.some((v) => v > 0) || stiArr.some((v) => v > 0);
  const sexualActivity: SexualActivitySection | undefined = hasActivity
    ? {
        other,
        pregnancyProtection: { protected: pregnancyArr[0] ?? 0, unprotected: pregnancyArr[1] ?? 0 },
        stiProtection: { protected: stiArr[0] ?? 0, unprotected: stiArr[1] ?? 0 },
      }
    : undefined;

  // Contraception
  // iOS iud/patch/ring/implant: -1 or NULL = not set → omit from output entirely.
  // ZCONTRACEPTIONSHOTV2: 0 = shot given (true), -1 or NULL = not given (false).
  const pill       = LegacyParsers.iosPillStatus(row.ZCONTRACEPTIONPILL);
  const iud        = LegacyParsers.iosIudStatus(row.ZCONTRACEPTIONIUD);
  const implant    = LegacyParsers.iosPatchStatus(row.ZCONTRACEPTIONIMPLANT);
  const patch      = LegacyParsers.iosPatchStatus(row.ZCONTRACEPTIONPATCH);
  const ring       = LegacyParsers.iosPatchStatus(row.ZCONTRACEPTIONRING);
  const dailyOther = LegacyParsers.decodedArrayToDailyOther(dailyOtherDecoded);
  const shot       = row.ZCONTRACEPTIONSHOTV2 === 0;
  const hasContraception = pill !== 'not taken' || iud !== undefined ||
    implant !== undefined || patch !== undefined || ring !== undefined ||
    Object.values(dailyOther).some(Boolean) || shot;
  const contraception: ContraceptionSection | undefined = hasContraception
    ? {
        pill,
        dailyOther,
        ...(iud !== undefined ? { iud } : {}),
        ...(implant !== undefined ? { implant } : {}),
        ...(patch !== undefined ? { patch } : {}),
        ...(ring !== undefined ? { ring } : {}),
        shot,
        includeCycleSummary: row.ZINCLUDECYCLESUMMARY > 0,
      }
    : undefined;

  // Tests (iOS: 0=positive, 1=negative — verified empirically)
  const pregnancy = LegacyParsers.iosTestResult(row.ZTESTPREGNANCY);
  const sti       = LegacyParsers.iosTestResult(row.ZTESTSTI);
  const tests: TestsSection | undefined =
    pregnancy !== undefined || sti !== undefined
      ? { ...(pregnancy ? { pregnancy } : {}), ...(sti ? { sti } : {}) }
      : undefined;

  const appointments = LegacyParsers.parseIosAppointments(row.ZAPPOINTMENTS);

  return {
    date: LegacyParsers.coreDataDateToIso(row.ZDATE),
    note: row.ZNOTE ?? null,
    isBleeding: bleedingSize !== 'none',
    isPredictedBleedingDay: false,
    ...(bleeding ? { bleeding } : {}),
    ...(hasEmotions ? { emotions } : {}),
    ...(body ? { body } : {}),
    ...(sexualActivity ? { sexualActivity } : {}),
    ...(contraception ? { contraception } : {}),
    ...(tests ? { tests } : {}),
    appointments,
  };
};

// ── Android CalendarItem row → CalendarDay ────────────────────────────────────

const convertAndroidRow = (row: AndroidLegacyRow): CalendarDay => {
  const bleedingSize = LegacyParsers.androidBleedingSize(row.bleedingSize);

  const clotsRaw = LegacyParsers.androidCounterJsonToArray(row.bloodClotsCounter, 2);
  const bloodClots = LegacyParsers.bloodClotsFromArray(clotsRaw);

  const productsRaw = LegacyParsers.androidCounterJsonToArray(row.bleedingProductsUsed, 7);
  const productsUsed = LegacyParsers.androidBleedingProductsToCount(productsRaw);

  const hasBleedingData = bleedingSize !== 'none' || bloodClots != null ||
    Object.values(productsUsed).some((v) => v > 0);

  const bleeding: BleedingSection | undefined = hasBleedingData
    ? { size: bleedingSize, ...(bloodClots ? { bloodClots } : {}), productsUsed }
    : undefined;

  const emotions = LegacyParsers.androidEmotionJsonToEmotionCounts(row.emotions);
  const hasEmotions = Object.values(emotions).some(Boolean);

  const body = LegacyParsers.androidBodyJsonToBodyCounts(row.body);

  const sexualOtherArr = LegacyParsers.androidCounterJsonToArray(row.contraceptionSexualOtherCounter, 6);
  const pregnancyArr = LegacyParsers.androidCounterJsonToArray(row.contraceptionSexualProtectionPregnancyCounter, 2);
  const stiArr = LegacyParsers.androidCounterJsonToArray(row.contraceptionSexualProtectionSTICounter, 2);
  const hasActivity = sexualOtherArr.some((v) => v > 0) ||
    pregnancyArr.some((v) => v > 0) ||
    stiArr.some((v) => v > 0);

  const sexualActivity: SexualActivitySection | undefined = hasActivity
    ? {
        other: LegacyParsers.arrayToSexualOther(sexualOtherArr),
        pregnancyProtection: { protected: pregnancyArr[0] ?? 0, unprotected: pregnancyArr[1] ?? 0 },
        stiProtection: { protected: stiArr[0] ?? 0, unprotected: stiArr[1] ?? 0 },
      }
    : undefined;

  const pill = (row.contraceptionPill as string) ?? 'not taken';
  const iud = String(row.contraceptionIUD);
  const dailyOther = LegacyParsers.androidDailyOtherIndicesToCounts(row.contraceptionDailyOther);
  const hasContraception = pill !== 'not taken' || Number(row.contraceptionPatch) >= 0 ||
    Number(row.contraceptionRing) >= 0 || Number(row.contraceptionImplant) >= 0 ||
    Number(iud) >= 0 || row.contraceptionShot || Object.values(dailyOther).some(Boolean);

  const androidIudMap: Record<string, 'new' | 'checked' | 'removed'> = {
    '0': 'new', '1': 'checked', '2': 'removed',
  };

  const contraception: ContraceptionSection | undefined = hasContraception
    ? {
        pill: pill as ContraceptionSection['pill'],
        dailyOther,
        iud: androidIudMap[iud] ?? 'removed',
        implant: LegacyParsers.androidPatchStatus(row.contraceptionImplant),
        patch: LegacyParsers.androidPatchStatus(row.contraceptionPatch),
        ring: LegacyParsers.androidPatchStatus(row.contraceptionRing),
        shot: Boolean(row.contraceptionShot),
        includeCycleSummary: Boolean(row.contraceptionIncludeCycleSummary),
      }
    : undefined;

  const androidTestMap: Record<string, 'negative' | 'positive'> = { '0': 'negative', '1': 'positive' };
  const pregnancy = androidTestMap[String(row.contraceptionPregnancyTest)];
  const sti = androidTestMap[String(row.contraceptionSTITest)];
  const tests: TestsSection | undefined =
    pregnancy !== undefined || sti !== undefined
      ? { ...(pregnancy ? { pregnancy } : {}), ...(sti ? { sti } : {}) }
      : undefined;

  return {
    date: toISODate(row.date),
    note: row.note ?? null,
    isBleeding: bleedingSize !== 'none',
    isPredictedBleedingDay: false,
    ...(bleeding ? { bleeding } : {}),
    ...(hasEmotions ? { emotions } : {}),
    ...(body ? { body } : {}),
    ...(sexualActivity ? { sexualActivity } : {}),
    ...(contraception ? { contraception } : {}),
    ...(tests ? { tests } : {}),
    appointments: [],
  };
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
  for (const row of rows) {
    console.log('ZBODY ', row.ZBODY);
    console.log(`[Migration] Z_PK=${row.Z_PK} SHOTV2 raw:`, row.ZCONTRACEPTIONSHOTV2);
    console.log(`[Migration] iOS converting row Z_PK=${row.Z_PK} ZDATE=${row.ZDATE}`, {
      ...row,
      ZEMOTIONS:                          decodeBplist(row.ZEMOTIONS),
      ZBODY:                              decodeBplist(row.ZBODY),
      ZBLEEDINGCLOTSCOUNTER:              decodeBplist(row.ZBLEEDINGCLOTSCOUNTER),
      ZBLEEDINGPRODUCTSCOUNTER:           decodeBplist(row.ZBLEEDINGPRODUCTSCOUNTER),
      ZCONTRACEPTIONDAILYOTHER:           decodeBplist(row.ZCONTRACEPTIONDAILYOTHER),
      ZSEXUALOTHERCOUNTER:                decodeBplist(row.ZSEXUALOTHERCOUNTER),
      ZSEXUALPROTECTIONPREGNANCYCOUNTER:  decodeBplist(row.ZSEXUALPROTECTIONPREGNANCYCOUNTER),
      ZSEXUALPROTECTIONSTICOUNTER:        decodeBplist(row.ZSEXUALPROTECTIONSTICOUNTER),
      ZAPPOINTMENTS:                      decodeBplist(row.ZAPPOINTMENTS),
    });
    try {
      const day = convertIosRow(row);
      console.log(`[Migration] iOS converted  Z_PK=${row.Z_PK}`, day);
      days.push(day);
    } catch (err) {
      console.warn(`[Migration] Skipping iOS row Z_PK=${row.Z_PK}:`, err);
    }
  }

  await bulkUpsertCalendarDays(days);
  console.log(`[Migration] iOS: migrated ${days.length} of ${rows.length} rows`);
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
      days.push(convertAndroidRow(row));
    } catch (err) {
      console.warn(`[Migration] Skipping Android row date=${row.date}:`, err);
    }
  }

  await bulkUpsertCalendarDays(days);
  console.log(`[Migration] Android: migrated ${days.length} of ${rows.length} rows`);
  return days.length;
};

/**
 * Entry point called from _layout.tsx on first launch.
 * Runs the platform-appropriate migration and returns total rows migrated.
 */
export const runLegacyMigration = async (): Promise<number> => {
  if (Platform.OS === 'ios') {
    return migrateIosLegacyData();
  }
  return migrateAndroidLegacyData();
};
