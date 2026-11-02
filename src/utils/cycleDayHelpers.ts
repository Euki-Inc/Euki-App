import type { CycleDataRow } from '@/src/types/insightsTypes';
import { diffIsoDaysLocal } from '@/src/utils/datesHelper';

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
 */
export function getCycleDayNumberForDate(
  cycles: CycleDataRow[],
  date: string,
): number | null {
  const cycle = findCycleForDate(cycles, date);
  if (!cycle) return null;
  const dayNumber = diffIsoDaysLocal(cycle.startDate, date) + 1;
  return dayNumber >= 1 ? dayNumber : null;
}
