import type { CalendarDay } from '@/src/types/calendarItemTypes';
import { YYYYMMDD } from '@/src/utils/datesHelper';
import dayjs from 'dayjs';

/** Creates a CalendarDay with only the date field populated (all sections absent). */
export const emptyCalendarDay = (date: string): CalendarDay => ({
  date,
  isBleeding: false,
  isPredictedBleedingDay: false,
  note: null,
});

/**
 * True when the day has any logged bleeding activity — flow size, blood clots,
 * or products used. Used for calendar dots and for setting `isBleeding` on save.
 * (Flow size alone used to gate `isBleeding`, which hid dots when users only
 * logged clots/products.)
 */
export const hasBleedingActivity = (day: Pick<CalendarDay, 'isBleeding' | 'bleeding'>): boolean => {
  if (day.isBleeding) return true;
  const b = day.bleeding;
  if (!b) return false;
  if (b.size != null && b.size !== 'none') return true;
  if (b.bloodClots && ((b.bloodClots.small ?? 0) > 0 || (b.bloodClots.large ?? 0) > 0)) {
    return true;
  }
  if (b.productsUsed && Object.values(b.productsUsed).some((n) => (n ?? 0) > 0)) {
    return true;
  }
  return false;
};

/**
 * Given a sparse list of CalendarDay rows (sorted oldest-first) and a
 * contiguous date range [startDate, endDate], returns a new array that
 * includes a stub entry for every date that has no row in the database.
 *
 * The result is always sorted oldest-first and covers every calendar day
 * in the range, so UI components can display the full sequence without
 * checking for holes.
 */
export const fillDateGaps = (
  days: CalendarDay[],
  startDate: string,
  endDate: string,
): CalendarDay[] => {
  const byDate = new Map<string, CalendarDay>(days.map((d) => [d.date, d]));
  const result: CalendarDay[] = [];

  let cursor = dayjs(startDate);
  const end = dayjs(endDate);

  while (!cursor.isAfter(end)) {
    const iso = cursor.format(YYYYMMDD);
    result.push(byDate.get(iso) ?? emptyCalendarDay(iso));
    cursor = cursor.add(1, 'day');
  }

  return result;
};

/** True when the day has no tracking sections and no note text (date-only / "not yet tracked"). */
export function isCalendarDayUntracked(day: CalendarDay | undefined | null): boolean {
  if (day == null) {
    return true;
  }
  const hasNote = day.note != null && day.note.trim() !== '';
  const hasAnySection =
    day.bleeding != null ||
    day.emotions != null ||
    day.body != null ||
    (day.appointments != null && day.appointments.length > 0) ||
    day.sexualActivity != null ||
    day.contraception != null ||
    day.tests != null;
  return !hasAnySection && !hasNote;
}
