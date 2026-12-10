/**
 * Stress-test CalendarDay normalize + serialize for a multi-year daily dataset.
 *
 * Simulates Sept 1, 2019 → today (~2,600+ days), which is the upper bound for
 * legacy calendar migration if a user logged every day.
 *
 * Usage:
 *   npx tsx scripts/stress-legacy-migration.ts
 */
import { normalizeCalendarDay } from '../src/schemas/calendarDaySchema';
import {
  BARRIER_AND_DAILY_METHOD_KEYS,
  BLEEDING_PRODUCT_KEYS,
  BODY_SYMPTOM_KEYS,
  EMOTION_KEYS,
  SEXUAL_ACTIVITY_OTHER_KEYS,
  type CalendarDay,
} from '../src/types/calendarItemTypes';

const START = new Date(Date.UTC(2019, 8, 1)); // 2019-09-01
const END = new Date(); // today

const toIso = (d: Date): string => d.toISOString().slice(0, 10);

const buildSyntheticDay = (iso: string, index: number): CalendarDay => {
  const onPeriod = index % 28 < 5;
  const emotions = Object.fromEntries(EMOTION_KEYS.map((k) => [k, false])) as CalendarDay['emotions'];
  if (emotions) {
    emotions.calm = true;
    emotions.happy = index % 5 === 0;
    emotions.anxious = index % 11 === 0;
  }

  const body = Object.fromEntries(
    BODY_SYMPTOM_KEYS.filter((k) => k !== 'basalTemperature' && k !== 'fever').map((k) => [
      k,
      false,
    ]),
  ) as NonNullable<CalendarDay['body']>;
  body.bloating = index % 9 === 0;
  body.cramps = onPeriod;
  body.headache = index % 13 === 0;
  if (index % 40 === 0) body.fever = 1;

  const productsUsed = Object.fromEntries(
    BLEEDING_PRODUCT_KEYS.map((k) => [k, 0]),
  ) as NonNullable<NonNullable<CalendarDay['bleeding']>['productsUsed']>;
  if (onPeriod) productsUsed.tampon = 1;

  const other = Object.fromEntries(
    SEXUAL_ACTIVITY_OTHER_KEYS.map((k) => [k, 0]),
  ) as NonNullable<NonNullable<CalendarDay['sexualActivity']>['other']>;

  const dailyOther = Object.fromEntries(
    BARRIER_AND_DAILY_METHOD_KEYS.map((k) => [k, false]),
  ) as NonNullable<NonNullable<CalendarDay['contraception']>['dailyOther']>;

  return {
    date: iso,
    note: index % 17 === 0 ? `note-${index}` : null,
    isPredictedBleedingDay: false,
    bleeding: {
      size: onPeriod ? 'medium' : 'none',
      bloodClots: { small: index % 3, large: 0 },
      productsUsed,
      isPeriodBleeding: onPeriod,
    },
    emotions,
    body,
    sexualActivity: {
      other,
      pregnancyProtection: { protected: 0, unprotected: 0 },
      stiProtection: { protected: 0, unprotected: 0 },
    },
    contraception: {
      dailyOther,
      shot: false,
      includeCycleSummary: true,
    },
    tests: {},
    appointments: [],
  };
};

const serializeLikeDb = (day: CalendarDay) => [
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

const main = () => {
  const dates: string[] = [];
  for (let t = START.getTime(); t <= END.getTime(); t += 24 * 60 * 60 * 1000) {
    dates.push(toIso(new Date(t)));
  }

  console.log(`[stress] Generating ${dates.length} synthetic days (${dates[0]} → ${dates[dates.length - 1]})`);

  const memBefore = process.memoryUsage().heapUsed;
  const t0 = Date.now();

  const normalized: CalendarDay[] = [];
  let failures = 0;

  for (let i = 0; i < dates.length; i++) {
    try {
      const day = buildSyntheticDay(dates[i], i);
      const result = normalizeCalendarDay(day);
      serializeLikeDb(result);
      normalized.push(result);
    } catch (err) {
      failures += 1;
      if (failures <= 5) console.error(`[stress] normalize failed for ${dates[i]}:`, err);
    }
  }

  // Simulate batched upserts (100/day chunks) without SQLite.
  const BATCH = 100;
  let batches = 0;
  for (let i = 0; i < normalized.length; i += BATCH) {
    const chunk = normalized.slice(i, i + BATCH);
    for (const day of chunk) serializeLikeDb(day);
    batches += 1;
  }

  const elapsed = Date.now() - t0;
  const memAfter = process.memoryUsage().heapUsed;

  console.log('[stress] done');
  console.log(`  days:        ${dates.length}`);
  console.log(`  normalized:  ${normalized.length}`);
  console.log(`  failures:    ${failures}`);
  console.log(`  batches:     ${batches} (size ${BATCH})`);
  console.log(`  elapsed_ms:  ${elapsed}`);
  console.log(`  heap_delta:  ${((memAfter - memBefore) / (1024 * 1024)).toFixed(2)} MB`);
  console.log(`  per_day_ms:  ${(elapsed / Math.max(dates.length, 1)).toFixed(3)}`);

  if (failures > 0) process.exitCode = 1;
};

main();
