import { Image, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

export interface PrivacyQuestionsIllustrationProps {
  /** Width of the illustration frame (matches asset aspect 750×500). */
  size?: number;
  style?: StyleProp<ViewStyle>;
}

const FRAME_WIDTH = 750;
const FRAME_HEIGHT = 500;

export const PrivacyQuestionsIllustration = ({
  size = FRAME_WIDTH,
  style,
}: PrivacyQuestionsIllustrationProps) => {
  const width = size;
  const height = Math.round((size * FRAME_HEIGHT) / FRAME_WIDTH);

  return (
    <View
      style={[styles.frame, { width, height }, style]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Image
        source={require('../privacy-questions-illustration.png')}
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
