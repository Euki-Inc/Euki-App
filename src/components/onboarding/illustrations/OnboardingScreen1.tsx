import { Image, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

export interface OnboardingScreen1Props {
  /** Width of the 375×320 artboard. */
  size?: number;
  style?: StyleProp<ViewStyle>;
}

const FRAME_WIDTH = 375;
const FRAME_HEIGHT = 320;

export const OnboardingScreen1 = ({
  size = FRAME_WIDTH,
  style,
}: OnboardingScreen1Props) => {
  const width = size;
  const height = Math.round((size * FRAME_HEIGHT) / FRAME_WIDTH);

  return (
    <View
      style={[styles.frame, { width, height }, style]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Image
        source={require('@/src/assets/images/onboarding-screen1.png')}
        style={{ width, height }}
        resizeMode="contain"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  frame: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
