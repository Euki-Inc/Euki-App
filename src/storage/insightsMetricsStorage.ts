import AsyncStorage from '@react-native-async-storage/async-storage';
import type { InsightsMetrics } from '@/src/types/insightsTypes';

/**
 * AsyncStorage keys for the five Insights computed metrics.
 * Keys are the metric names directly (no prefix).
 */
const INSIGHTS_METRIC_KEYS: (keyof InsightsMetrics)[] = [
  'nextCycleDay',
  'cycleDayNumber',
  'avgCycleLength',
  'cycleVariation',
  'avgPeriodLength',
];

/**
 * Load all five Insights metrics from AsyncStorage.
 * Any missing or invalid key is returned as null.
 */
export const getInsightsMetrics = async (): Promise<InsightsMetrics> => {
  const pairs = await AsyncStorage.multiGet(INSIGHTS_METRIC_KEYS);
  const result: InsightsMetrics = {
    nextCycleDay: null,
    cycleDayNumber: null,
    avgCycleLength: null,
    cycleVariation: null,
    avgPeriodLength: null,
  };

  for (const [key, raw] of pairs) {
    if (raw === null) continue;
    try {
      const parsed = JSON.parse(raw);
      (result as unknown as Record<string, unknown>)[key] = parsed;
    } catch {
      // Leave as null if unparseable.
    }
  }

  return result;
};

/**
 * Write all five Insights metrics to AsyncStorage in a single multiSet call.
 * Pass null for any metric that has no value yet.
 */
export const setInsightsMetrics = async (metrics: InsightsMetrics): Promise<void> => {
  const pairs: [string, string][] = INSIGHTS_METRIC_KEYS.map((key) => [
    key,
    JSON.stringify(metrics[key] ?? null),
  ]);
  await AsyncStorage.multiSet(pairs);
};

/**
 * Reset all five Insights metrics to null.
 * Called on first launch or when all calendar data is cleared.
 */
export const clearInsightsMetrics = async (): Promise<void> => {
  await setInsightsMetrics({
    nextCycleDay: null,
    cycleDayNumber: null,
    avgCycleLength: null,
    cycleVariation: null,
    avgPeriodLength: null,
  });
};
