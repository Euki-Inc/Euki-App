import { lightColors } from '@/src/theme/colors';
import { spacing } from '@/src/theme/spacing';
import { StyleSheet, View } from 'react-native';

export interface OnboardingProgressBarProps {
  /** 1-based active segment (1–4). */
  step: number;
  totalSteps?: number;
}

export const OnboardingProgressBar = ({
  step,
  totalSteps = 4,
}: OnboardingProgressBarProps) => {
  const clamped = Math.min(Math.max(step, 1), totalSteps);

  return (
    <View
      style={styles.row}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={`Step ${clamped} of ${totalSteps}`}
      accessibilityValue={{ min: 1, max: totalSteps, now: clamped }}
    >
      {Array.from({ length: totalSteps }, (_, index) => {
        const active = index + 1 === clamped;
        return (
          <View
            key={index}
            style={[styles.segment, active ? styles.segmentActive : styles.segmentInactive]}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
    width: '100%',
    paddingHorizontal: spacing['3xl'],
  },
  segment: {
    flex: 1,
    height: 4,
    borderRadius: 100,
  },
  segmentActive: {
    backgroundColor: lightColors.secondary,
  },
  segmentInactive: {
    backgroundColor: lightColors.gray,
  },
});
