/** Raw row shape returned by the iOS Core Data ZEUKCALENDARITEM table. */
export interface IosLegacyRow {
  Z_PK: number;
  ZDATE: number;
  ZNOTE: string | null;
  ZBLEEDINGSIZE: number;
  ZBLEEDINGCLOTSCOUNTER: unknown;
  ZBLEEDINGPRODUCTSCOUNTER: unknown;
  ZEMOTIONS: unknown;
  ZBODY: unknown;
  ZAPPOINTMENTS: unknown;
  ZCONTRACEPTIONPILL: number;
  ZCONTRACEPTIONPATCH: number;
  ZCONTRACEPTIONRING: number;
  ZCONTRACEPTIONIUD: number;
  ZCONTRACEPTIONIMPLANT: number;
  ZCONTRACEPTIONSHOTV2: number;
  ZCONTRACEPTIONDAILYOTHER: unknown;
  ZINCLUDECYCLESUMMARY: number;
  ZSEXUALOTHERCOUNTER: unknown;
  ZSEXUALPROTECTIONPREGNANCYCOUNTER: unknown;
  ZSEXUALPROTECTIONSTICOUNTER: unknown;
  ZTESTPREGNANCY: number;
  ZTESTSTI: number;
}

/** Raw row shape returned by the Android legacy CalendarItem table. */
export interface AndroidLegacyRow {
  date: string | number;
  note: string | null;
  bleedingSize: string | number;
  bloodClotsCounter: string | null;
  bleedingProductsUsed: string | null;
  emotions: string | null;
  body: string | null;
  contraceptionPill: string;
  contraceptionPatch: string | number;
  contraceptionRing: string | number;
  contraceptionIUD: string | number;
  contraceptionImplant: string | number;
  contraceptionShot: string | number | boolean;
  contraceptionDailyOther: string | null;
  contraceptionIncludeCycleSummary: string | number | boolean;
  contraceptionSexualOtherCounter: string | null;
  contraceptionSexualProtectionPregnancyCounter: string | null;
  contraceptionSexualProtectionSTICounter: string | null;
  contraceptionPregnancyTest: string | number;
  contraceptionSTITest: string | number;
}
