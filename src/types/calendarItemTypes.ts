export type BleedingSize = 'none' | 'spotting' | 'light' | 'medium' | 'heavy';
export type PillStatus = 'not taken' | 'taken' | 'double'; 
export type TestResult = 'negative' | 'positive';
export type IUDStatus = 'new' | 'checked' | 'removed';
export type ContraceptionPatchStatus = 'new' | 'removed';



export interface CalendarDay {
  date: string;
  isBleeding: boolean;
  isPredictedBleedingDay: boolean;
 
  bleeding?: BleedingSection;
  emotions?: EmotionCounts;
  body?: BodySymptomCounts;
  appointments?: Appointment[];
  sexualActivity?: SexualActivitySection;
  contraception?: ContraceptionSection;
  tests?: TestsSection;
  note: string | null;
}

/** Same shape as `react-native-calendars` multi-dot entries (`key` + `color`). */
export type CalendarMarkedDot = { key: string; color: string };

/** Marked date entry: multi-dot row + optional period strip (`react-native-calendars` period props). */
export type CalendarMarkedDay = {
  dots?: CalendarMarkedDot[];
  startingDay?: boolean;
  endingDay?: boolean;
  color?: string;
  textColor?: string;
  disabled?: boolean;
  selected?: boolean;
};

export interface Appointment {
  title: string;
  location: string;
  date: string; // ISO string
  id?: string;
  alertOption?: number;
}


export const BLEEDING_PRODUCT_KEYS = [
  'reusablePad',
  'disposablePad',
  'Info-Menstruation-Accordions-Products_Tampon',
  'menstrualCup',
  'menstrualDisc',
  'periodUnderwear',
  'Info-Menstruation-Accordions-Products_Liner',
] as const;
export type BleedingProductKey = (typeof BLEEDING_PRODUCT_KEYS)[number];
export type BleedingProductCounts = Record<BleedingProductKey, number>;

/** [smallClots, bigClots] — align with native `bloodClotsCounter` when present */
export type BloodClotCounts = 'small' | 'large';

export interface BleedingSection {
  size?: BleedingSize;
  bloodClots?: BloodClotCounts;
  productsUsed?: BleedingProductCounts;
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
export type BarrierAndDailyMethodCounts = Record<BarrierAndDailyMethodKey, boolean>;

export interface ContraceptionSection {
  pill: PillStatus;
  dailyOther: BarrierAndDailyMethodCounts;
  iud: IUDStatus;
  implant: ContraceptionPatchStatus;
  patch: ContraceptionPatchStatus;
  ring: ContraceptionPatchStatus;
  shot: boolean;
  includeCycleSummary: boolean; //ASK CC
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
  ovulation?: TestResult;
  pregnancy?: TestResult;
  sti?: TestResult;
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
export type EmotionCounts = Record<EmotionKey, boolean>;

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
  'Info-Menstruation-Accordions_Cycle101Subaccordion2',
] as const;
export type BodySymptomKey = (typeof BODY_SYMPTOM_KEYS)[number];
export type BodySymptomCounts = Record<BodySymptomKey, boolean>;

export type CalendarDayMeta = {
  pk?: number;
  ent?: number;
  opt?: number;
};


// --- Flat row (native / DB) ---

export interface CalendarItem {
  pk?: number; // not sure what this is
  ent?: number; // not sure what this is
  opt?: number; // not sure what this is
  date: string; //KEEP ios comes back in timestamp format 1772352000000 and we convert to "Sat Mar 21 2026"
  note: string | null //KEEP;

  // Bleeding
  bleedingSize: BleedingSize; //android 0, 1, 2, 3 // ios none, spotting, light, medium, heavy
  bloodClotsCounter?: number[]; // for android [1,1] for small clots and big clots // CHECK FOR IOS
  bleedingProductsUsed: number[]; // array lenghth of 7 -> reusable pad, disposablepad, tampon, menstrual cup, menstrual disc, period underwear, liner // CHECK FOR IOS

  // Contraception
  contraceptionPill: PillStatus; // ***for android 0 for taken,have to check what value for not taken or double
  contraceptionPatch: ContraceptionPatchStatus; // android 0 = new, 1 = removed // CHECK IOS
  contraceptionRing: ContraceptionPatchStatus; // android 0 new 1 removed // CHECK IOS
  contraceptionIUD: IUDStatus; //for android new =  0, checked strings = 1, removed = 2 
  contraceptionImplant: ContraceptionPatchStatus; // android 0 = new, 1 = removed // CHECK IOS-1 or bigger than 0
  contraceptionShot: boolean;     // android "SHOT" // CHECK IOS, set default to false
//   contraceptionShotV2?: number; // WHAT IS THIS FOR? -1 or bigger than 0
  contraceptionDailyOther: number[]; // android "[0,1,2,3,4,5,6]" -> condom, diaphragm, cervical cap, sponge, spermicide, pull out, emergency contraception // CHECK IOS
  // contraceptionLongTermOther: number[]; // WHAT IS THIS FOR??? ASK CC
  contraceptionIncludeCycleSummary: boolean; // 0 or 1 update to boolean //WHAT does this mean? Ask CC 

  // Sexual activity
  contraceptionSexualOtherCounter: string[]; // "[1,1,1,1,1,1]" -> masturbation, oral sex, orgasm, sex toys, anal sex
  contraceptionSexualProtectionPregnancyCounter: number[]; //[1,1] for protected and unprotected
  contraceptionSexualProtectionSTICounter: number[]; //[1,1] for protected and unprotected

  // Tests
  contraceptionPregnancyTest: TestResult; //android positive = 0, negative = 1
  contraceptionSTITest: TestResult;//android positive = 0, negative = 1

  // Other
  emotions: number[]; // android "[0,1,2,3,4,5,6,7,8]" -> calm, stressed, unmotivated, sad, happy, irritable, angry, energetic, horny
  body: number[] | null; //"[0,1,2,3,4,5,6,7,8,9,10,11,12,13]" or null-> acne, bloating, cramps, cravings, discharge, fatigue, fever, headache, itchiness, nausea, severe pain, stomachache, tender chest, ovulation
  appointments: Appointment[];
}