import { Text } from '@/src/components/CustomText';
import { styles } from '@/src/components/more/CustomPopup.styles';
import { fontSize, lineHeight } from '@/src/theme/fonts';
import { useEffect, useRef, useState } from 'react';
import { Modal, Pressable, View } from 'react-native';

export interface PopupButton {
  label: string;
  onPress: () => void;
  temporaryLabel?: string;
  temporaryDuration?: number;
  /** Red label text (e.g. Continue on Remove PIN). */
  destructive?: boolean;
  bold?: boolean;
}

export interface CustomPopupProps {
  visible: boolean;
  title: string;
  body: string;
  buttons: PopupButton[];
  buttonLayout?: 'horizontal' | 'vertical';
  checkbox?: {
    label: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
  };
}

/**
 * Reusable in-app popup styled to match a native iOS alert.
 * Supports title, body, checkbox, and flexible button layout.
 * Tapping outside does NOT close the popup (spec 5.1).
 */
const CustomPopup = ({
  visible,
  title,
  body,
  buttons,
  buttonLayout = 'horizontal',
  checkbox,
}: CustomPopupProps) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
    >
      <View style={styles.backdrop}>
        <View style={styles.dialog}>
          <Text
            style={styles.title}
            weight="600"
            fontVariant="semibold"
          >
            {title}
          </Text>
          <Text style={styles.body}>{body}</Text>

          {checkbox ? (
            <Pressable
              style={styles.checkboxRow}
              onPress={() => checkbox.onChange(!checkbox.checked)}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: checkbox.checked }}
            >
              <View
                style={[
                  styles.checkboxBox,
                  checkbox.checked && styles.checkboxBoxChecked,
                ]}
              >
                {checkbox.checked ? (
                  <Text style={styles.checkmark}>✓</Text>
                ) : null}
              </View>
              <Text style={styles.checkboxLabel}>{checkbox.label}</Text>
            </Pressable>
          ) : null}

          <View style={styles.divider} />

          {buttonLayout === 'vertical' ? (
            <View style={styles.verticalButtons}>
              {buttons.map((btn, i) => (
                <PopupButtonView
                  key={i}
                  button={btn}
                  isLast={i === buttons.length - 1}
                />
              ))}
            </View>
          ) : (
            <View style={styles.horizontalButtons}>
              {buttons.map((btn, i) => (
                <View key={i} style={styles.horizontalButtonWrapper}>
                  {i > 0 ? <View style={styles.btnDividerVertical} /> : null}
                  <PopupButtonView button={btn} horizontal />
                </View>
              ))}
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
};

interface PopupButtonViewProps {
  button: PopupButton;
  isLast?: boolean;
  horizontal?: boolean;
}

const PopupButtonView = ({ button, isLast, horizontal }: PopupButtonViewProps) => {
  const [showTemp, setShowTemp] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handlePress = () => {
    button.onPress();
    if (button.temporaryLabel) {
      setShowTemp(true);
      timerRef.current = setTimeout(() => {
        setShowTemp(false);
      }, button.temporaryDuration ?? 2000);
    }
  };

  const displayLabel = showTemp && button.temporaryLabel
    ? button.temporaryLabel
    : button.label;

  return (
    <Pressable
      style={[
        styles.btn,
        horizontal && styles.btnHorizontal,
        isLast && { borderBottomWidth: 0 },
      ]}
      onPress={handlePress}
      accessibilityRole="button"
    >
      <Text
        style={[
          styles.btnText,
          button.destructive && styles.btnTextDestructive,
          button.bold && styles.btnTextBold,
          showTemp && styles.btnTextTemporary,
        ]}
        weight={button.bold ? '600' : undefined}
        fontVariant={button.bold ? 'semibold' : undefined}
        lineHeight={lineHeight.lg}
        size={fontSize.lg}
      >
        {displayLabel}
      </Text>
    </Pressable>
  );
};

export default CustomPopup;
