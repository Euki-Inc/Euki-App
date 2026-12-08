import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Image as SvgImage } from 'react-native-svg';

export interface OnboardingScreen2Props {
  /** Width of the 375×240 artboard. */
  size?: number;
  style?: StyleProp<ViewStyle>;
}

const FRAME_WIDTH = 375;
const FRAME_HEIGHT = 240;


export const OnboardingScreen2 = ({
  size = FRAME_WIDTH,
  style,
}: OnboardingScreen2Props) => {
  const width = size;
  const height = Math.round((size * FRAME_HEIGHT) / FRAME_WIDTH);

  const imageWidth = 1153 * 0.000365505 * FRAME_WIDTH;
  const imageHeight = 1751 * 0.000571102 * FRAME_HEIGHT;
  const imageX = 0.289286 * FRAME_WIDTH;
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
          href={require('@/src/assets/images/onboarding-screen2.png')}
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
