import { lightColors } from '@/src/theme/colors';
import Svg, { Path, Rect, SvgProps } from 'react-native-svg';

const CIRCLE_PATH =
  'M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z';

export type InfoNoFillIconProps = SvgProps & {
  size?: number;
  color?: string;
};

export const InfoNoFillIcon = ({
  size = 24,
  color = lightColors.primary,
  ...props
}: InfoNoFillIconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...props}>
    <Path d={CIRCLE_PATH} stroke={color} strokeWidth={2} />
    <Rect x={11} y={10} width={2} height={7} rx={1} fill={color} />
    <Rect x={11} y={7} width={2} height={2} rx={1} fill={color} />
  </Svg>
);
