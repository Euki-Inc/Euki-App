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

export const SEXUAL_OTHER_ICONS: Record<SexualActivityOtherKey, TrackIconComponent> = {
  analSex: T.AnalSexIcon,
  oralSex: T.OralSexIcon,
  penetrativeSex: T.VaginalSexIcon,
  masturbation: T.MasturbationIcon,
  sexToys: T.SexToysIcon,
  orgasm: T.OrgasmIcon,
};

export const SEXUAL_OTHER_LABELS: Record<SexualActivityOtherKey, string> = {
  analSex: 'Anal sex',
  oralSex: 'Oral sex',
  penetrativeSex: 'Vaginal sex',
  masturbation: 'Masturbation',
  sexToys: 'Sex toys',
  orgasm: 'Orgasm',
};

export const BLEEDING_SIZE_ICONS: Record<Exclude<BleedingSize, 'none'>, TrackIconComponent> = {
  spotting: T.SpottingIcon,
  light: T.LightFlowIcon,
  medium: T.MediumFlowIcon,
  heavy: T.HeavyFlowIcon,
};

export const BLEEDING_SIZE_LABELS: Record<Exclude<BleedingSize, 'none'>, string> = {
  spotting: 'Spotting',
  light: 'Light flow',
  medium: 'Medium flow',
  heavy: 'Heavy flow',
};

export const BLEEDING_PRODUCT_ICONS: Record<BleedingProductKey, TrackIconComponent> = {
  disposablePad: T.DisposablePadIcon,
  liner: T.LinerIcon,
  tampon: T.TamponIcon,
  menstrualCup: T.MenstrualCupIcon,
  reusablePad: T.ReusablePadIcon,
  periodUnderwear: T.PeriodUnderwearIcon,
  menstrualDisc: T.MenstrualDiscIcon,
};

export const BLEEDING_PRODUCT_LABELS: Record<BleedingProductKey, string> = {
  disposablePad: 'Disposable pad',
  liner: 'Liner',
  tampon: 'Tampon',
  menstrualCup: 'Menstrual cup',
  reusablePad: 'Reusable pad',
  periodUnderwear: 'Period underwear',
  menstrualDisc: 'Menstrual disc',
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

export const EMOTION_LABELS: Record<EmotionKey, string> = {
  calm: 'Calm',
  stressed: 'Stressed',
  unmotivated: 'Unmotivated',
  sad: 'Sad',
  happy: 'Happy',
  irritable: 'Irritable',
  angry: 'Angry',
  energetic: 'Energetic',
  horny: 'Horny',
  moodswings: 'Mood swings',
  worried: 'Worried',
  anxious: 'Anxious',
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

export const BODY_LABELS: Record<BodySymptomTrackKey, string> = {
  acne: 'Acne',
  bloating: 'Bloating',
  cramps: 'Cramps',
  cravings: 'Cravings',
  discharge: 'Discharge',
  fatigue: 'Fatigue',
  fever: 'Fever',
  headache: 'Headache',
  itchiness: 'Itchiness',
  nausea: 'Nausea',
  stomachache: 'Stomachache',
  tenderChest: 'Chest tenderness',
  ovulation: 'Ovulation',
  basalTemperature: 'Basal temperature',
  pms: 'PMS',
  backPain: 'Back pain',
  jointPain: 'Joint pain',
  constipation: 'Constipation',
  diarrhea: 'Diarrhea',
  urinaryIssues: 'Urinary issues',
  sleepIssues: 'Sleep issues',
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

export const BARRIER_LABELS: Record<BarrierAndDailyMethodKey, string> = {
  condom: 'Condom',
  diaphragm: 'Diaphragm',
  cervicalCap: 'Cervical cap',
  sponge: 'Sponge',
  spermicide: 'Spermicide',
  pullOut: 'Pull-out',
  emergencyContraception: 'Emergency contraception',
};

/** Re-export key arrays for consumers that need iteration order. */
export {
  BARRIER_AND_DAILY_METHOD_KEYS,
  BLEEDING_PRODUCT_KEYS,
  BODY_SYMPTOM_KEYS,
  BODY_SYMPTOM_TRACK_KEYS,
  EMOTION_KEYS
};

