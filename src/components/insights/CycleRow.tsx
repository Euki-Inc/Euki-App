import { Text } from '@/src/components/CustomText';
import { lightColors } from '@/src/theme/colors';
import { getTranslation } from '@/src/translations/getTranslation';
import type { CycleDataRow } from '@/src/types/insightsTypes';
import { getTodayIsoDate } from '@/src/utils/datesHelper';
import { formatShortDate } from '@/src/utils/insightsFormatters';
import dayjs from 'dayjs';
import { StyleSheet, View } from 'react-native';

/** Full-width bar represents this many cycle days. Per spec section 6d. */
const BAR_SCALE_DAYS = 32;

interface CycleRowProps {
  cycle: CycleDataRow;
}

export const CycleRow = ({ cycle }: CycleRowProps) => {
  const today = getTodayIsoDate();
  const isCurrentCycle = cycle.isCompleted === 0;

  // Date range label — completed cycles include cycle length (e.g. "30 days, Sep 1-Sep 30")
  const startLabel = formatShortDate(cycle.startDate);
  const endLabel = isCurrentCycle
    ? getTranslation('Insights_LowercaseToday')
    : cycle.endDate
    ? formatShortDate(cycle.endDate)
    : getTranslation('Insights_LowercaseToday');
  const dateRangeLabel = isCurrentCycle
    ? `${startLabel}–${endLabel}`
    : `${cycle.cycleLength ?? 0} ${getTranslation('Insights_LowercaseDays')}, ${startLabel}-${endLabel}`;

  // Days elapsed: days so far for current; cycleLength for completed
  const daysElapsed = isCurrentCycle
    ? Math.max(1, dayjs(today).diff(dayjs(cycle.startDate), 'day') + 1)
    : (cycle.cycleLength ?? 0);

  // Bar fill: proportion of 32-day scale (0–1)
  const barFillPct = Math.min(daysElapsed, BAR_SCALE_DAYS) / BAR_SCALE_DAYS;

  // Red (period) share within the filled portion (0–1)
  const periodPct = daysElapsed > 0 ? Math.min(cycle.periodLength / daysElapsed, 1) : 0;

  return (
    <View style={styles.container}>
      <Text size={14} color={lightColors.black} style={styles.dateRange}>
        {dateRangeLabel}
      </Text>

      {/* Bar: purple full-width base; red overlays on top with a rounded trailing end. */}
      <View style={styles.barTrack}>
        <View style={[styles.barWrap, { width: `${barFillPct * 100}%` }]}>
          <View style={styles.barFill}>
            <View style={styles.purpleSegment} />
            {periodPct > 0 ? (
              <View style={[styles.redSegment, { width: `${periodPct * 100}%` }]} />
            ) : null}
          </View>
          {/* Outside overflow:hidden so the dot isn't clipped */}
          {isCurrentCycle ? <View style={styles.todayDot} /> : null}
        </View>
      </View>

      <Text size={12} color={lightColors.gray2} style={styles.periodLabel}>
        {`${getTranslation('period')}: ${cycle.periodLength} ${getTranslation('Insights_LowercaseDays')}`}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: lightColors.gray,
    borderRadius: 8,
    padding: 12,
    backgroundColor: lightColors.white,
    marginHorizontal: 16,
    marginBottom: 8,
  },
  dateRange: {
    marginBottom: 8,
  },
  barTrack: {
    height: 12,
    marginBottom: 6,
    // Full-width layout reference for the 32-day scale; no gray fill.
  },
  barWrap: {
    height: '100%',
    position: 'relative',
  },
  barFill: {
    width: '100%',
    height: '100%',
    // Clip outer ends of the stacked bars into a pill; red's trailing radius stays visible.
    overflow: 'hidden',
    borderRadius: 6,
    position: 'relative',
  },
  purpleSegment: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: lightColors.primaryLighter,
  },
  redSegment: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: lightColors.bleedingColor,
    // Rounded only on the trailing end; overlaps purple underneath.
    borderTopRightRadius: 6,
    borderBottomRightRadius: 6,
    zIndex: 1,
  },
  todayDot: {
    position: 'absolute',
    right: -5,
    top: '50%',
    marginTop: -5,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: lightColors.primaryDarker,
    zIndex: 2,
  },
  periodLabel: {
    marginTop: 2,
  },
});
