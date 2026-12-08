import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Image as SvgImage } from 'react-native-svg';

export interface OnboardingScreen5Props {
  /** Width of the 375×200 artboard. */
  size?: number;
  style?: StyleProp<ViewStyle>;
}

const FRAME_WIDTH = 375;
const FRAME_HEIGHT = 200;


export const OnboardingScreen5 = ({
  size = FRAME_WIDTH,
  style,
}: OnboardingScreen5Props) => {
  const width = size;
  const height = Math.round((size * FRAME_HEIGHT) / FRAME_WIDTH);

  const imageWidth = 2048 * 0.000260417 * FRAME_WIDTH;
  const imageHeight = 2048 * 0.000488281 * FRAME_HEIGHT;
  const imageX = 0.233333 * FRAME_WIDTH;
  const imageY = 0;

  return (
    <View
      style={[styles.frame, { width, height }, style]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Svg width={width} height={height} viewBox={`0 0 ${FRAME_WIDTH} ${FRAME_HEIGHT}`}>
        <SvgImage
          x={imageX}
          y={imageY}
          width={imageWidth}
          height={imageHeight}
          preserveAspectRatio="none"
          href={require('@/src/assets/images/onboarding-screen5.png')}
        />
      </Svg>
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
