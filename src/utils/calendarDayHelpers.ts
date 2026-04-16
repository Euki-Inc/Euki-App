import type { CalendarDay } from '@/src/types/calendarItemTypes';

/** True when the day has no tracking sections and no note text (date-only / “not yet tracked”). */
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
