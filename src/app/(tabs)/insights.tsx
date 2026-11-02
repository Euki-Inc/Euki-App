import { CalendarRangeIcon } from '@/src/assets/images/svg/CalendarRangeIcon';
import { PeriodDropIcon } from '@/src/assets/images/svg/PeriodDropIcon';
import { PlusMinusIcon } from '@/src/assets/images/svg/PlusMinusIcon';
import { Text } from '@/src/components/CustomText';
import { CycleHistory } from '@/src/components/insights/CycleHistory';
import { InsightsStatCard } from '@/src/components/insights/InsightsStatCard';
import { NextCycleBanner } from '@/src/components/insights/NextCycleBanner';
import { TrackPeriodOffBanner } from '@/src/components/insights/TrackPeriodOffBanner';
import { useInsightsData } from '@/src/hooks/useInsightsData';
import { lightColors } from '@/src/theme/colors';
import { getTranslation } from '@/src/translations/getTranslation';
import { useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type InsightsTooltipId = 'avgCycleLength' | 'cycleVariation' | 'avgPeriodLength';

// ── Screen ────────────────────────────────────────────────────────────────────

export default function InsightsScreen() {
  const { metrics, settings, cycleRows, loading } = useInsightsData();
  const [openTooltip, setOpenTooltip] = useState<InsightsTooltipId | null>(null);

  const toggleTooltip = (id: InsightsTooltipId) => {
    setOpenTooltip((prev) => (prev === id ? null : id));
  };

  const { isTrackPeriodAllowed, isPeriodPredictionAllowed } = settings;

  // Settings combination A: both ON
  const isComboA = isTrackPeriodAllowed && isPeriodPredictionAllowed;
  // Settings combination B: track period ON, prediction OFF
  // Settings combination C: track period OFF

  // Banner visibility: combo A + at least 1 completed cycle
  const completedCycleCount = cycleRows.filter((c) => c.isCompleted === 1).length;
  const showNextCycleBanner =
    isComboA && completedCycleCount >= 1 && metrics.nextCycleDay !== null;

  // Stat values: show "-" (null) in combination C
  const statAvgCycleLength = isTrackPeriodAllowed ? metrics.avgCycleLength : null;
  const statCycleVariation = isTrackPeriodAllowed ? metrics.cycleVariation : null;
  const statAvgPeriodLength = isTrackPeriodAllowed ? metrics.avgPeriodLength : null;

  // Cycle history: hidden in combination C
  const showCycleHistory = isTrackPeriodAllowed;

  if (loading) {
    return (
      <SafeAreaView style={styles.screen}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={lightColors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>

        {/* Page title */}
        <Text size={24} weight="700" color={lightColors.black} style={styles.title}>
          {getTranslation('Insights_PageHeader')}
        </Text>

        {/* Banners */}
        {!isTrackPeriodAllowed ? (
          <TrackPeriodOffBanner />
        ) : showNextCycleBanner ? (
          <NextCycleBanner
            nextCycleDay={metrics.nextCycleDay!}
            cycleDayNumber={metrics.cycleDayNumber}
          />
        ) : null}

        {/* Stat cards — only one tooltip open at a time */}
        <InsightsStatCard
          label={getTranslation('Insights_AvgCycleLengthLabel')}
          tooltipKey="Insights-Tooltips_AvgCycleLength"
          value={statAvgCycleLength}
          icon={<CalendarRangeIcon size={16} />}
          tooltipVisible={openTooltip === 'avgCycleLength'}
          onTooltipPress={() => toggleTooltip('avgCycleLength')}
        />
        <InsightsStatCard
          label={getTranslation('Insights_CycleVariationLabel')}
          tooltipKey="Insights-Tooltips_CycleVariation"
          value={statCycleVariation}
          icon={<PlusMinusIcon size={20} />}
          tooltipVisible={openTooltip === 'cycleVariation'}
          onTooltipPress={() => toggleTooltip('cycleVariation')}
        />
        <InsightsStatCard
          label={getTranslation('Insights_AvgPeriodLengthLabel')}
          tooltipKey="Insights-Tooltips_AvgPeriodLength"
          value={statAvgPeriodLength}
          icon={<PeriodDropIcon size={16} />}
          tooltipVisible={openTooltip === 'avgPeriodLength'}
          onTooltipPress={() => toggleTooltip('avgPeriodLength')}
        />

        {/* Cycle history */}
        {showCycleHistory ? <CycleHistory cycleRows={cycleRows} /> : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: lightColors.white,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 12,
    paddingBottom: 40,
  },
  title: {
    textAlign: 'center',
    marginBottom: 16,
  },
});
