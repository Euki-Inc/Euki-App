/** Raw row shape returned by SQLite before JSON.parse is applied. */
export interface RawCalendarDayRow {
  date: string;
  note: string | null;
  isBleeding: number;
  isPredictedBleedingDay: number;
  bleeding: string | null;
  emotions: string | null;
  body: string | null;
  sexualActivity: string | null;
  contraception: string | null;
  tests: string | null;
  appointments: string;
}
