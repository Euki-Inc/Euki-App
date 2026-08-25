import { Icon } from '@/src/components/Icons';
import { lightColors } from '@/src/theme/colors';
import { useState } from 'react';
import { StyleSheet, TextInput, TextInputProps, View, ViewStyle } from 'react-native';
import { getTranslation } from '../translations/getTranslation';

export type InputProps = TextInputProps & {
  variant?: 'default' | 'underline';
  icon?: string;
  containerStyle?: ViewStyle;
  /** When set with `blurredBorderColor`, border follows focus state. */
  focusedBorderColor?: string;
  blurredBorderColor?: string;
};

const Input = (props: InputProps) => {
  const {
    variant = 'default',
    icon,
    style,
    containerStyle,
    focusedBorderColor,
    blurredBorderColor,
    onFocus,
    onBlur,
    ...rest
  } = props;

  const usesFocusBorder = focusedBorderColor != null && blurredBorderColor != null;
  const [isFocused, setIsFocused] = useState(false);

  const focusBorderStyle =
    usesFocusBorder && variant === 'default'
      ? {
          borderColor: isFocused ? focusedBorderColor : blurredBorderColor,
        }
      : null;

  return (
    <View style={[styles.container, styles[variant], focusBorderStyle, containerStyle]}>
      {icon && (
        <View style={styles.icon}>
          <Icon color={lightColors.primary} size={20} name={icon} />
        </View>
      )}

      <TextInput
        placeholder={getTranslation('notes_empty_state')}
        placeholderTextColor={lightColors.gray2}
        style={[styles.input, style]}
        onFocus={(event) => {
          if (usesFocusBorder) {
            setIsFocused(true);
          }
          onFocus?.(event);
        }}
        onBlur={(event) => {
          if (usesFocusBorder) {
            setIsFocused(false);
          }
          onBlur?.(event);
        }}
        {...rest}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginLeft: 16,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  default: {
    backgroundColor: lightColors.white,
    borderColor: lightColors.primary,
    borderWidth: 2,
    borderRadius: 4,
    color: lightColors.black,
    marginBottom: 16,
  },
  underline: {
    borderBottomColor: lightColors.primary,
    borderBottomWidth: 1,
  },
});

export { Input };
