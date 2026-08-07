import type { TrackCategory } from '@/src/types/TrackIconTypes';
import {
  BARRIER_AND_DAILY_METHOD_KEYS,
  BLEEDING_PRODUCT_KEYS,
  BODY_SYMPTOM_KEYS,
  EMOTION_KEYS,
  SEXUAL_ACTIVITY_OTHER_KEYS,
  type Appointment,
  type BarrierAndDailyMethodCounts,
  type BleedingProductCounts,
  type BleedingSection,
  type BleedingSize,
  type BloodClotCounts,
  type BodySymptomBoolKey,
  type BodySymptomCounts,
  type CalendarDay,
  type ContraceptionPatchStatus,
  type ContraceptionSection,
  type EmotionCounts,
  type IUDStatus,
  type PillStatus,
  type PregnancyProtectionCounts,
  type SexualActivityOtherCounts,
  type SexualActivitySection,
  type TestsSection
} from '@/src/types/calendarItemTypes';

export const MAX_BLOOD_CLOT_COUNT = 10;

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
    (k): k is BodySymptomBoolKey => k !== 'basalTemperature',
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
    isBleeding: day.isBleeding,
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

const normalizeBleeding = (
  bleeding: TrackFormDraft['bleeding'],
): BleedingSection | undefined => {
  const { size, bloodClots, productsUsed } = bleeding;
  const hasClots = bloodClots.small > 0 || bloodClots.large > 0;
  const hasProducts = Object.values(productsUsed).some((v) => v > 0);
  const hasBleedingData = size !== 'none' || hasClots || hasProducts;

  if (!hasBleedingData) {
    return undefined;
  }

  return {
    size,
    ...(hasClots ? { bloodClots } : {}),
    productsUsed,
  };
};

const normalizeSexualActivity = (
  sexualActivity: TrackFormDraft['sexualActivity'],
): SexualActivitySection | undefined => {
  const { other, pregnancyProtection, stiProtection } = sexualActivity;
  const hasOther = hasAnyCount(other);
  const hasPregnancy = hasAnyCount(pregnancyProtection);
  const hasSti = hasAnyCount(stiProtection);

  if (!hasOther && !hasPregnancy && !hasSti) {
    return undefined;
  }

  return {
    ...(hasOther ? { other } : {}),
    pregnancyProtection,
    ...(hasSti ? { stiProtection } : {}),
  };
};

const normalizeContraception = (
  contraception: TrackFormDraft['contraception'],
): ContraceptionSection | undefined => {
  const { pill, dailyOther, shot, includeCycleSummary, iud, implant, patch, ring } =
    contraception;
  const hasDailyOther = hasAnyTrue(dailyOther);
  const hasContraception =
    pill !== undefined ||
    iud !== undefined ||
    implant !== undefined ||
    patch !== undefined ||
    ring !== undefined ||
    shot ||
    hasDailyOther ||
    includeCycleSummary;

  if (!hasContraception) {
    return undefined;
  }

  return {
    ...(pill !== undefined ? { pill } : {}),
    ...(hasDailyOther ? { dailyOther } : {}),
    ...(iud !== undefined ? { iud } : {}),
    ...(implant !== undefined ? { implant } : {}),
    ...(patch !== undefined ? { patch } : {}),
    ...(ring !== undefined ? { ring } : {}),
    shot,
    includeCycleSummary,
  };
};

const normalizeTests = (tests: TestsSection): TestsSection | undefined => {
  const { ovulation, pregnancy, sti } = tests;
  if (ovulation === undefined && pregnancy === undefined && sti === undefined) {
    return undefined;
  }
  return {
    ...(ovulation !== undefined ? { ovulation } : {}),
    ...(pregnancy !== undefined ? { pregnancy } : {}),
    ...(sti !== undefined ? { sti } : {}),
  };
};

/** Convert dense form draft to sparse CalendarDay for SQLite storage. */
export const normalizeTrackFormDraft = (draft: TrackFormDraft): CalendarDay => {
  const bleeding = normalizeBleeding(draft.bleeding);
  const hasEmotions = hasAnyTrue(draft.emotions);
  const hasBody = hasAnyTrue(draft.body as Record<string, boolean>) ||
    (draft.body.basalTemperature !== undefined && draft.body.basalTemperature > 0);
  const sexualActivity = normalizeSexualActivity(draft.sexualActivity);
  const contraception = normalizeContraception(draft.contraception);
  const tests = normalizeTests(draft.tests);

  return {
    date: draft.date,
    note: draft.note,
    // Any bleeding activity (flow / clots / products) — not only flow size —
    // so calendar dots and period indicators stay in sync with tracked data.
    isBleeding: bleeding !== undefined,
    isPredictedBleedingDay: draft.isPredictedBleedingDay,
    ...(bleeding ? { bleeding } : {}),
    ...(hasEmotions ? { emotions: draft.emotions } : {}),
    ...(hasBody ? { body: draft.body } : {}),
    ...(sexualActivity ? { sexualActivity } : {}),
    ...(contraception ? { contraception } : {}),
    ...(tests ? { tests } : {}),
    appointments: draft.appointments,
  };
};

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
        (draft.body.basalTemperature !== undefined && draft.body.basalTemperature > 0);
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
  Math.max(min, value);
