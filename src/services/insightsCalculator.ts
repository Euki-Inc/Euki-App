import { clearAndInsertCycleData, getAllCalendarDays } from '@/src/storage/calendarQueries';
import { setInsightsMetrics } from '@/src/storage/insightsMetricsStorage';
import type { CycleDataRow } from '@/src/types/insightsTypes';
import {
  addIsoDaysLocal,
  diffIsoDaysLocal,
  getTodayIsoDate,
} from '@/src/utils/datesHelper';

// ── Constants ─────────────────────────────────────────────────────────────────

/**
 * Maximum number of days without period bleeding that still counts as the
 * same period (spec section 3.2). Pending medical review — reference this
 * constant everywhere rather than hard-coding 14.
 */
export const PERIOD_GAP_THRESHOLD_DAYS = 14;

/**
 * Number of most recent completed cycles used for statistics (spec section 3.5).
 */
export const MAX_COMPLETED_CYCLES_FOR_STATS = 6;

// ── Internal types ────────────────────────────────────────────────────────────

interface Period {
  startDate: string; // ISO date
  endDate: string;   // ISO date (last day of bleeding, inclusive)
  length: number;    // (endDate - startDate) + 1
}

// ── Date helpers (local ISO math) ────────────────────────────────────────────

const diffDays = (a: string, b: string): number => diffIsoDaysLocal(a, b);

const addDays = (date: string, days: number): string => addIsoDaysLocal(date, days);

const subtractDays = (date: string, days: number): string => addIsoDaysLocal(date, -days);

// ── Step 1: Collect period-bleeding dates ────────────────────────────────────

async function getPeriodBleedingDates(): Promise<string[]> {
  const allDays = await getAllCalendarDays();
  return allDays
    .filter((day) => day.bleeding?.isPeriodBleeding === true)
    .map((day) => day.date)
    .sort(); // already ASC from DB, but ensure
}

// ── Step 2: Group bleeding dates into periods ─────────────────────────────────

function groupIntoPeriods(sortedDates: string[]): Period[] {
  if (sortedDates.length === 0) return [];

  const periods: Period[] = [];
  let periodStart = sortedDates[0];
  let periodEnd = sortedDates[0];

  for (let i = 1; i < sortedDates.length; i++) {
    const prev = sortedDates[i - 1];
    const curr = sortedDates[i];
    const gap = diffDays(prev, curr) - 1; // gap days between consecutive bleeding days

    if (gap <= PERIOD_GAP_THRESHOLD_DAYS) {
      // Same period — extend the end date.
      periodEnd = curr;
    } else {
      // New period — save the current one and start fresh.
      periods.push({
        startDate: periodStart,
        endDate: periodEnd,
        length: diffDays(periodStart, periodEnd) + 1,
      });
      periodStart = curr;
      periodEnd = curr;
    }
  }

  // Push the final period.
  periods.push({
    startDate: periodStart,
    endDate: periodEnd,
    length: diffDays(periodStart, periodEnd) + 1,
  });

  return periods;
}

// ── Step 3: Derive cycles from periods ───────────────────────────────────────

function deriveCycles(periods: Period[]): CycleDataRow[] {
  if (periods.length === 0) return [];

  const cycles: CycleDataRow[] = [];

  for (let i = 0; i < periods.length; i++) {
    const current = periods[i];
    const next = periods[i + 1];

    if (next) {
      // Completed cycle: ends the day before the next period starts.
      // Length matches legacy iOS: daysDiff(start, endDate) — not start→nextStart
      // (which is 1 day longer). Avg cycle / next-period prediction use this value.
      const endDate = subtractDays(next.startDate, 1);
      const cycleLength = diffDays(current.startDate, endDate);
      cycles.push({
        startDate: current.startDate,
        endDate,
        cycleLength,
        periodLength: current.length,
        isCompleted: 1,
      });
    } else {
      // Current (in-progress) cycle — no endDate or cycleLength yet.
      cycles.push({
        startDate: current.startDate,
        endDate: null,
        cycleLength: null,
        periodLength: current.length,
        isCompleted: 0,
      });
    }
  }

  return cycles;
}

// ── Step 5: Compute statistics ────────────────────────────────────────────────

function computeStats(completedCycles: CycleDataRow[]) {
  const subset = completedCycles.slice(0, MAX_COMPLETED_CYCLES_FOR_STATS);
  const count = subset.length;

  if (count === 0) {
    return { avgCycleLength: null, cycleVariation: null, avgPeriodLength: null };
  }

  const cycleLengths = subset.map((c) => c.cycleLength as number);
  const periodLengths = subset.map((c) => c.periodLength);

  const avgCycleLength = cycleLengths.reduce((a, b) => a + b, 0) / count;
  const avgPeriodLength = periodLengths.reduce((a, b) => a + b, 0) / count;
  const cycleVariation = count === 1
    ? 0
    : Math.max(...cycleLengths) - Math.min(...cycleLengths);

  return { avgCycleLength, cycleVariation, avgPeriodLength };
}

// ── Main entry point ──────────────────────────────────────────────────────────

/**
 * Full recalculation pipeline:
 * 1. Collect period-bleeding dates from CalendarDay.
 * 2. Group into periods (PERIOD_GAP_THRESHOLD_DAYS rule).
 * 3. Derive completed + current cycles.
 * 4. Write to CycleData SQLite table (clear + insert).
 * 5. Compute stats and write to AsyncStorage.
 *
 * Call this fire-and-forget after every TrackModal save.
 */
export async function recalculateInsights(): Promise<void> {
  // Step 1 — collect period-bleeding dates
  const bleedingDates = await getPeriodBleedingDates();

  // Step 2 — group into periods
  const periods = groupIntoPeriods(bleedingDates);

  // Step 3 — derive cycle rows
  const cycles = deriveCycles(periods);

  // Step 4 — rebuild CycleData table
  await clearAndInsertCycleData(cycles);

  // Step 5 — compute stats from last 6 completed cycles (most recent first)
  const completedCycles = cycles
    .filter((c) => c.isCompleted === 1)
    .sort((a, b) => b.startDate.localeCompare(a.startDate));

  const { avgCycleLength, cycleVariation, avgPeriodLength } = computeStats(completedCycles);

  // nextCycleDay: most recent period start + floor(avgCycleLength)
  let nextCycleDay: string | null = null;
  if (avgCycleLength !== null && completedCycles.length > 0) {
    // Use the most recent period start date (from the most recent completed cycle)
    // OR the current cycle start if it exists (it's the most recent period start).
    const currentCycle = cycles.find((c) => c.isCompleted === 0);
    const mostRecentPeriodStart = currentCycle?.startDate ?? completedCycles[0]?.startDate ?? null;
    if (mostRecentPeriodStart) {
      nextCycleDay = addDays(mostRecentPeriodStart, Math.floor(avgCycleLength));
    }
  }

  // cycleDayNumber: days since current cycle start + 1 (day 1 = start date)
  let cycleDayNumber: number | null = null;
  const currentCycle = cycles.find((c) => c.isCompleted === 0);
  if (currentCycle) {
    const today = getTodayIsoDate();
    cycleDayNumber = diffDays(currentCycle.startDate, today) + 1;
    if (cycleDayNumber < 1) cycleDayNumber = 1;
  }

  const metrics = {
    nextCycleDay,
    cycleDayNumber,
    avgCycleLength,
    cycleVariation,
    avgPeriodLength,
  };
  console.log('[insightsCalculator] Recalculated metrics:', metrics);
  await setInsightsMetrics(metrics);
}
