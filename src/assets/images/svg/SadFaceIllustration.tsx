import { lightColors } from '@/src/theme/colors';
import { Image, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { Circle, Path, Svg, type SvgProps } from 'react-native-svg';

export interface SadFaceIllustrationProps {
  /** Width of the illustration frame (matches Figma artboard aspect 375×261). */
  size?: number;
  style?: StyleProp<ViewStyle>;
}

const FRAME_HEIGHT = 261;
const FRAME_WIDTH = 375;

/**
 * Phone mockup illustration for the safety PIN screen (spec 4.3.6).
 * Sourced from Figma SVG export, rasterized to PNG for react-native.
 */
export const SadFaceIllustration = ({ size = FRAME_WIDTH, style }: SadFaceIllustrationProps) => {
  const width = size;
  const height = 240;

  return (
    <View
      style={[styles.frame, { width, height }, style]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Image
        source={require('../sad-face-illustration.png')}
        style={{ width, height }}
        resizeMode="contain"
      />
    </View>
  );
};

export interface SadFaceIconProps extends SvgProps {
  /** Width of the icon (aspect 97×67). */
  size?: number;
}

const ICON_WIDTH = 97;
const ICON_HEIGHT = 67;

/** Simple sad-face icon for the live fake-error overlay. */
export const SadFaceIcon = ({ size = ICON_WIDTH, ...props }: SadFaceIconProps) => {
  const width = 94;
  const height = 65;

  return (
    <Svg
      width={width}
      height={height}
      viewBox={`0 0 ${ICON_WIDTH} ${ICON_HEIGHT}`}
      fill="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      {...props}
    >
      <Circle
        cx="9.5122"
        cy="9.5122"
        r="9.5122"
        transform="matrix(-1 0 0 1 87.7485 0)"
        fill={lightColors.primaryDarker}
      />
      <Circle
        cx="9.5122"
        cy="9.5122"
        r="9.5122"
        transform="matrix(-1 0 0 1 29.09 0)"
        fill={lightColors.primaryDarker}
      />
      <Path
        d="M94.09 64.9998C84.9128 49.8367 67.7601 42.8047 48.1144 42.8047C28.4687 42.8047 11.316 49.8367 2.13879 64.9998"
        stroke={lightColors.primaryDarker}
        strokeWidth="5"
        fill="none"
      />
    </Svg>
  );
};

const styles = StyleSheet.create({
  frame: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
