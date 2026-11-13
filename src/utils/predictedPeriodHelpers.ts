import { addIsoDaysLocal } from '@/src/utils/datesHelper';

/** How many upcoming predicted periods to show on the calendar. */
export const MAX_PREDICTED_PERIOD_CYCLES = 4;

export type PredictedPeriodRange = {
  /** Inclusive first predicted bleeding day (`YYYY-MM-DD`). */
  startDate: string;
  /** Inclusive last predicted bleeding day (`YYYY-MM-DD`). */
  endDate: string;
};

export type PredictedPeriodInput = {
  /**
   * Predicted start of the next period (= last period start + floor(avgCycleLength)).
   * Same value as Insights `nextCycleDay`.
   */
  nextCycleDay: string;
  avgCycleLength: number;
  avgPeriodLength: number;
  /** Cap on how many upcoming periods to project (default: 4). */
  maxCycles?: number;
};

/**
 * Builds forward-looking predicted period ranges for the calendar.
 *
 * - Start of first range: `nextCycleDay`
 * - Length: `floor(avgPeriodLength)` inclusive days
 *   (end = start + periodLength - 1)
 * - Further ranges every `floor(avgCycleLength)` days, up to `maxCycles` (default 4)
 */
export function getPredictedPeriodRanges(
  input: PredictedPeriodInput,
): PredictedPeriodRange[] {
  const cycleLen = Math.floor(input.avgCycleLength);
  const periodLen = Math.floor(input.avgPeriodLength);
  const maxCycles = input.maxCycles ?? MAX_PREDICTED_PERIOD_CYCLES;
  if (cycleLen < 1 || periodLen < 1 || maxCycles < 1) {
    return [];
  }

  const ranges: PredictedPeriodRange[] = [];
  let startDate = input.nextCycleDay;

  for (let i = 0; i < maxCycles; i++) {
    const endDate = addIsoDaysLocal(startDate, periodLen - 1);
    ranges.push({ startDate, endDate });
    startDate = addIsoDaysLocal(startDate, cycleLen);
  }

  return ranges;
}

/** Inclusive list of ISO dates from start through end. */
export function eachIsoDateInclusive(startDate: string, endDate: string): string[] {
  if (endDate < startDate) {
    return [];
  }
  const dates: string[] = [];
  let cursor = startDate;
  let guard = 0;
  while (cursor <= endDate && guard < 366) {
    dates.push(cursor);
    cursor = addIsoDaysLocal(cursor, 1);
    guard += 1;
  }
  return dates;
}
