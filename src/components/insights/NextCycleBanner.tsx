import { BloodIcon } from '@/src/assets/images/svg/BloodIcon';
import { Text } from '@/src/components/CustomText';
import { lightColors } from '@/src/theme/colors';
import { getTranslation } from '@/src/translations/getTranslation';
import { formatDayViewDate, getTodayIsoDate } from '@/src/utils/datesHelper';
import { StyleSheet, View } from 'react-native';

export interface NextCycleBannerProps {
  /** Predicted next cycle start date as ISO date string. */
  nextCycleDay: string;
  /** Current cycle day number (1 = period start). */
  cycleDayNumber: number | null;
}

export const NextCycleBanner = ({ nextCycleDay, cycleDayNumber }: NextCycleBannerProps) => {
  const today = getTodayIsoDate();
  const isLate = nextCycleDay < today;
  const formattedDate = formatDayViewDate(nextCycleDay);

  return (
    <View style={styles.container}>
      <BloodIcon size={20} color={lightColors.bleedingColor} />
      <View style={styles.textContainer}>
        <Text size={16}>
          {getTranslation('Insights_NextCycleText') + formattedDate}
        </Text>
        {isLate ? (
          <Text size={13} color={lightColors.bleedingColor} style={styles.subtext}>
            {getTranslation('Insights_LateText')}
          </Text>
        ) : (
          <Text size={13} color={lightColors.gray2} style={styles.subtext}>
            {cycleDayNumber != null
              ? getTranslation('Insights_NextCycleSubtext', { day: cycleDayNumber })
              : null}
          </Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    borderWidth: 1,
    borderColor: lightColors.bleedingColor,
    borderRadius: 8,
    padding: 16,
    backgroundColor: lightColors.lightRed,
    marginHorizontal: 16,
    marginBottom: 12,
  },
  textContainer: {
    flex: 1,
    gap: 4,
  },
  subtext: {
    marginTop: 2,
  },
});
