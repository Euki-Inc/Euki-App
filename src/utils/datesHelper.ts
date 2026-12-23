import { getCalendarLocaleConfig } from '@/src/components/calendar/calendarTranslations';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
dayjs.extend(customParseFormat);

export const YYYYMMDD = 'YYYY-MM-DD';

type GestationalAge = {
  weeks: number;
  days: number;
};

export const dateExtract = (obj: { [key: string]: any }): string | null => {
    if (typeof obj === 'object' && obj !== null && !Array.isArray(obj)) {
      for (const value of Object.values(obj)) {
        if (typeof value === 'string' && !isNaN(Date.parse(value))) {
          const date = new Date(value);
          return date.toISOString().split('T')[0];
        }
      }
    }
    return null;
  };
  
  export const customRound = (input: string | number): number => {
    const num = typeof input === 'string' ? parseFloat(input) : input;
    if (isNaN(num)) {
      throw new Error('Invalid input: not a number');
    }
  
    const integerPart = Math.floor(num);
    const decimalPart = num - integerPart;
  
    return decimalPart < 0.5 ? Math.floor(num) : Math.ceil(num);
  };

export const isValidDate = (date: string): boolean => {
  return dayjs(date, YYYYMMDD, true).isValid();
};

export const calculateGestationalAge = (
  dateString: string,
): GestationalAge | undefined => {
  if (!isValidDate(dateString)) {
    return undefined;
  }

  // Local calendar-day math so a chosen YYYY-MM-DD matches the picker date.
  const diffInDays = Math.max(0, diffIsoDaysLocal(dateString, getTodayIsoDate()));
  return {
    weeks: Math.floor(diffInDays / 7),
    days: diffInDays % 7,
  };
};

/** `YYYY-MM-DD` → local `Date` at midnight (avoids UTC shift when comparing calendar days). */
export function getDateFromIsoString(date: string): Date {
  return new Date(`${date}T00:00:00`);
}

/**
 * Whole-day difference between two local ISO dates (`YYYY-MM-DD`).
 * Uses local midnight so results match calendar days (avoids UTC off-by-one).
 */
export function diffIsoDaysLocal(startIso: string, endIso: string): number {
  const start = getDateFromIsoString(startIso).getTime();
  const end = getDateFromIsoString(endIso).getTime();
  return Math.round((end - start) / (24 * 60 * 60 * 1000));
}

/** Add `days` to a local ISO date and return `YYYY-MM-DD`. */
export function addIsoDaysLocal(isoDate: string, days: number): string {
  const d = getDateFromIsoString(isoDate);
  d.setDate(d.getDate() + days);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/** Today's date in local time formatted as `YYYY-MM-DD`. */
export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/** First day of the month that is `years` before today (`YYYY-MM-01`). */
export const getFirstDayOfMonthYearsAgo = (years: number): string =>
  dayjs().subtract(years, 'year').startOf('month').format(YYYYMMDD);

/** Date `days` before today in local time, formatted as `YYYY-MM-DD`. */
export const getIsoDateDaysAgo = (days: number): string =>
  dayjs().subtract(days, 'day').format(YYYYMMDD);

/** Date `months` ahead of today in local time, formatted as `YYYY-MM-DD`. */
export const getIsoDateMonthsAhead = (months: number): string =>
  dayjs().add(months, 'month').format(YYYYMMDD);

/** First calendar day of the current month in local time (`YYYY-MM-01`). */
export function getFirstDayOfCurrentMonthIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}-01`;
}

/** Earliest date the calendar history can reach. */
export const CALENDAR_HISTORY_START = '2019-01-01';

/**
 * Whole months from `isoDate` (month start) through the current month.
 * Used to size the calendar list scroll range back to CALENDAR_HISTORY_START.
 */
export function getMonthsSince(isoDate: string): number {
  const start = dayjs(isoDate).startOf('month');
  const now = dayjs().startOf('month');
  return now.diff(start, 'month');
}

/**
 * Months before today's month to include in the calendar list.
 * Computed at startup so the list always spans back to CALENDAR_HISTORY_START.
 */
export const CALENDAR_PAST_SCROLL_RANGE = Math.max(getMonthsSince(CALENDAR_HISTORY_START) + 1, 24);

/** `Date` → local calendar `YYYY-MM-DD` (never UTC via `toISOString`). */
const dateToLocalIsoYmd = (d: Date): string => {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Normalises any legacy Android date value to a local calendar day ("YYYY-MM-DD").
 *
 * Native Android Room stores `CalendarItem.date` as `Date.getTime()` (Unix ms).
 * Calendar days are local midnights, so the ISO key must use local Y/M/D —
 * `toISOString()` would shift the day for timezones east of UTC (e.g. Bulgaria).
 *
 * Only "YYYY-MM-DD" is lexicographically sortable in SQLite, which is required
 * for BETWEEN and ORDER BY queries in calendarQueries.ts to work correctly.
 */
export const toISODate = (raw: string | number): string => {
  const asString = String(raw).trim();
  // Date-only strings are calendar days, not UTC instants.
  if (/^\d{4}-\d{2}-\d{2}$/.test(asString)) {
    return asString;
  }

  const asNumber = typeof raw === 'number' ? raw : Number(raw);
  if (!isNaN(asNumber) && asNumber > 1_000_000_000) {
    const d = new Date(asNumber);
    if (!isNaN(d.getTime())) {
      return dateToLocalIsoYmd(d);
    }
  }


  const parsed = new Date(String(raw));  
  // const parsed = new Date(asString);
  if (!isNaN(parsed.getTime())) {
    return dateToLocalIsoYmd(parsed);
  }

  throw new Error(`toISODate: cannot parse date value "${raw}"`);
};

/** `YYYY-MM-DD` → `Mon, Oct 27` / `Lun, Oct 27` using calendar translation casing. */
export const formatDayViewDate = (isoDate: string): string => {
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const { dayNamesShort, monthNamesShort } = getCalendarLocaleConfig();
  const weekday = dayNamesShort[date.getDay()];
  const monthName = monthNamesShort[date.getMonth()];
  return `${weekday}, ${monthName} ${day}`;
};

/** `Date` → `h:mmam` / `h:mmpm` (e.g. `9:30am`), matching TimePicker slots. */
export function formatAmPmTime(d: Date): string {
  const h = d.getHours();
  const m = String(d.getMinutes()).padStart(2, '0');
  const period = h < 12 ? 'am' : 'pm';
  const displayH = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${displayH}:${m}${period}`;
}

/** ISO 8601 UTC (e.g. `2026-04-14T15:00:00.000Z`) → localized date + time in local time. */
export function formatAppointmentDateTime(isoUtc: string): string {
  const d = new Date(isoUtc);
  if (Number.isNaN(d.getTime())) {
    return '';
  }

  const { dayNamesShort, monthNamesShort } = getCalendarLocaleConfig();
  const datePart = `${dayNamesShort[d.getDay()]}, ${monthNamesShort[d.getMonth()]} ${d.getDate()}`;
  return `${datePart}  ${formatAmPmTime(d)}`;
}

/**
 * Combine a local calendar date (`YYYY-MM-DD`) and optional wall-clock time
 * (`HH:mm`) into an ISO UTC string that represents that local moment.
 * Do NOT append `Z` to the raw HH:mm — that treats the picker value as UTC.
 */
export function localDateTimeToIso(dateYmd: string, timeHm?: string): string {
  const [year, month, day] = dateYmd.split('-').map(Number);
  const [hours, minutes] = (timeHm ?? '00:00').split(':').map(Number);
  return new Date(year, month - 1, day, hours, minutes, 0, 0).toISOString();
}

/** Local `YYYY-MM-DD` from an ISO datetime (uses device timezone). */
export function isoToLocalDateYmd(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso.slice(0, 10);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/** Local `HH:mm` from an ISO datetime (uses device timezone). */
export function isoToLocalTimeHm(iso: string): string | undefined {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return undefined;
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}
