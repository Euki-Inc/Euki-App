import { getCalendarLocaleConfig } from '@/src/components/calendar/calendarTranslations';

/**
 * Format an ISO date string as "Weekday Mon D", e.g. "Monday Feb 2".
 * Used for the next-cycle banner line 1 and cycle history date ranges.
 */
export function formatInsightsDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const { dayNames, monthNamesShort } = getCalendarLocaleConfig();
  return `${dayNames[date.getDay()]} ${monthNamesShort[date.getMonth()]} ${day}`;
}

/**
 * Format an ISO date string as "Mon D" (no weekday), e.g. "Feb 2".
 * Used for cycle history date range labels (start / end).
 */
export function formatShortDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const { monthNamesShort } = getCalendarLocaleConfig();
  return `${monthNamesShort[date.getMonth()]} ${day}`;
}

/**
 * Round a number to one decimal place, then strip a trailing ".0".
 * Per spec section 3.6: 24.0 → "24", 4.67 → "4.7", 28.6 → "28.6".
 */
export function formatStatValue(value: number): string {
  const rounded = Math.round(value * 10) / 10;
  const str = rounded.toFixed(1);
  return str.endsWith('.0') ? str.slice(0, -2) : str;
}
