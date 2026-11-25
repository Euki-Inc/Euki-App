import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, lineHeight } from '@/src/theme/fonts';
import { spacing } from '@/src/theme/spacing';
import { getTranslation } from '@/src/translations/getTranslation';
import { renderTranslationWithLink } from '@/src/translations/renderTranslationWithLink';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

/**
 * Shown in settings combination C (Track period OFF) instead of the next-cycle banner.
 * `<u>…</u>` in Insights_TrackOff links to Cycle settings.
 */
export const TrackPeriodOffBanner = () => (
  <View style={styles.container}>
    {renderTranslationWithLink(getTranslation('Insights_TrackOff'), {
      textStyle: styles.text,
      linkStyle: styles.link,
      onLinkPress: () => router.push('/(tabs)/more/cycle-settings'),
    })}
  </View>
);

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: lightColors.bleedingPredictedColor,
    borderRadius: spacing.sm,
    padding: spacing.lg,
    backgroundColor: lightColors.lightRed,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  text: {
    fontSize: fontSize.md,
    fontFamily: fontFamily.regular,
    color: lightColors.black,
    lineHeight: lineHeight.md,
  },
  link: {
    color: lightColors.primary,
    textDecorationLine: 'underline',
  },
});
