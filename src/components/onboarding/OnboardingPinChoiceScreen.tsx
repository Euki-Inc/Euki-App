import { Text } from '@/src/components/CustomText';
import { Button } from '@/src/components/design-system/Button';
import { OnboardingProgressBar } from '@/src/components/onboarding/OnboardingProgressBar';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import { spacing } from '@/src/theme/spacing';
import { ReactNode } from 'react';
import { ScrollView, StyleSheet, View, type TextStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export interface OnboardingPinChoiceScreenProps {
  header: string;
  body: string;
  primaryLabel: string;
  secondaryLabel: string;
  onPrimary: () => void;
  onSecondary: () => void;
  illustration?: ReactNode;
}

/** Onboarding 4 / Alt Onboarding 4 — PIN choice with progress segment 4. */
export const OnboardingPinChoiceScreen = ({
  header,
  body,
  primaryLabel,
  secondaryLabel,
  onPrimary,
  onSecondary,
  illustration,
}: OnboardingPinChoiceScreenProps) => {
  const paragraphs = body
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.progressWrap}>
        <OnboardingProgressBar step={4} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {illustration ? (
          <View style={styles.illustration}>{illustration}</View>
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
        <Button label={primaryLabel} onPress={onPrimary} style={{ marginBottom: 0}}/>
        <Button label={secondaryLabel} variant="secondary" onPress={onSecondary} />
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
    paddingBottom: spacing.lg,
    marginHorizontal: 22,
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
    lineHeight: lineHeight.xl,
    fontFamily: fontFamily.semibold,
    fontWeight: fontWeight.semibold as TextStyle['fontWeight'],
    color: lightColors.black,
    textAlign: 'left',
    marginBottom: spacing.lg,
  },
  body: {
    fontSize: fontSize.md,
    lineHeight: lineHeight.md,
    fontFamily: fontFamily.regular,
    color: lightColors.black,
    textAlign: 'left',
    marginBottom: spacing.md,
  },
  footer: {
    paddingHorizontal: spacing['2xl'],
    paddingBottom: spacing.lg,
    alignItems: 'center',
  },
  headerContainer: {
    marginTop: 55,
    marginHorizontal: 22,
    textAlign: 'left',
    // marginBottom: 14,
  },
});
