import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import { spacing } from '@/src/theme/spacing';
import { StyleSheet, type TextStyle } from 'react-native';

export const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing['4xl'],
    alignItems: 'center',
  },
  illustrationContainer: {
    marginTop: spacing.lg,
    marginBottom: spacing['2xl'],
    alignItems: 'center',
  },
  heading: {
    fontSize: fontSize.lgPlus,
    lineHeight: lineHeight.lg,
    fontFamily: fontFamily.semibold,
    fontWeight: fontWeight.semibold as TextStyle['fontWeight'],
    color: lightColors.black,
    textAlign: 'left',
    alignSelf: 'stretch',
    marginBottom: spacing.md,
    marginTop: 89,
    paddingHorizontal: spacing.lg,
  },
  body: {
    fontSize: fontSize.md,
    fontFamily: fontFamily.regular,
    color: lightColors.black,
    textAlign: 'left',
    alignSelf: 'stretch',
    lineHeight: lineHeight.md,
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.md,
  },
});
