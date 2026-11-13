import type { CycleDataRow } from '@/src/types/insightsTypes';
import { addIsoDaysLocal, diffIsoDaysLocal } from '@/src/utils/datesHelper';
import {
  getPredictedPeriodRanges,
  MAX_PREDICTED_PERIOD_CYCLES,
} from '@/src/utils/predictedPeriodHelpers';

export type CycleDayPredictionBounds = {
  nextCycleDay: string;
  avgCycleLength: number;
  avgPeriodLength: number;
};

/**
 * Find the cycle that contains `date` (ISO YYYY-MM-DD).
 * Completed: startDate <= date <= endDate.
 * Current: startDate <= date (open-ended).
 */
export function findCycleForDate(
  cycles: CycleDataRow[],
  date: string,
): CycleDataRow | null {
  const cyclesAsc = [...cycles].sort((a, b) => a.startDate.localeCompare(b.startDate));
  for (let i = cyclesAsc.length - 1; i >= 0; i--) {
    const cycle = cyclesAsc[i];
    if (date < cycle.startDate) continue;
    if (cycle.endDate != null && date > cycle.endDate) continue;
    return cycle;
  }
  return null;
}

/**
 * Cycle day number for `date` (day 1 = cycle start), or null if not in any cycle.
 *
 * When `openEndedUntil` is set, the current (open) cycle is treated as ending
 * the day before that date so it does not extend forever into predicted future.
 */
export function getCycleDayNumberForDate(
  cycles: CycleDataRow[],
  date: string,
  openEndedUntil?: string | null,
): number | null {
  const cycle = findCycleForDate(cycles, date);
  if (!cycle) return null;
  if (
    cycle.endDate == null &&
    openEndedUntil != null &&
    date >= openEndedUntil
  ) {
    return null;
  }
  const dayNumber = diffIsoDaysLocal(cycle.startDate, date) + 1;
  return dayNumber >= 1 ? dayNumber : null;
}

/**
 * Cycle day for calendar day view, capped to the calendar prediction horizon:
 * current cycle through the end of the 4th predicted period.
 *
 * Dates after that last predicted period return null (label hidden).
 */
export function getCycleDayNumberForCalendarDate(
  cycles: CycleDataRow[],
  date: string,
  prediction: CycleDayPredictionBounds | null,
): number | null {
  if (prediction == null) {
    return getCycleDayNumberForDate(cycles, date);
  }

  const cycleLen = Math.floor(prediction.avgCycleLength);
  const periodLen = Math.floor(prediction.avgPeriodLength);
  if (cycleLen < 1 || periodLen < 1) {
    return getCycleDayNumberForDate(cycles, date);
  }

  const ranges = getPredictedPeriodRanges({
    nextCycleDay: prediction.nextCycleDay,
    avgCycleLength: cycleLen,
    avgPeriodLength: periodLen,
    maxCycles: MAX_PREDICTED_PERIOD_CYCLES,
  });
  if (ranges.length === 0) {
    return getCycleDayNumberForDate(cycles, date);
  }

  const firstPredictedStart = ranges[0].startDate;
  const lastPredictedPeriodEnd = ranges[ranges.length - 1].endDate;
  // Last day we still show cycle day: end of the 4th predicted cycle
  // (not only the pink period), matching the 4 projected cycle starts.
  const lastPredictedCycleEnd = addIsoDaysLocal(
    ranges[ranges.length - 1].startDate,
    cycleLen - 1,
  );
  const horizonEnd =
    lastPredictedCycleEnd > lastPredictedPeriodEnd
      ? lastPredictedCycleEnd
      : lastPredictedPeriodEnd;

  if (date > horizonEnd) {
    return null;
  }

  if (date >= firstPredictedStart) {
    const daysFromFirst = diffIsoDaysLocal(firstPredictedStart, date);
    const cycleIndex = Math.floor(daysFromFirst / cycleLen);
    if (cycleIndex < 0 || cycleIndex >= MAX_PREDICTED_PERIOD_CYCLES) {
      return null;
    }
    const cycleStart = addIsoDaysLocal(
      firstPredictedStart,
      cycleIndex * cycleLen,
    );
    return diffIsoDaysLocal(cycleStart, date) + 1;
  }

  // Before the first prediction: use logged cycles, but close the open
  // current cycle so it cannot spill into / past predicted dates.
  return getCycleDayNumberForDate(cycles, date, firstPredictedStart);
}
