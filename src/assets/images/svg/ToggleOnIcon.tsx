import { lightColors } from '@/src/theme/colors';
import Svg, { Rect, SvgProps } from 'react-native-svg';

export type ToggleOnIconProps = SvgProps & {
  trackColor?: string;
  thumbColor?: string;
};

export const ToggleOnIcon = ({
  trackColor = lightColors.primary,
  thumbColor = lightColors.white,
  width = 40,
  height = 26,
  ...props
}: ToggleOnIconProps) => (
  <Svg width={width} height={height} viewBox="0 0 40 26" fill="none" {...props}>
    <Rect width={40} height={26} rx={13} fill={trackColor} />
    <Rect x={16} y={2} width={22} height={22} rx={11} fill={thumbColor} />
  </Svg>
);
