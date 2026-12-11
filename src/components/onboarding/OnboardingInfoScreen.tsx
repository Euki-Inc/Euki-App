import { Text } from '@/src/components/CustomText';
import { Button } from '@/src/components/design-system/Button';
import { OnboardingProgressBar } from '@/src/components/onboarding/OnboardingProgressBar';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import { spacing } from '@/src/theme/spacing';
import { ReactNode } from 'react';
import { ScrollView, StyleSheet, View, type TextStyle, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export interface OnboardingInfoScreenProps {
  header: string;
  body: string;
  buttonLabel: string;
  onNext: () => void;
  /** When set (1–4), shows the 4-segment progress bar. */
  progressStep?: number;
  illustration?: ReactNode;
  illustrationStyle?: ViewStyle;
}

/**
 * Shared layout for Onboarding 1–3 and 5: illustration, header, body, Next.
 */
export const OnboardingInfoScreen = ({
  header,
  body,
  buttonLabel,
  onNext,
  progressStep,
  illustration,
  illustrationStyle,
}: OnboardingInfoScreenProps) => {
  const paragraphs = body
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      {progressStep != null ? (
        <View style={styles.progressWrap}>
          <OnboardingProgressBar step={progressStep} />
        </View>
      ) : (
        <View style={styles.progressSpacer} />
      )}

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {illustration ? (
          <View style={[styles.illustration, illustrationStyle]}>{illustration}</View>
        ) : null}
        <View style={styles.headerContainer}>
          <Text style={styles.header}>{header}</Text>
          {paragraphs.map((paragraph) => (
            <Text key={paragraph} style={styles.body}>
              {paragraph}
            </Text>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button label={buttonLabel} onPress={onNext} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: lightColors.white,
  },
  progressWrap: {
    paddingTop: spacing.md,
    paddingBottom: 64,
    marginHorizontal: 16,
  },
  progressSpacer: {
    height: spacing['2xl'],
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing['2xl'],
    paddingBottom: spacing.lg,
    alignItems: 'stretch',
  },
  illustration: {
    alignItems: 'center',
    marginTop: spacing['4xl'],
    marginBottom: spacing['4xl'],
  },
  header: {
    fontSize: fontSize.lgPlus,
    lineHeight: lineHeight.md,
    fontFamily: fontFamily.semibold,
    fontWeight: fontWeight.semibold as TextStyle['fontWeight'],
    color: lightColors.black,
    marginBottom: spacing.lg,
  },
  body: {
    fontSize: fontSize.md,
    lineHeight: lineHeight.md,
    fontFamily: fontFamily.regular,
    color: lightColors.black,
    // marginBottom: spacing.md,
  },
  footer: {
    paddingHorizontal: spacing['2xl'],
    paddingBottom: spacing.lg,
    alignItems: 'center',
  },
  headerContainer: {
    marginTop: 55,
    marginHorizontal: 22,
    // marginBottom: 14,
  },
});
