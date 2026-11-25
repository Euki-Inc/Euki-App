import { lightColors } from '@/src/theme/colors';
import { fontWeight } from '@/src/theme/fonts';
import { spacing } from '@/src/theme/spacing';
import { StyleSheet, type TextStyle } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightColors.white,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: spacing['2xl'],
    height: '100%',
  },
  closeButton: {
    position: 'absolute',
    right: spacing.xl,
    top: spacing['4xl'] + spacing.lg,
    zIndex: 10,
  },
  closeX: {
    color: lightColors.black,
  },
  title: {
    color: lightColors.black,
    textAlign: 'center',
    marginBottom: spacing['4xl'],
  },
  errorText: {
    color: lightColors.errorText,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  circlesRow: {
    flexDirection: 'row',
    gap: spacing.lg,
    marginTop: spacing.md,
    marginBottom: spacing['4xl'] + spacing.lg,
  },
  circleWrapper: {
    width: spacing.xl,
    height: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    width: spacing.md,
    height: spacing.md,
    borderRadius: spacing.sm - 1,
    borderWidth: 1.5,
    borderColor: lightColors.primary,
    backgroundColor: 'transparent',
  },
  circleFilled: {
    backgroundColor: lightColors.primary,
  },
  visibleDigit: {
    color: lightColors.primary,
    textAlign: 'center',
  },
  keypad: {
    gap: spacing['2xl'],
    width: '100%',
    maxWidth: 300,
  },
  keypadRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  keypadKey: {
    width: spacing['4xl'] * 2 + spacing.sm,
    height: spacing['3xl'] + spacing['2xl'],
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: spacing.sm,
  },
  keypadDigit: {
    color: lightColors.primary,
    fontWeight: fontWeight.semibold as TextStyle['fontWeight'],
  },
  buttonContainer: {
    marginTop: 'auto',
    width: '100%',
    alignItems: 'center',
    paddingBottom: spacing.lg,
  },
});
