import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import { spacing } from '@/src/theme/spacing';
import { StyleSheet, type TextStyle } from 'react-native';

export const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing['4xl'] + spacing.md,
  },
  dialog: {
    backgroundColor: lightColors.gray1,
    borderRadius: spacing.md,
    overflow: 'hidden',
    width: '100%',
    maxWidth: 320,
  },
  title: {
    fontSize: fontSize.lg,
    fontFamily: fontFamily.semibold,
    fontWeight: fontWeight.semibold as TextStyle['fontWeight'],
    lineHeight: lineHeight.lg,
    color: lightColors.black,
    textAlign: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xs,
  },
  body: {
    fontSize: fontSize.sm,
    fontFamily: fontFamily.regular,
    fontWeight: fontWeight.regular as TextStyle['fontWeight'],
    lineHeight: lineHeight.sm,
    color: lightColors.black,
    textAlign: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
    gap: spacing.sm,
  },
  checkboxBox: {
    width: spacing.xl,
    height: spacing.xl,
    borderRadius: spacing.xs,
    borderWidth: 1.5,
    borderColor: lightColors.gray,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxBoxChecked: {
    backgroundColor: lightColors.primary,
    borderColor: lightColors.primary,
  },
  checkmark: {
    color: lightColors.white,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold as TextStyle['fontWeight'],
    lineHeight: lineHeight.xs,
  },
  checkboxLabel: {
    fontSize: fontSize.sm,
    fontFamily: fontFamily.regular,
    color: lightColors.black,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: lightColors.gray,
  },
  horizontalButtons: {
    flexDirection: 'row',
    minHeight: spacing['4xl'] + spacing.xs,
  },
  horizontalButtonWrapper: {
    flex: 1,
    flexDirection: 'row',
  },
  btnDividerVertical: {
    width: StyleSheet.hairlineWidth,
    backgroundColor: lightColors.gray,
  },
  verticalButtons: {
    flexDirection: 'column',
  },
  btn: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: spacing['4xl'] + spacing.xs,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: lightColors.gray,
  },
  btnHorizontal: {
    flex: 1,
  },
  btnText: {
    fontSize: fontSize.lg,
    fontFamily: fontFamily.regular,
    fontWeight: fontWeight.regular as TextStyle['fontWeight'],
    lineHeight: lineHeight.lg,
    color: '#007AFF',
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  btnTextTemporary: {
    color: lightColors.secondary,
  },
  btnTextDestructive: {
    color: lightColors.errorText,
  },
  btnTextBold: {
    fontFamily: fontFamily.semibold,
    fontWeight: fontWeight.semibold as TextStyle['fontWeight'],
  },
});
