import type {
  Appointment,
  BleedingSize,
  ContraceptionPatchStatus,
  PillStatus,
  TestResult
} from './calendarItemTypes';

// --- Nested UI / app model (map from flat `CalendarItem` at boundaries) ---

export const BLEEDING_PRODUCT_KEYS = [
  'reusablePad',
  'disposablePad',
  'tampon',
  'menstrualCup',
  'menstrualDisc',
  'periodUnderwear',
] as const;
export type BleedingProductKey = (typeof BLEEDING_PRODUCT_KEYS)[number];
export type BleedingProductCounts = Record<BleedingProductKey, number>;

/** [smallClots, bigClots] — align with native `bloodClotsCounter` when present */
export type BloodClotCounts = readonly [small: number, large: number];

export interface BleedingSection {
  size: BleedingSize;
  bloodClots?: BloodClotCounts;
  productsUsed: BleedingProductCounts;
  /** True when "Period bleeding" checkbox was checked on save; omitted if no bleeding data. */
  isPeriodBleeding?: boolean;
}

export const BARRIER_AND_DAILY_METHOD_KEYS = [
  'condom',
  'diaphragm',
  'cervicalCap',
  'sponge',
  'spermicide',
  'pullOut',
  'emergencyContraception',
] as const;
export type BarrierAndDailyMethodKey = (typeof BARRIER_AND_DAILY_METHOD_KEYS)[number];
export type BarrierAndDailyMethodCounts = Record<BarrierAndDailyMethodKey, number>;

export interface ContraceptionSection {
  pill: PillStatus;
  patch?: ContraceptionPatchStatus;
  ring?: ContraceptionPatchStatus;
  implant?: ContraceptionPatchStatus;
  shot: boolean;
  dailyOther: BarrierAndDailyMethodCounts;
  includeCycleSummary: boolean;
}

/** Length 6 — matches native `contraceptionSexualOtherCounter`; confirm sixth slot with backend */
export const SEXUAL_ACTIVITY_OTHER_KEYS = [
  'masturbation',
  'oralSex',
  'orgasm',
  'sexToys',
  'analSex',
  'penetrativeSex',
] as const;
export type SexualActivityOtherKey = (typeof SEXUAL_ACTIVITY_OTHER_KEYS)[number];
export type SexualActivityOtherCounts = Record<SexualActivityOtherKey, number>;

export interface PregnancyProtectionCounts {
  protected: number;
  unprotected: number;
}

export interface SexualActivitySection {
  other: SexualActivityOtherCounts;
  pregnancyProtection: PregnancyProtectionCounts;
  stiProtection: PregnancyProtectionCounts;
}

export interface TestsSection {
  pregnancy: TestResult;
  sti: TestResult;
}

export const EMOTION_KEYS = [
  'calm',
  'stressed',
  'unmotivated',
  'sad',
  'happy',
  'irritable',
  'angry',
  'energetic',
  'horny',
] as const;
export type EmotionKey = (typeof EMOTION_KEYS)[number];
export type EmotionCounts = Record<EmotionKey, number>;

export const BODY_SYMPTOM_KEYS = [
  'acne',
  'bloating',
  'cramps',
  'cravings',
  'discharge',
  'fatigue',
  'fever',
  'headache',
  'itchiness',
  'nausea',
  'severePain',
  'stomachache',
  'tenderChest',
  'ovulation',
] as const;
export type BodySymptomKey = (typeof BODY_SYMPTOM_KEYS)[number];
export type BodySymptomCounts = Record<BodySymptomKey, number>;

export type CalendarDayMeta = {
  pk?: number;
  ent?: number;
  opt?: number;
};

/** Nested shape for UI and domain logic; map from/to `CalendarItem` at storage boundaries */
// CalendarDay[] 0 index would have oldest date and last index would have most recent date
export interface CalendarDay {
  date: string;
  meta?: CalendarDayMeta;
  note: string | null;
  appointments: Appointment[];
  bleeding: BleedingSection;
  contraception: ContraceptionSection;
  sexualActivity: SexualActivitySection;
  tests: TestsSection;
  emotions: EmotionCounts;
  body: BodySymptomCounts | null;
}
