import { InfoFillIcon } from '@/src/assets/images/svg/InfoFillIcon';
import { InfoNoFillIcon } from '@/src/assets/images/svg/InfoNoFillIcon';
import { Text } from '@/src/components/CustomText';
import { CategoryTooltip } from '@/src/components/track/CategoryTooltip';
import { lightColors } from '@/src/theme/colors';
import { getTranslation } from '@/src/translations/getTranslation';
import { formatStatValue } from '@/src/utils/insightsFormatters';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View, type ViewStyle } from 'react-native';

export interface InsightsStatCardProps {
  /** Label displayed at the top-left, e.g. "Average cycle length". */
  label: string;
  /** Lokalise key for the tooltip text. */
  tooltipKey: string;
  /**
   * Numeric value to display. null → shows bold "-".
   * Value is formatted per spec section 3.6 (1 decimal, strip trailing ".0").
   */
  value: number | null;
  /** Icon element shown at the top-right corner. */
  icon: ReactNode;
  /** Controlled tooltip visibility (parent keeps only one open). */
  tooltipVisible: boolean;
  /** Called when the info icon is pressed. */
  onTooltipPress: () => void;
  style?: ViewStyle;
}

export const InsightsStatCard = ({
  label,
  tooltipKey,
  value,
  icon,
  tooltipVisible,
  onTooltipPress,
  style,
}: InsightsStatCardProps) => {
  const displayValue = value !== null ? `${formatStatValue(value)} ${getTranslation('Insights_LowercaseDays')}` : null;

  return (
    <View style={[styles.card, style]}>
      <View style={styles.topRow}>
        <View style={styles.labelRow}>
          <Text size={16} weight="400" lineHeight={24} color={lightColors.gray2}>
            {label}
          </Text>
          <Pressable
            onPress={onTooltipPress}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={`${label} info`}
            accessibilityState={{ expanded: tooltipVisible }}>
            {tooltipVisible ? (
              <InfoFillIcon size={18} />
            ) : (
              <InfoNoFillIcon size={18} />
            )}
          </Pressable>
        </View>
        <View style={styles.iconSlot}>{icon}</View>
      </View>

      {tooltipVisible ? (
        <View style={styles.tooltipWrapper}>
          <CategoryTooltip tooltipKey={tooltipKey} />
        </View>
      ) : null}

      <Text size={24} weight="700" lineHeight={30} color={lightColors.black} style={styles.valueText}>
        {displayValue ?? '-'}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: lightColors.gray,
    borderRadius: 8,
    padding: 16,
    backgroundColor: lightColors.white,
    marginHorizontal: 16,
    marginBottom: 10,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flex: 1,
  },
  iconSlot: {
    marginLeft: 8,
  },
  tooltipWrapper: {
    marginBottom: 8,
  },
  valueText: {
    marginTop: 2,
  },
});
