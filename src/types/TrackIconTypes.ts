import React from 'react';
import type { SvgProps } from 'react-native-svg';

import * as T from '@/src/assets/images/svg/track';
import {
  BARRIER_AND_DAILY_METHOD_KEYS,
  BLEEDING_PRODUCT_KEYS,
  BODY_SYMPTOM_KEYS,
  BODY_SYMPTOM_TRACK_KEYS,
  EMOTION_KEYS,
  type BarrierAndDailyMethodKey,
  type BleedingProductKey,
  type BleedingSize,
  type BodySymptomTrackKey,
  type EmotionKey,
  type SexualActivityOtherKey,
} from '@/src/types/calendarItemTypes';

export type TrackIconProps = SvgProps & {
  size?: number;
  number?: number;
  selected?: boolean;
};

export type TrackIconComponent = React.ComponentType<TrackIconProps>;

/** Accordion / filled-circle categories used by the track modal. */
export const TRACK_CATEGORIES = [
  'bleeding',
  'emotions',
  'body',
  'sexualActivity',
  'contraception',
  'tests',
  'appointments',
  'note',
] as const;

export type TrackCategory = (typeof TRACK_CATEGORIES)[number];

/** Row order like the product reference: anal, oral, vaginal, masturbation, toys, orgasm */
export const SEXUAL_OTHER_DISPLAY_ORDER: SexualActivityOtherKey[] = [
  'analSex',
  'oralSex',
  'penetrativeSex',
  'masturbation',
  'sexToys',
  'orgasm',
];

/** Track modal grid order (design); storage key order stays in calendarItemTypes. */
export const BLEEDING_PRODUCT_DISPLAY_ORDER: BleedingProductKey[] = [
  'reusablePad',
  'disposablePad',
  'tampon',
  'menstrualCup',
  'menstrualDisc',
  'periodUnderwear',
  'liner',
];

/** Track modal grid order (design). */
export const EMOTION_DISPLAY_ORDER: EmotionKey[] = [
  'horny',
  'happy',
  'energetic',
  'calm',
  'moodswings',
  'sad',
  'unmotivated',
  'worried',
  'irritable',
  'angry',
  'stressed',
  'anxious',
];

/** Track modal grid order (design). */
export const BODY_SYMPTOM_DISPLAY_ORDER: BodySymptomTrackKey[] = [
  'ovulation',
  'basalTemperature',
  'discharge',
  'cramps',
  'tenderChest',
  'pms',
  'backPain',
  'headache',
  'jointPain',
  'bloating',
  'cravings',
  'nausea',
  'constipation',
  'diarrhea',
  'urinaryIssues',
  'stomachache',
  'acne',
  'itchiness',
  'sleepIssues',
  'fatigue',
  'fever',
];

/** Track modal grid order (design). */
export const BARRIER_DISPLAY_ORDER: BarrierAndDailyMethodKey[] = [
  'condom',
  'diaphragm',
  'cervicalCap',
  'sponge',
  'pullOut',
  'spermicide',
  'emergencyContraception',
];

export const SEXUAL_OTHER_ICONS: Record<SexualActivityOtherKey, TrackIconComponent> = {
  analSex: T.AnalSexIcon,
  oralSex: T.OralSexIcon,
  penetrativeSex: T.VaginalSexIcon,
  masturbation: T.MasturbationIcon,
  sexToys: T.SexToysIcon,
  orgasm: T.OrgasmIcon,
};

/** i18n keys — pass through `getTranslation()`. */
export const SEXUAL_OTHER_LABELS: Record<SexualActivityOtherKey, string> = {
  analSex: 'protection_other_5',
  oralSex: 'protection_other_2',
  penetrativeSex: 'protection_other_6',
  masturbation: 'protection_other_1',
  sexToys: 'protection_other_4',
  orgasm: 'protection_other_3',
};

export const SEXUAL_ACTIVITY_SECTION_LABELS = {
  sex: 'sexuality_resources_heading_2',
  protection: 'Track-SexualActivity-Protection_SubcategoryLabel',
} as const;

export const SEXUAL_PROTECTION_LABELS = {
  stiProtected: 'protection_sti_1',
  stiUnprotected: 'protection_sti_2',
  pregnancyProtected: 'protection_pregnancy_1',
  pregnancyUnprotected: 'protection_pregnancy_2',
} as const;

export const BLEEDING_SIZE_ICONS: Record<Exclude<BleedingSize, 'none'>, TrackIconComponent> = {
  spotting: T.SpottingIcon,
  light: T.LightFlowIcon,
  medium: T.MediumFlowIcon,
  heavy: T.HeavyFlowIcon,
};

/** i18n keys — pass through `getTranslation()`. */
export const BLEEDING_SIZE_LABELS: Record<Exclude<BleedingSize, 'none'>, string> = {
  spotting: 'bleeding_size_1',
  light: 'bleeding_size_2',
  medium: 'bleeding_size_3',
  heavy: 'bleeding_size_4',
};

export const BLEEDING_CLOT_LABELS = {
  small: 'bleeding_clots_1',
  large: 'bleeding_clots_2',
} as const;

export const BLEEDING_SECTION_LABELS = {
  productsUsed: 'Track-Bleeding_SubcategoryLabel',
  includeInCycle: 'Track-Bleeding_IncludeInCycleCheckbox',
} as const;

export const BLEEDING_PRODUCT_ICONS: Record<BleedingProductKey, TrackIconComponent> = {
  disposablePad: T.DisposablePadIcon,
  liner: T.LinerIcon,
  tampon: T.TamponIcon,
  menstrualCup: T.MenstrualCupIcon,
  reusablePad: T.ReusablePadIcon,
  periodUnderwear: T.PeriodUnderwearIcon,
  menstrualDisc: T.MenstrualDiscIcon,
};

/** i18n keys — pass through `getTranslation()`. */
export const BLEEDING_PRODUCT_LABELS: Record<BleedingProductKey, string> = {
  disposablePad: 'Track-Bleeding_DisposablePad',
  liner: 'Track-Bleeding_Liner',
  tampon: 'Track-Bleeding_Tampon',
  menstrualCup: 'Track-Bleeding_MenstrualCup',
  reusablePad: 'Track-Bleeding_ReusablePad',
  periodUnderwear: 'Track-Bleeding_PeriodUnderwear',
  menstrualDisc: 'Track-Bleeding_MenstrualDisc',
};

export const EMOTION_ICONS: Record<EmotionKey, TrackIconComponent> = {
  calm: T.CalmIcon,
  stressed: T.StressedIcon,
  unmotivated: T.UnmotivatedIcon,
  sad: T.SadIcon,
  happy: T.HappyIcon,
  irritable: T.IrritableIcon,
  angry: T.AngryIcon,
  energetic: T.EnergeticIcon,
  horny: T.HornyIcon,
  moodswings: T.MoodSwingsIcon,
  worried: T.WorriedIcon,
  anxious: T.AnxiousIcon,
};

/** i18n keys — pass through `getTranslation()`. */
export const EMOTION_LABELS: Record<EmotionKey, string> = {
  calm: 'emotions_1',
  stressed: 'emotions_2',
  unmotivated: 'emotions_3',
  sad: 'emotions_4',
  happy: 'emotions_5',
  irritable: 'emotions_6',
  angry: 'emotions_7',
  energetic: 'emotions_8',
  horny: 'emotions_9',
  moodswings: 'emotions_10',
  worried: 'emotions_11',
  anxious: 'emotions_12',
};

export const BODY_ICONS: Record<BodySymptomTrackKey, TrackIconComponent> = {
  acne: T.AcneIcon,
  bloating: T.BloatingIcon,
  cramps: T.CrampsIcon,
  cravings: T.CravingsIcon,
  discharge: T.DischargeIcon,
  fatigue: T.FatigueIcon,
  fever: T.FeverIcon,
  headache: T.HeadacheIcon,
  itchiness: T.ItchinessIcon,
  nausea: T.NauseaIcon,
  stomachache: T.StomachacheIcon,
  tenderChest: T.ChestTendernessIcon,
  ovulation: T.OvulationIcon,
  basalTemperature: T.BasalTemperatureIcon,
  pms: T.PMSIcon,
  backPain: T.BackPainIcon,
  jointPain: T.JointPainIcon,
  constipation: T.ConstipationIcon,
  diarrhea: T.DiarheaIcon,
  urinaryIssues: T.UrinaryIssuesIcon,
  sleepIssues: T.SleepIssuesIcon,
};

/** i18n keys — pass through `getTranslation()`. */
export const BODY_LABELS: Record<BodySymptomTrackKey, string> = {
  acne: 'body_1',
  bloating: 'body_2',
  cramps: 'body_3',
  cravings: 'body_4',
  discharge: 'body_5',
  fatigue: 'body_6',
  fever: 'body_7',
  headache: 'body_8',
  itchiness: 'body_9',
  nausea: 'body_10',
  stomachache: 'body_12',
  tenderChest: 'body_13',
  ovulation: 'body_14',
  basalTemperature: 'body_22',
  pms: 'body_15',
  backPain: 'body_16',
  jointPain: 'body_17',
  constipation: 'body_18',
  diarrhea: 'body_19',
  urinaryIssues: 'body_20',
  sleepIssues: 'body_21',
};

export const BARRIER_ICONS: Record<BarrierAndDailyMethodKey, TrackIconComponent> = {
  condom: T.CondomIcon,
  diaphragm: T.DiaphragmIcon,
  cervicalCap: T.CervicalCapIcon,
  sponge: T.SpongeIcon,
  spermicide: T.SpermicideIcon,
  pullOut: T.PulloutIcon,
  emergencyContraception: T.EmergencyContraceptionIcon,
};

/** i18n keys — pass through `getTranslation()`. */
export const BARRIER_LABELS: Record<BarrierAndDailyMethodKey, string> = {
  condom: 'condom',
  diaphragm: 'contraception_other_2',
  cervicalCap: 'contraception_other_3',
  sponge: 'contraception_other_4',
  spermicide: 'contraception_other_5',
  pullOut: 'pull_out',
  emergencyContraception: 'contraception_other_7',
};

export const CONTRACEPTION_PILL_LABELS = {
  taken: 'contraception_pill_1',
  'not taken': 'contraception_pill_2',
  double: 'contraception_pill_3',
} as const;

export const CONTRACEPTION_LONG_TERM_LABELS = {
  'iud-new': 'contraception_uid_1_list',
  'iud-checked': 'contraception_uid_2_list.57',
  'iud-removed': 'contraception_uid_3_list',
  'implant-new': 'contraception_implant_1_list',
  'implant-removed': 'contraception_implant_2_list',
  'patch-new': 'contraception_patch_1_list',
  'patch-removed': 'contraception_patch_2_list',
  'ring-new': 'contraception_ring_1_list',
  'ring-removed': 'contraception_ring_2_list',
  shot: 'shot',
} as const;

export const TEST_SECTION_LABELS = {
  ovulation: 'Info-Menstruation-Accordions_Cycle101Subaccordion2',
  pregnancy: 'test_pregnancy',
  sti: 'test_sti',
} as const;

export const TEST_RESULT_LABELS = {
  'ovulation-positive': 'Track-Tests-Ovulation_Positive',
  'ovulation-negative': 'Track-Tests-Ovulation_Negative',
  'pregnancy-positive': 'Track-Tests-Pregnancy_Positive',
  'pregnancy-negative': 'Track-Tests-Pregnancy_Negative',
  'sti-positive': 'test_sti_1',
  'sti-negative': 'test_sti_2',
} as const;

/** Re-export key arrays for consumers that need storage/migration iteration order. */
export {
  BARRIER_AND_DAILY_METHOD_KEYS,
  BLEEDING_PRODUCT_KEYS,
  BODY_SYMPTOM_KEYS,
  BODY_SYMPTOM_TRACK_KEYS,
  EMOTION_KEYS,
};

