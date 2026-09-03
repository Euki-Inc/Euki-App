/**
 * Zod normalization layer for `CalendarDay`.
 *
 * Not for security (all data is local, no backend). This exists to catch
 * runtime shape bugs at the 3 places JSON crosses a boundary:
 *   1. `parseRow` in calendarQueries.ts (every SQLite read)
 *   2. `upsertCalendarDay` / `bulkUpsertCalendarDays` (every SQLite write)
 *   3. legacyMigration.ts (after converting a legacy row to `CalendarDay`)
 *
 * It is also the single place that decides whether a nested field or an
 * entire section should be omitted because it has no meaningful data —
 * replacing the "hasBleedingData" / "hasOther" / "hasDailyOther" style
 * checks that used to be duplicated in legacyMigration.ts and
 * calendarDayFormUtils.ts.
 *
 * Do NOT use this for icon taps, accordion renders, hasDataInCategory, or
 * AsyncStorage flags — those are presentation-only, not CalendarDay JSON.
 */
import { z } from 'zod';

import {
  BARRIER_AND_DAILY_METHOD_KEYS,
  BLEEDING_PRODUCT_KEYS,
  BODY_SYMPTOM_KEYS,
  EMOTION_KEYS,
  SEXUAL_ACTIVITY_OTHER_KEYS,
} from '@/src/types/calendarItemTypes';
import type { CalendarDay } from '@/src/types/calendarItemTypes';

// ── Leaf enums ────────────────────────────────────────────────────────────

const bleedingSizeSchema = z.enum(['none', 'spotting', 'light', 'medium', 'heavy']);
const pillStatusSchema = z.enum(['not taken', 'taken', 'double']);
const testResultSchema = z.enum(['negative', 'positive']);
const iudStatusSchema = z.enum(['new', 'checked', 'removed']);
const contraceptionPatchStatusSchema = z.enum(['new', 'removed']);

// ── Generic dense-record builders ────────────────────────────────────────
// Built from the key arrays exported by calendarItemTypes.ts so new icon
// keys added there stay in sync here automatically.

/** Object schema with one optional boolean per key; transforms to a dense record (missing keys default to false). */
const denseBoolRecordSchema = <K extends string>(keys: readonly K[]) => {
  const shape: Record<string, z.ZodOptional<z.ZodBoolean>> = {};
  for (const key of keys) shape[key] = z.boolean().optional();
  return z.object(shape).transform((val) => {
    const dense = {} as Record<K, boolean>;
    for (const key of keys) dense[key] = (val as Record<string, boolean | undefined>)[key] ?? false;
    return dense;
  });
};

/** Object schema with one optional non-negative number per key; transforms to a dense record (missing keys default to 0). */
const denseCountRecordSchema = <K extends string>(keys: readonly K[]) => {
  const shape: Record<string, z.ZodOptional<z.ZodNumber>> = {};
  for (const key of keys) shape[key] = z.number().nonnegative().optional();
  return z.object(shape).transform((val) => {
    const dense = {} as Record<K, number>;
    for (const key of keys) dense[key] = (val as Record<string, number | undefined>)[key] ?? 0;
    return dense;
  });
};

const hasAnyTrue = (record: Record<string, boolean>): boolean => Object.values(record).some(Boolean);
const hasAnyCount = (record: Record<string, number>): boolean => Object.values(record).some((v) => v > 0);

// ── Appointments ──────────────────────────────────────────────────────────

const appointmentSchema = z.object({
  id: z.string().optional().default(() => Math.random().toString(36).slice(2)),
  title: z.string(),
  location: z.string().optional(),
  details: z.string().optional(),
  date: z.string(),
  alertOption: z.number().optional(),
  notificationId: z.string().optional(),
});

// ── Bleeding section ──────────────────────────────────────────────────────

const bloodClotCountsSchema = z.object({
  small: z.number().nonnegative().optional(),
  large: z.number().nonnegative().optional(),
});

const bleedingSectionSchema = z
  .object({
    size: bleedingSizeSchema.optional(),
    bloodClots: bloodClotCountsSchema.optional(),
    productsUsed: denseCountRecordSchema(BLEEDING_PRODUCT_KEYS).optional(),
    isPeriodBleeding: z.boolean().optional(),
  })
  .transform((val) => {
    const size = val.size ?? 'none';
    const productsUsed = val.productsUsed ?? denseCountRecordSchema(BLEEDING_PRODUCT_KEYS).parse({});
    const small = val.bloodClots?.small ?? 0;
    const large = val.bloodClots?.large ?? 0;
    const hasClots = small > 0 || large > 0;
    const hasProducts = hasAnyCount(productsUsed);
    const hasBleedingData = size !== 'none' || hasClots || hasProducts;

    if (!hasBleedingData) return undefined;

    return {
      size,
      ...(hasClots ? { bloodClots: { small, large } } : {}),
      productsUsed,
      isPeriodBleeding: val.isPeriodBleeding === true,
    };
  });

// ── Emotions / Body ───────────────────────────────────────────────────────

const emotionsSectionSchema = denseBoolRecordSchema(EMOTION_KEYS).transform((val) =>
  hasAnyTrue(val) ? val : undefined,
);

const BODY_BOOL_KEYS = BODY_SYMPTOM_KEYS.filter(
  (key): key is Exclude<(typeof BODY_SYMPTOM_KEYS)[number], 'basalTemperature' | 'fever'> =>
    key !== 'basalTemperature' && key !== 'fever',
);

const bodySectionSchema = z
  .object({
    ...Object.fromEntries(BODY_BOOL_KEYS.map((key) => [key, z.boolean().optional()])),
    basalTemperature: z.number().optional(),
    // Legacy fever was a boolean toggle; coerce to undefined so only numeric values persist.
    fever: z
      .union([z.number(), z.boolean()])
      .optional()
      .transform((v) => (typeof v === 'number' ? v : undefined)),
  })
  .transform((val) => {
    const dense: Record<string, boolean> = {};
    for (const key of BODY_BOOL_KEYS) {
      dense[key] = Boolean((val as Record<string, unknown>)[key]);
    }
    const hasBool = hasAnyTrue(dense);
    const hasBasal = val.basalTemperature !== undefined && val.basalTemperature > 0;
    const hasFever = val.fever !== undefined && val.fever > 0;

    if (!hasBool && !hasBasal && !hasFever) return undefined;

    return {
      ...dense,
      ...(val.basalTemperature !== undefined ? { basalTemperature: val.basalTemperature } : {}),
      ...(val.fever !== undefined ? { fever: val.fever } : {}),
    };
  });

// ── Sexual activity ───────────────────────────────────────────────────────

const pregnancyProtectionCountsSchema = z
  .object({
    protected: z.number().nonnegative().optional(),
    unprotected: z.number().nonnegative().optional(),
  })
  .transform((val) => ({ protected: val.protected ?? 0, unprotected: val.unprotected ?? 0 }));

const sexualActivitySectionSchema = z
  .object({
    other: denseCountRecordSchema(SEXUAL_ACTIVITY_OTHER_KEYS).optional(),
    pregnancyProtection: pregnancyProtectionCountsSchema.optional(),
    stiProtection: pregnancyProtectionCountsSchema.optional(),
  })
  .transform((val) => {
    const other = val.other ?? denseCountRecordSchema(SEXUAL_ACTIVITY_OTHER_KEYS).parse({});
    const hasOther = hasAnyCount(other);
    const pregnancyProtection = val.pregnancyProtection ?? { protected: 0, unprotected: 0 };
    const hasPregnancy = hasAnyCount(pregnancyProtection);
    const stiProtection = val.stiProtection ?? { protected: 0, unprotected: 0 };
    const hasSti = hasAnyCount(stiProtection);

    if (!hasOther && !hasPregnancy && !hasSti) return undefined;

    return {
      ...(hasOther ? { other } : {}),
      pregnancyProtection,
      ...(hasSti ? { stiProtection } : {}),
    };
  });

// ── Contraception ─────────────────────────────────────────────────────────

const contraceptionSectionSchema = z
  .object({
    pill: pillStatusSchema.optional(),
    dailyOther: denseBoolRecordSchema(BARRIER_AND_DAILY_METHOD_KEYS).optional(),
    iud: iudStatusSchema.optional(),
    implant: contraceptionPatchStatusSchema.optional(),
    patch: contraceptionPatchStatusSchema.optional(),
    ring: contraceptionPatchStatusSchema.optional(),
    shot: z.boolean().optional(),
    includeCycleSummary: z.boolean().optional(),
  })
  .transform((val) => {
    const dailyOther = val.dailyOther ?? denseBoolRecordSchema(BARRIER_AND_DAILY_METHOD_KEYS).parse({});
    const hasDailyOther = hasAnyTrue(dailyOther);
    const shot = val.shot === true;
    const includeCycleSummary = val.includeCycleSummary === true;
    const hasContraception =
      val.pill !== undefined ||
      val.iud !== undefined ||
      val.implant !== undefined ||
      val.patch !== undefined ||
      val.ring !== undefined ||
      shot ||
      hasDailyOther ||
      includeCycleSummary;

    if (!hasContraception) return undefined;

    return {
      ...(val.pill !== undefined ? { pill: val.pill } : {}),
      ...(hasDailyOther ? { dailyOther } : {}),
      ...(val.iud !== undefined ? { iud: val.iud } : {}),
      ...(val.implant !== undefined ? { implant: val.implant } : {}),
      ...(val.patch !== undefined ? { patch: val.patch } : {}),
      ...(val.ring !== undefined ? { ring: val.ring } : {}),
      shot,
      includeCycleSummary,
    };
  });

// ── Tests ─────────────────────────────────────────────────────────────────

const testsSectionSchema = z
  .object({
    ovulation: testResultSchema.optional(),
    pregnancy: testResultSchema.optional(),
    sti: testResultSchema.optional(),
  })
  .transform((val) => {
    if (val.ovulation === undefined && val.pregnancy === undefined && val.sti === undefined) {
      return undefined;
    }
    return val;
  });

// ── Root CalendarDay schema ───────────────────────────────────────────────

export const calendarDaySchema = z
  .object({
    date: z.string().min(1),
    note: z.string().nullable().optional().default(null),
    isBleeding: z.boolean().optional().default(false),
    isPredictedBleedingDay: z.boolean().optional().default(false),
    bleeding: bleedingSectionSchema.optional(),
    emotions: emotionsSectionSchema.optional(),
    body: bodySectionSchema.optional(),
    sexualActivity: sexualActivitySectionSchema.optional(),
    contraception: contraceptionSectionSchema.optional(),
    tests: testsSectionSchema.optional(),
    appointments: z.array(appointmentSchema).optional().default([]),
  })
  .transform((val) => ({
    date: val.date,
    note: val.note,
    isPredictedBleedingDay: val.isPredictedBleedingDay,
    // Nested flag wins when bleeding data exists; falls back to the raw
    // top-level column (old rows saved before isPeriodBleeding existed).
    isBleeding: val.bleeding?.isPeriodBleeding ?? val.isBleeding,
    ...(val.bleeding ? { bleeding: val.bleeding } : {}),
    ...(val.emotions ? { emotions: val.emotions } : {}),
    ...(val.body ? { body: val.body } : {}),
    ...(val.sexualActivity ? { sexualActivity: val.sexualActivity } : {}),
    ...(val.contraception ? { contraception: val.contraception } : {}),
    ...(val.tests ? { tests: val.tests } : {}),
    appointments: val.appointments,
  }));

// ── Public API ────────────────────────────────────────────────────────────

/** Write path: throws on invalid input. Use before every SQLite write. */
export const normalizeCalendarDay = (input: unknown): CalendarDay => calendarDaySchema.parse(input) as CalendarDay;

export type SafeNormalizeResult =
  | { success: true; data: CalendarDay }
  | { success: false; error: z.ZodError };

/** Read path: never throws. Use so a malformed row can be logged and skipped instead of crashing the app. */
export const safeNormalizeCalendarDay = (input: unknown): SafeNormalizeResult => {
  const result = calendarDaySchema.safeParse(input);
  if (result.success) {
    return { success: true, data: result.data as CalendarDay };
  }
  return { success: false, error: result.error };
};
