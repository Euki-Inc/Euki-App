import { Image, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

export interface KeyIllustrationProps {
  size?: number;
  style?: StyleProp<ViewStyle>;
}

const FRAME_WIDTH = 375;
const FRAME_HEIGHT = 269;


export const KeyIllustration = ({ size = FRAME_WIDTH, style }: KeyIllustrationProps) => {
  const width = size;
  const height = Math.round((size * FRAME_HEIGHT) / FRAME_WIDTH);

  return (
    <View
      style={[styles.frame, { width, height }, style]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Image
        source={require('../key-illustration.png')}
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
