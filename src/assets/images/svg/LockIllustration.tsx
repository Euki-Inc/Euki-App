import { Image, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

export interface LockIllustrationProps {
  /** Width of the illustration frame (matches asset aspect 750×640). */
  size?: number;
  style?: StyleProp<ViewStyle>;
}

const FRAME_WIDTH = 375;
const FRAME_HEIGHT = 320;

export const LockIllustration = ({ size = FRAME_WIDTH, style }: LockIllustrationProps) => {
  const width = size;
  const height = Math.round((size * FRAME_HEIGHT) / FRAME_WIDTH);

  return (
    <View
      style={[styles.frame, { width, height }, style]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Image
        source={require('../lock-illustration.png')}
        style={{ width, height }}
        resizeMode="contain"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  frame: {
    overflow: 'visible',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
