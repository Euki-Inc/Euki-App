/**
 * Bottom-sheet Modal with dimmed backdrop, outside-tap dismiss,
 * slide-up animation, and keyboard avoidance.
 */
import { lightColors } from '@/src/theme/colors';
import { useKeyboardHeight } from '@/src/hooks/useKeyboardHeight';
import {
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  Animated,
  Modal,
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const SLIDE_DURATION_MS = 280;

export type VerticalAnimatedOverlayClose = () => void;

export type VerticalAnimatedOverlayProps = {
  visible: boolean;
  onClose: () => void;
  children: ReactNode | ((api: { close: VerticalAnimatedOverlayClose }) => ReactNode);
  dismissAccessibilityLabel?: string;
  sheetStyle?: StyleProp<ViewStyle>;
};

export const VerticalAnimatedOverlay = ({
  visible,
  onClose,
  children,
  dismissAccessibilityLabel = 'Cancel',
  sheetStyle,
}: VerticalAnimatedOverlayProps) => {
  const insets = useSafeAreaInsets();
  const { height: windowHeight } = useWindowDimensions();
  const keyboardHeight = useKeyboardHeight();
  const sheetMaxHeight =
    keyboardHeight > 0
      ? Math.max(windowHeight - keyboardHeight - insets.top, 240)
      : windowHeight * 0.92;

  const sheetY = useRef(new Animated.Value(windowHeight)).current;
  const closingRef = useRef(false);
  const [presented, setPresented] = useState(false);

  const animateIn = useCallback(() => {
    closingRef.current = false;
    sheetY.setValue(windowHeight);
    Animated.timing(sheetY, {
      toValue: 0,
      duration: SLIDE_DURATION_MS,
      useNativeDriver: true,
    }).start();
  }, [sheetY, windowHeight]);

  const animateOut = useCallback(
    (onFinished?: () => void) => {
      if (closingRef.current) return;
      closingRef.current = true;
      Animated.timing(sheetY, {
        toValue: windowHeight,
        duration: SLIDE_DURATION_MS,
        useNativeDriver: true,
      }).start(({ finished }) => {
        if (!finished) {
          closingRef.current = false;
          return;
        }
        onFinished?.();
        setPresented(false);
        closingRef.current = false;
      });
    },
    [sheetY, windowHeight],
  );

  useEffect(() => {
    if (visible) {
      setPresented(true);
      animateIn();
      return;
    }
    if (presented && !closingRef.current) {
      animateOut(onClose);
    }
  }, [visible]); // eslint-disable-line react-hooks/exhaustive-deps -- only react to `visible`

  const close = useCallback(() => animateOut(onClose), [animateOut, onClose]);

  const content =
    typeof children === 'function' ? children({ close }) : children;

  return (
    <Modal
      visible={presented}
      transparent
      animationType="none"
      presentationStyle="overFullScreen"
      statusBarTranslucent
      onRequestClose={close}
    >
      <View style={styles.root}>
        <Pressable
          style={styles.dismissArea}
          onPress={close}
          accessibilityRole="button"
          accessibilityLabel={dismissAccessibilityLabel}
        />
        <View
          style={[styles.sheetHost, { bottom: keyboardHeight }]}
          pointerEvents="box-none"
        >
          <Animated.View
            style={[
              styles.sheet,
              {
                maxHeight: sheetMaxHeight,
                height: keyboardHeight > 0 ? sheetMaxHeight : undefined,
                paddingBottom:
                  keyboardHeight > 0 ? 16 : Math.max(insets.bottom, 24),
                transform: [{ translateY: sheetY }],
              },
              sheetStyle,
            ]}
            pointerEvents="auto"
          >
            {content}
          </Animated.View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
  },
  dismissArea: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  sheetHost: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: lightColors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 24,
    width: '100%',
  },
});
