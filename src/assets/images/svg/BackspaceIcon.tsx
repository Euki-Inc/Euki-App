import { lightColors } from '@/src/theme/colors';
import Svg, { Path, SvgProps } from 'react-native-svg';

export type BackspaceIconProps = SvgProps & {
  color?: string;
};

export const BackspaceIcon = ({
  color = lightColors.primary,
  width = 23,
  height = 21,
  ...props
}: BackspaceIconProps) => (
  <Svg width={width} height={height} viewBox="0 0 23 21" fill="none" {...props}>
    <Path
      d="M1.5 10.5H20.9996M11 19.5L1.5 10.5L11 1.5"
      stroke={color}
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
