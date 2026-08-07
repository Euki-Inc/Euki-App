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
  id: number;
  date: string | number;
  note: string | null;
  bleeding_size: string | number;
  bleeding_clots_counter: string | null;
  bleeding_products_counter: string | null;
  body: string | null;
  emotions: string | null;
  appointments: string | null;
  contraception_pills: string | number;
  contraception_patch: string | number;
  contraception_ring: string | number;
  contraception_iud: string | number;
  contraception_implant: string | number;
  contraception_shot: string | number | boolean | null;
  contraception_daily_other: string | null;
  include_cycle_summary: string | number | boolean;
  sexual_other_counter: string | null;
  sexual_protection_pregnancy_counter: string | null;
  sexual_protection_sti_counter: string | null;
  tests_pregnancy: string | number;
  tests_sti: string | number;
}
