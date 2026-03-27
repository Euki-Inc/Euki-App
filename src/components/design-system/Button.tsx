import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, lineHeight } from '@/src/theme/fonts';
import { spacing } from '@/src/theme/spacing';
import React, { ReactNode } from 'react';
import {
  Pressable,
  PressableProps,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';

export type ButtonVariant = 'primary' | 'secondary';

export type ButtonProps = Omit<PressableProps, 'style' | 'children'> & {
  /** Surface color variant; default `primary`. */
  variant?: ButtonVariant;
  /** Button label (used when `children` is not provided). */
  label?: string;
  /** Custom content; when set, overrides `label`. */
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  disabled?: boolean;
};

/**
 * Solid design-system button (md, default state).
 * Primary: `#614FC2` / disabled `#A095DA`.
 * Secondary: `#018464` / disabled `#5AAA96`.
 */
export function Button({
  variant = 'primary',
  label,
  children,
  style,
  disabled,
  leftIcon,
  rightIcon,
  ...rest
}: ButtonProps) {
  const content =
    children ??
    (label != null && label !== '' ? (
      <Text
        style={[
          variant === 'secondary' ? textStyles.labelSecondary : textStyles.labelPrimary,
          disabled && variant === 'secondary' ? textStyles.labelSecondaryDisabled : null,
        ]}
        numberOfLines={1}
      >
        {label}
      </Text>
    ) : null);

  const rootVariant = variant === 'secondary' ? styles.rootSecondary : styles.rootPrimary;
  const rootDisabledVariant =
    variant === 'secondary' ? styles.rootSecondaryDisabled : styles.rootPrimaryDisabled;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      style={({ pressed }) =>
        [
          styles.root,
          rootVariant,
          disabled ? rootDisabledVariant : null,
          pressed && !disabled ? styles.rootPressed : null,
          style,
        ] as StyleProp<ViewStyle>
      }
      {...rest}
    >
      <View style={styles.inner}>
        {leftIcon ? <View style={styles.iconSlot}>{leftIcon}</View> : null}
        {content}
        {rightIcon ? <View style={styles.iconSlot}>{rightIcon}</View> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    height: 40,
    width: 'auto',
    paddingHorizontal: 80,
    borderRadius: 9999,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    margin: spacing.lg,
  },
  rootPrimary: {
    backgroundColor: lightColors.primary,
  },
  rootPrimaryDisabled: {
    backgroundColor: lightColors.primaryDisabled,
  },
  rootSecondary: {
    backgroundColor: lightColors.white,
    borderWidth: 1,
    borderColor: lightColors.primary,
  },
  rootSecondaryDisabled: {
    backgroundColor: lightColors.white,
    borderWidth: 1,
    borderColor: lightColors.disabledColor,
  },
  rootPressed: {
    opacity: 0.92,
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  iconSlot: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

const textStyles = StyleSheet.create({
  labelPrimary: {
    color: lightColors.white,
    fontSize: fontSize.md,
    lineHeight: lineHeight.md,
    fontFamily: fontFamily.regular,
    // SF Pro rounded / CSS 590 — RN types omit this weight
    fontWeight: '590' as TextStyle['fontWeight'],
  },
  labelSecondary: {
    color: lightColors.primaryDarker,
    fontSize: fontSize.md,
    lineHeight: lineHeight.md,
    fontFamily: fontFamily.regular,
    // SF Pro rounded / CSS 590 — RN types omit this weight
    fontWeight: '590' as TextStyle['fontWeight'],
  },
  labelSecondaryDisabled: {
    color: lightColors.disabledColor,
  },
});