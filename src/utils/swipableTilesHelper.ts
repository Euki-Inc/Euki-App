import type { SwipableTileData } from '@/src/components/SwipableTiles';
import { getTranslation } from '@/src/translations/getTranslation';
import type { CalendarDay } from '@/src/types/calendarItemTypes';
import type { CycleDataRow } from '@/src/types/insightsTypes';
import { findCycleForDate, getCycleDayNumberForDate } from '@/src/utils/cycleDayHelpers';
import { formatDayViewDate, getTodayIsoDate } from '@/src/utils/datesHelper';
import { formatShortDate } from '@/src/utils/insightsFormatters';

/** Cycle + prediction context used to populate Home swipable tiles. */
export type CycleInsightsForTiles = {
  /** All CycleData rows (any order). */
  cycles: CycleDataRow[];
  /**
   * Predicted next cycle start (ISO) from AsyncStorage — same value Insights banner uses.
   */
  nextCycleDay: string | null;
  /**
   * Today's cycle day number from Insights metrics (same source as NextCycleBanner).
   * Used for the today tile so Home and Insights always match.
   */
  cycleDayNumber: number | null;
  isTrackPeriodAllowed: boolean;
  isPeriodPredictionAllowed: boolean;
};

/**
 * Next period start for a tile in `cycle`:
 * - Current cycle → predicted `nextCycleDay` (same as Insights banner)
 * - Completed cycle → start of the following cycle
 */
function nextPeriodIsoForCycle(
  cycle: CycleDataRow,
  cyclesAsc: CycleDataRow[],
  predictedNextCycleDay: string | null,
): string | null {
  if (cycle.isCompleted === 0) {
    return predictedNextCycleDay;
  }
  const next = cyclesAsc.find((c) => c.startDate > cycle.startDate);
  return next?.startDate ?? null;
}

/**
 * Maps calendar days to Home swipable tile data.
 * Today's cycle day + next date come from the same Insights metrics as NextCycleBanner.
 * Other tiles derive cycle day from their cycle's startDate so values update on swipe.
 */
export function mapLatest10DaysToSwipableTileData(
  latest10Days: CalendarDay[],
  insights?: CycleInsightsForTiles,
): SwipableTileData[] {
  const cyclesAsc = [...(insights?.cycles ?? [])].sort((a, b) =>
    a.startDate.localeCompare(b.startDate),
  );
  const showCycleInfo = insights?.isTrackPeriodAllowed === true;
  const showPrediction =
    showCycleInfo && insights?.isPeriodPredictionAllowed === true;
  const todayIso = getTodayIsoDate();

  return latest10Days.map((day) => {
    let cycleDayLabel = '';
    let nextPeriodDate: string | undefined;

    if (showCycleInfo) {
      const cycle = findCycleForDate(cyclesAsc, day.date);
      if (cycle) {
        // Today: use stored Insights metrics so Home matches NextCycleBanner.
        // Other days: derive from that cycle's start (day 1 = period start).
        const dayNumber =
          day.date === todayIso && insights?.cycleDayNumber != null
            ? insights.cycleDayNumber
            : getCycleDayNumberForDate(cyclesAsc, day.date);

        if (dayNumber != null && dayNumber >= 1) {
          cycleDayLabel = `${getTranslation('Global_CycleDayFormat')} ${dayNumber}`;
        }

        if (showPrediction) {
          const nextIso = nextPeriodIsoForCycle(
            cycle,
            cyclesAsc,
            insights?.nextCycleDay ?? null,
          );
          if (nextIso) {
            nextPeriodDate = formatShortDate(nextIso);
          }
        }
      }
    }

    return {
      id: day.date,
      cycleDayLabel,
      date: formatDayViewDate(day.date),
      nextPeriodDate,
      isBleeding: day.isBleeding,
      isPredictedBleedingDay: day.isPredictedBleedingDay,
    };
  });
}
