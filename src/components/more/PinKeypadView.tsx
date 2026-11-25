import { BackspaceIcon } from '@/src/assets/images/svg/BackspaceIcon';
import { Text } from '@/src/components/CustomText';
import { Button } from '@/src/components/design-system/Button';
import { styles } from '@/src/components/more/PinKeypadView.styles';
import { fontSize, lineHeight } from '@/src/theme/fonts';
import { spacing } from '@/src/theme/spacing';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  Animated,
  Pressable,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const PIN_LENGTH = 4;
const DIGIT_SHOW_DURATION = 3000;

export interface PinKeypadViewProps {
  title: string;
  errorMessage?: string;
  buttonLabel: string;
  onSubmit: (pin: string) => void;
  onDismissError?: () => void;
  showLastDigit?: boolean;
  onClose?: () => void;
}

/**
 * Full-screen numeric keypad used for all PIN entry screens.
 * Spec 4.3.2: title, 4 circles, number grid 1-9 + 0 + backspace, action button.
 */
const  PinKeypadView = ({
  title,
  errorMessage,
  buttonLabel,
  onSubmit,
  onDismissError,
  showLastDigit = false,
  onClose,
}: PinKeypadViewProps) => {
  const insets = useSafeAreaInsets();
  const [digits, setDigits] = useState<string[]>([]);
  const [visibleIndex, setVisibleIndex] = useState<number | null>(null);
  const hideTimerRef = useRef<NodeJS.Timeout | null>(null);
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion);
  }, []);

  // Clear digits + shake whenever a new error is presented.
  // Parents must clear `errorMessage` between attempts (via onDismissError) so the
  // same wrong-PIN string still counts as a new presentation on the next try.
  const prevErrorRef = useRef(errorMessage);
  useEffect(() => {
    if (errorMessage && errorMessage !== prevErrorRef.current) {
      setDigits([]);
      setVisibleIndex(null);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);

      // Announce error for screen readers
      AccessibilityInfo.announceForAccessibility(errorMessage);

      // Shake animation (skip if Reduce Motion is on)
      if (!reduceMotion) {
        shakeAnim.setValue(0);
        Animated.sequence([
          Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
          Animated.timing(shakeAnim, { toValue: -10, duration: 50, useNativeDriver: true }),
          Animated.timing(shakeAnim, { toValue: 8, duration: 50, useNativeDriver: true }),
          Animated.timing(shakeAnim, { toValue: -8, duration: 50, useNativeDriver: true }),
          Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true }),
        ]).start();
      }
    }
    prevErrorRef.current = errorMessage;
  }, [errorMessage, reduceMotion, shakeAnim]);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, []);

  const dismissErrorIfNeeded = useCallback(() => {
    if (errorMessage && onDismissError) {
      onDismissError();
    }
  }, [errorMessage, onDismissError]);

  const addDigit = useCallback(
    (digit: string) => {
      if (digits.length >= PIN_LENGTH) return;
      dismissErrorIfNeeded();
      const newDigits = [...digits, digit];
      setDigits(newDigits);

      if (showLastDigit) {
        setVisibleIndex(newDigits.length - 1);
        if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
        hideTimerRef.current = setTimeout(() => {
          setVisibleIndex(null);
        }, DIGIT_SHOW_DURATION);
      }
    },
    [digits, showLastDigit, dismissErrorIfNeeded],
  );

  const removeDigit = useCallback(() => {
    if (digits.length === 0) return;
    dismissErrorIfNeeded();
    setDigits((prev) => prev.slice(0, -1));
    setVisibleIndex(null);
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
  }, [digits, dismissErrorIfNeeded]);

  const handleSubmit = useCallback(() => {
    if (digits.length === PIN_LENGTH) {
      onSubmit(digits.join(''));
    }
  }, [digits, onSubmit]);

  const isButtonDisabled = digits.length < PIN_LENGTH;

  const renderCircle = (index: number) => {
    const filled = index < digits.length;
    const showDigit = showLastDigit && visibleIndex === index && filled;

    return (
      <View key={index} style={styles.circleWrapper}>
        {showDigit ? (
          <Text
            size={fontSize.xl}
            lineHeight={lineHeight.md}
            weight="600"
            fontVariant="medium"
            style={styles.visibleDigit}
          >
            {digits[index]}
          </Text>
        ) : (
          <View style={[styles.circle, filled && styles.circleFilled]} />
        )}
      </View>
    );
  };

  const numberKeys = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['', '0', 'backspace'],
  ];

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top + spacing['4xl'] + spacing['2xl'],
          paddingBottom: insets.bottom + spacing.lg,
        },
      ]}
    >
      {onClose ? (
        <Pressable
          style={styles.closeButton}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Close"
          hitSlop={spacing.md}
        >
          <Text size={fontSize.xl} lineHeight={lineHeight.lg} style={styles.closeX}>
            ✕
          </Text>
        </Pressable>
      ) : null}

      <Text
        size={fontSize['2xl']}
        lineHeight={lineHeight['2xl']}
        weight="700"
        fontVariant="medium"
        style={styles.title}
      >
        {title}
      </Text>

      {errorMessage ? (
        <Text size={fontSize.sm} lineHeight={lineHeight.sm} style={styles.errorText}>
          {errorMessage}
        </Text>
      ) : null}

      <Animated.View
        style={[styles.circlesRow, { transform: [{ translateX: shakeAnim }] }]}
        accessibilityLabel={`${digits.length} of ${PIN_LENGTH} digits entered`}
      >
        {Array.from({ length: PIN_LENGTH }, (_, i) => renderCircle(i))}
      </Animated.View>

      <View style={styles.keypad}>
        {numberKeys.map((row, rowIdx) => (
          <View key={rowIdx} style={styles.keypadRow}>
            {row.map((key, colIdx) => {
              if (key === '') {
                return <View key={colIdx} style={styles.keypadKey} />;
              }
              if (key === 'backspace') {
                return (
                  <Pressable
                    key={colIdx}
                    style={styles.keypadKey}
                    onPress={removeDigit}
                    accessibilityRole="button"
                    accessibilityLabel="Delete"
                  >
                    <BackspaceIcon />
                  </Pressable>
                );
              }
              return (
                <Pressable
                  key={colIdx}
                  style={styles.keypadKey}
                  onPress={() => addDigit(key)}
                  accessibilityRole="button"
                  accessibilityLabel={key}
                >
                  <Text
                    size={fontSize['2xl']}
                    lineHeight={lineHeight['2xl']}
                    style={styles.keypadDigit}
                  >
                    {key}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>

      <View style={styles.buttonContainer}>
        <Button
          label={buttonLabel}
          onPress={handleSubmit}
          disabled={isButtonDisabled}
        />
      </View>
    </View>
  );
};

export default PinKeypadView;
