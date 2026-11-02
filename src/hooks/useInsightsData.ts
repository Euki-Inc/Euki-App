import { useState, useCallback } from 'react';
import { useFocusEffect } from 'expo-router';
import { getInsightsMetrics } from '@/src/storage/insightsMetricsStorage';
import { getAllCycleData } from '@/src/storage/calendarQueries';
import {
  getIsTrackPeriodAllowed,
  getIsPeriodPredictionAllowed,
} from '@/src/storage/cycleSettingsStorage';
import type { InsightsMetrics, CycleDataRow } from '@/src/types/insightsTypes';
import { diffIsoDaysLocal, getTodayIsoDate } from '@/src/utils/datesHelper';

export interface InsightsSettings {
  isTrackPeriodAllowed: boolean;
  isPeriodPredictionAllowed: boolean;
}

export interface InsightsData {
  metrics: InsightsMetrics;
  settings: InsightsSettings;
  cycleRows: CycleDataRow[];
  loading: boolean;
}

const DEFAULT_METRICS: InsightsMetrics = {
  nextCycleDay: null,
  cycleDayNumber: null,
  avgCycleLength: null,
  cycleVariation: null,
  avgPeriodLength: null,
};

/**
 * Provides all data the Insights screen needs.
 * Refreshes every time the screen comes into focus so values are always
 * up-to-date after a TrackModal save.
 */
export function useInsightsData(): InsightsData {
  const [metrics, setMetrics] = useState<InsightsMetrics>(DEFAULT_METRICS);
  const [settings, setSettings] = useState<InsightsSettings>({
    isTrackPeriodAllowed: true,
    isPeriodPredictionAllowed: true,
  });
  const [cycleRows, setCycleRows] = useState<CycleDataRow[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [fetchedMetrics, fetchedCycleRows, trackPeriodAllowed, periodPredictionAllowed] =
        await Promise.all([
          getInsightsMetrics(),
          getAllCycleData(),
          getIsTrackPeriodAllowed(),
          getIsPeriodPredictionAllowed(),
        ]);

      // Recompute today's cycle day from current cycle so the banner stays
      // fresh (and matches Home) even if the last TrackModal save was yesterday.
      const currentCycle = fetchedCycleRows.find((c) => c.isCompleted === 0);
      let cycleDayNumber = fetchedMetrics.cycleDayNumber;
      if (currentCycle) {
        const today = getTodayIsoDate();
        cycleDayNumber = Math.max(1, diffIsoDaysLocal(currentCycle.startDate, today) + 1);
      }

      setMetrics({ ...fetchedMetrics, cycleDayNumber });
      setCycleRows(fetchedCycleRows);
      setSettings({
        isTrackPeriodAllowed: trackPeriodAllowed,
        isPeriodPredictionAllowed: periodPredictionAllowed,
      });
    } catch (err) {
      console.error('[useInsightsData] Failed to load insights data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  return { metrics, settings, cycleRows, loading };
}
