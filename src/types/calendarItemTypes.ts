export type BleedingSize = 'none' | 'spotting' | 'light' | 'medium' | 'heavy';
export type PillStatus = 'not tracked' | 'not taken' | 'taken'; 
export type TestResult = 'not tracked' | 'negative' | 'positive';
export type IUDStatus = 'not tracked' | 'no' | 'yes';

export interface Appointment {
  title: string;
  location: string;
  date: string | null; // ISO string
  id?: string;
  alertOption?: number;
}

export interface CalendarItem {
  pk?: number; // not sure what this is
  ent?: number; // not sure what this is
  opt?: number; // not sure what this is
  date: string;
  note: string | null;

  // Bleeding
  bleedingSize: BleedingSize | number; //android 0, 1, 2, 3 // ios none, spotting, light, medium, heavy
  bloodClotsCounter?: number[]; // for android [1,1] for small clots and big clots // CHECK FOR IOS
  contraceptionProductsCounter: number[]; // array lenghth of 7 -> reusable pad, disposablepad, tampon, menstrual cup, menstrual disc, period underwear, liner // CHECK FOR IOS

  // Contraception
  contraceptionPill: PillStatus; // ***for android 0 for taken,have to check what value for not taken or double
  contraceptionPatch: number; // android 0 = new, 1 = removed // CHECK IOS
  contraceptionRing: number; // android 0 new 1 removed // CHECK IOS
  contraceptionIUD: IUDStatus; //for android new =  0, checked strings = 1, removed = 2 
  contraceptionImplant: number; // android 0 = new, 1 = removed // CHECK IOS-1 or bigger than 0
  contraceptionShot: number;     // android "SHOT" // CHECK IOS
//   contraceptionShotV2?: number; // WHAT IS THIS FOR? -1 or bigger than 0
  contraceptionDailyOther: number[]; // android "[0,1,2,3,4,5,6]" -> condom, diaphragm, cervical cap, sponge, spermicide, pull out, emergency contraception // CHECK IOS
  contraceptionLongTermOther: number[]; // WHAT IS THIS FOR??? ASK CC
  contraceptionIncludeCycleSummary: number; // 0 or 1  //WHAT does this mean? Ask CC 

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