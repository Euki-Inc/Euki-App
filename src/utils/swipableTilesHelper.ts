import type { SwipableTileData } from '@/src/components/SwipableTiles';
import { getCurrentLocale, getTranslation } from '@/src/translations/getTranslation';
import type { CalendarDay } from '@/src/types/calendarItemTypes';

function parseIsoDate(date: string): Date {
  const [year, month, day] = date.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function formatDateWithWeekday(date: Date): string {
  return new Intl.DateTimeFormat(getCurrentLocale(), {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

function formatMonthDay(date: Date): string {
  return new Intl.DateTimeFormat(getCurrentLocale(), {
    month: 'short',
    day: 'numeric',
  }).format(date);
}

function estimateNextPeriodDate(latest10Days: CalendarDay[]): string | undefined {
  if (latest10Days.length === 0) {
    return undefined;
  }

  const latestDate = latest10Days
    .map((day) => parseIsoDate(day.date).getTime())
    .reduce((max, current) => Math.max(max, current), Number.NEGATIVE_INFINITY);

  const nextPeriod = new Date(latestDate);
  nextPeriod.setDate(nextPeriod.getDate() + 28);

  return formatMonthDay(nextPeriod);
}

export function mapLatest10DaysToSwipableTileData(
  latest10Days: CalendarDay[],
): SwipableTileData[] {
  const nextPeriodDate = estimateNextPeriodDate(latest10Days);

  return latest10Days.map((day, index) => ({
    id: day.date,
    cycleDayLabel: `${getTranslation('Global_CycleDayFormat') + (index + 1) }`,
    date: formatDateWithWeekday(parseIsoDate(day.date)),
    nextPeriodDate,
    isBleeding: day.isBleeding,
    isPredictedBleedingDay: day.isPredictedBleedingDay,
  }));
}
