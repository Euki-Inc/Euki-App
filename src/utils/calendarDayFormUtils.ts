import type { TrackCategory } from '@/src/types/TrackIconTypes';
import { normalizeCalendarDay } from '@/src/schemas/calendarDaySchema';
import {
  BARRIER_AND_DAILY_METHOD_KEYS,
  BLEEDING_PRODUCT_KEYS,
  BODY_SYMPTOM_KEYS,
  EMOTION_KEYS,
  SEXUAL_ACTIVITY_OTHER_KEYS,
  type Appointment,
  type BarrierAndDailyMethodCounts,
  type BleedingProductCounts,
  type BleedingSize,
  type BloodClotCounts,
  type BodySymptomBoolKey,
  type BodySymptomCounts,
  type CalendarDay,
  type ContraceptionPatchStatus,
  type EmotionCounts,
  type IUDStatus,
  type PillStatus,
  type PregnancyProtectionCounts,
  type SexualActivityOtherCounts,
  type TestsSection
} from '@/src/types/calendarItemTypes';

export const MAX_BLOOD_CLOT_COUNT = 10;
/** Shared max for countable track icons (products, sexual activity, etc.). */
export const MAX_COUNTABLE_ICON_COUNT = 10;

/** Dense form state — every key exists so UI grids can bind without null checks. */
export interface TrackFormDraft {
  date: string;
  note: string | null;
  isBleeding: boolean;
  isPredictedBleedingDay: boolean;
  bleeding: {
    size: BleedingSize;
    bloodClots: BloodClotCounts;
    productsUsed: BleedingProductCounts;
  };
  emotions: EmotionCounts;
  body: BodySymptomCounts;
  sexualActivity: {
    other: SexualActivityOtherCounts;
    pregnancyProtection: PregnancyProtectionCounts;
    stiProtection: PregnancyProtectionCounts;
  };
  contraception: {
    pill?: PillStatus;
    dailyOther: BarrierAndDailyMethodCounts;
    iud?: IUDStatus;
    implant?: ContraceptionPatchStatus;
    patch?: ContraceptionPatchStatus;
    ring?: ContraceptionPatchStatus;
    shot: boolean;
    includeCycleSummary: boolean;
  };
  tests: TestsSection;
  appointments: Appointment[];
}

const hasAnyCount = (obj: object): boolean =>
  Object.values(obj).some((v) => typeof v === 'number' && v > 0);

const hasAnyTrue = (obj: Record<string, boolean>): boolean =>
  Object.values(obj).some(Boolean);

const emptyBoolRecord = <T extends string>(keys: readonly T[]): Record<T, boolean> =>
  Object.fromEntries(keys.map((k) => [k, false])) as Record<T, boolean>;

const emptyCountRecord = <T extends string>(keys: readonly T[]): Record<T, number> =>
  Object.fromEntries(keys.map((k) => [k, 0])) as Record<T, number>;

export const emptyBleedingProducts = (): BleedingProductCounts =>
  emptyCountRecord(BLEEDING_PRODUCT_KEYS);

export const emptyEmotionCounts = (): EmotionCounts =>
  emptyBoolRecord(EMOTION_KEYS);

export const emptyBodyCounts = (): BodySymptomCounts =>
  emptyBoolRecord(BODY_SYMPTOM_KEYS.filter(
    (k): k is BodySymptomBoolKey => k !== 'basalTemperature' && k !== 'fever',
  )) as BodySymptomCounts;

export const emptySexualOtherCounts = (): SexualActivityOtherCounts =>
  emptyCountRecord(SEXUAL_ACTIVITY_OTHER_KEYS);

export const emptyBarrierCounts = (): BarrierAndDailyMethodCounts =>
  emptyBoolRecord(BARRIER_AND_DAILY_METHOD_KEYS);

export const createEmptyTrackFormDraft = (date: string): TrackFormDraft => ({
  date,
  note: null,
  isBleeding: false,
  isPredictedBleedingDay: false,
  bleeding: {
    size: 'none',
    bloodClots: { small: 0, large: 0 },
    productsUsed: emptyBleedingProducts(),
  },
  emotions: emptyEmotionCounts(),
  body: emptyBodyCounts(),
  sexualActivity: {
    other: emptySexualOtherCounts(),
    pregnancyProtection: { protected: 0, unprotected: 0 },
    stiProtection: { protected: 0, unprotected: 0 },
  },
  contraception: {
    dailyOther: emptyBarrierCounts(),
    shot: false,
    includeCycleSummary: false,
  },
  tests: {},
  appointments: [],
});

/** Flow size or blood clots — gates the "Period bleeding" checkbox in TrackModal. */
export const hasBleedingFlowOrClots = (
  bleeding: Pick<TrackFormDraft['bleeding'], 'size' | 'bloodClots'>,
): boolean =>
  bleeding.size !== 'none' ||
  bleeding.bloodClots.small > 0 ||
  bleeding.bloodClots.large > 0;

/** Expand a sparse SQLite CalendarDay into dense form defaults. */
export const expandCalendarDayForForm = (
  date: string,
  day: CalendarDay | null,
): TrackFormDraft => {
  const base = createEmptyTrackFormDraft(date);
  if (!day) {
    return base;
  }

  return {
    date: day.date,
    note: day.note,
    // Prefer nested flag when present (new saves); fall back to top-level column.
    isBleeding: day.bleeding?.isPeriodBleeding ?? day.isBleeding,
    isPredictedBleedingDay: day.isPredictedBleedingDay,
    bleeding: {
      size: day.bleeding?.size ?? 'none',
      bloodClots: day.bleeding?.bloodClots ?? { small: 0, large: 0 },
      productsUsed: {
        ...emptyBleedingProducts(),
        ...day.bleeding?.productsUsed,
      },
    },
    emotions: {
      ...emptyEmotionCounts(),
      ...day.emotions,
    },
    body: {
      ...emptyBodyCounts(),
      ...day.body,
    },
    sexualActivity: {
      other: {
        ...emptySexualOtherCounts(),
        ...day.sexualActivity?.other,
      },
      pregnancyProtection: day.sexualActivity?.pregnancyProtection ?? {
        protected: 0,
        unprotected: 0,
      },
      stiProtection: day.sexualActivity?.stiProtection ?? {
        protected: 0,
        unprotected: 0,
      },
    },
    contraception: {
      ...(day.contraception?.pill !== undefined ? { pill: day.contraception.pill } : {}),
      dailyOther: {
        ...emptyBarrierCounts(),
        ...day.contraception?.dailyOther,
      },
      ...(day.contraception?.iud !== undefined ? { iud: day.contraception.iud } : {}),
      ...(day.contraception?.implant !== undefined ? { implant: day.contraception.implant } : {}),
      ...(day.contraception?.patch !== undefined ? { patch: day.contraception.patch } : {}),
      ...(day.contraception?.ring !== undefined ? { ring: day.contraception.ring } : {}),
      shot: day.contraception?.shot ?? false,
      includeCycleSummary: day.contraception?.includeCycleSummary ?? false,
    },
    tests: { ...day.tests },
    appointments: day.appointments ?? [],
  };
};

/**
 * Convert dense form draft to sparse CalendarDay for SQLite storage.
 * Delegates all "omit when empty" decisions to normalizeCalendarDay() (the
 * single Zod gate shared with the SQLite read/write and migration
 * boundaries) instead of re-implementing per-section omit rules here.
 */
export const normalizeTrackFormDraft = (draft: TrackFormDraft): CalendarDay =>
  normalizeCalendarDay({
    date: draft.date,
    note: draft.note,
    isPredictedBleedingDay: draft.isPredictedBleedingDay,
    bleeding: { ...draft.bleeding, isPeriodBleeding: draft.isBleeding },
    emotions: draft.emotions,
    body: draft.body,
    sexualActivity: draft.sexualActivity,
    contraception: draft.contraception,
    tests: draft.tests,
    appointments: draft.appointments,
  });

export const hasDataInCategory = (
  draft: TrackFormDraft,
  category: TrackCategory,
): boolean => {
  switch (category) {
    case 'bleeding': {
      const { size, bloodClots, productsUsed } = draft.bleeding;
      return (
        size !== 'none' ||
        bloodClots.small > 0 ||
        bloodClots.large > 0 ||
        Object.values(productsUsed).some((v) => v > 0)
      );
    }
    case 'emotions':
      return hasAnyTrue(draft.emotions);
    case 'body':
      return hasAnyTrue(draft.body as Record<string, boolean>) ||
        (draft.body.basalTemperature !== undefined && draft.body.basalTemperature > 0) ||
        (draft.body.fever !== undefined && draft.body.fever > 0);
    case 'sexualActivity':
      return (
        hasAnyCount(draft.sexualActivity.other) ||
        hasAnyCount(draft.sexualActivity.pregnancyProtection) ||
        hasAnyCount(draft.sexualActivity.stiProtection)
      );
    case 'contraception': {
      const c = draft.contraception;
      return (
        c.pill !== undefined ||
        c.iud !== undefined ||
        c.implant !== undefined ||
        c.patch !== undefined ||
        c.ring !== undefined ||
        c.shot ||
        c.includeCycleSummary ||
        hasAnyTrue(c.dailyOther)
      );
    }
    case 'tests':
      return (
        draft.tests.ovulation !== undefined ||
        draft.tests.pregnancy !== undefined ||
        draft.tests.sti !== undefined
      );
    case 'appointments':
      return draft.appointments.length > 0;
    case 'note':
      return draft.note != null && draft.note.trim().length > 0;
    default:
      return false;
  }
};

export const clampBloodClotCount = (value: number): number =>
  Math.max(0, Math.min(MAX_BLOOD_CLOT_COUNT, value));

export const clampCount = (value: number, min = 0): number =>
  Math.max(min, Math.min(MAX_COUNTABLE_ICON_COUNT, value));
