/** A single cycle row stored in the CycleData SQLite table. */
export interface CycleDataRow {
  /** ISO date string — first day of the period that starts this cycle. */
  startDate: string;
  /** ISO date string — day before the next period starts. null for current (in-progress) cycle. */
  endDate: string | null;
  /** Days from period start to cycle endDate (legacy daysDiff). null for current cycle. */
  cycleLength: number | null;
  /** Length of the period that started this cycle (first to last bleeding day inclusive). */
  periodLength: number;
  /** 1 when the next period has started; 0 for the current cycle. */
  isCompleted: 0 | 1;
}

/** The five computed Insights metrics stored in AsyncStorage. */
export interface InsightsMetrics {
  /**
   * Predicted start date of the next cycle as an ISO date string.
   * null when fewer than 1 completed cycle exists or prediction is off.
   */
  nextCycleDay: string | null;
  /**
   * Current cycle day number (day 1 = current period start).
   * null when there is no in-progress cycle.
   */
  cycleDayNumber: number | null;
  /**
   * Average cycle length in days (mean of last ≤6 completed cycles).
   * null when 0 completed cycles.
   */
  avgCycleLength: number | null;
  /**
   * Cycle variation in days (max − min of last ≤6 completed cycle lengths).
   * 0 with exactly 1 completed cycle. null when 0 completed cycles.
   */
  cycleVariation: number | null;
  /**
   * Average period length in days (mean of the periods that started the last ≤6 completed cycles).
   * null when 0 completed cycles.
   */
  avgPeriodLength: number | null;
}
