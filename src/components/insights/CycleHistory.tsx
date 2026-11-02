import { Text } from '@/src/components/CustomText';
import { lightColors } from '@/src/theme/colors';
import { getTranslation } from '@/src/translations/getTranslation';
import type { CycleDataRow } from '@/src/types/insightsTypes';
import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { CycleRow } from './CycleRow';

/** Max cycles shown before "See past cycles" (spec section 6c / design). */
const COLLAPSED_CYCLE_LIMIT = 6;

interface CycleHistoryProps {
  cycleRows: CycleDataRow[];
}

export const CycleHistory = ({ cycleRows }: CycleHistoryProps) => {
  const [expanded, setExpanded] = useState(false);

  // Rows are already sorted most-recent first (current cycle first when present).
  if (cycleRows.length === 0) {
    return null;
  }

  const hasMoreCycles = cycleRows.length > COLLAPSED_CYCLE_LIMIT;
  const displayList = expanded
    ? cycleRows
    : cycleRows.slice(0, COLLAPSED_CYCLE_LIMIT);

  // Year subheaders: current year has no header; prior years get one
  const currentYear = new Date().getFullYear();
  const renderedYears = new Set<number>();

  return (
    <View style={styles.section}>
      <Text size={20} weight="700" color={lightColors.black} style={styles.header}>
        {getTranslation('Insights_CurrentCycleHeader')}
      </Text>

      {displayList.map((cycle) => {
        const cycleYear = parseInt(cycle.startDate.slice(0, 4), 10);
        let yearHeader: React.ReactNode = null;

        if (cycleYear < currentYear && !renderedYears.has(cycleYear)) {
          renderedYears.add(cycleYear);
          yearHeader = (
            <Text key={`year-${cycleYear}`} style={styles.yearHeader}>
              {String(cycleYear)}
            </Text>
          );
        }

        return (
          <View key={cycle.startDate}>
            {yearHeader}
            <CycleRow cycle={cycle} />
          </View>
        );
      })}

      {hasMoreCycles ? (
        <Pressable
          onPress={() => setExpanded((v) => !v)}
          style={styles.toggleButton}
          accessibilityRole="button">
          <Text size={16} color={lightColors.primaryDarker} weight="600">
            {expanded
              ? getTranslation('Insights_HidePastCyclesButton')
              : getTranslation('Insights_PastCyclesButton')}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    marginTop: 8,
    marginBottom: 24,
  },
  header: {
    marginHorizontal: 16,
    marginBottom: 12,
  },
  yearHeader: {
    marginHorizontal: 16,
    marginBottom: 6,
    marginTop: 8,
    fontSize: 14,
    fontWeight: '600',
    color: lightColors.gray2,
  },
  toggleButton: {
    alignItems: 'center',
    paddingVertical: 12,
    marginHorizontal: 16,
    marginTop: 4,
    lineHeight: 20,
  },
});
