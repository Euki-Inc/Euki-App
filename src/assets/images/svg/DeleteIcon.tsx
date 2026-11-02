import { lightColors } from '@/src/theme/colors';
import Svg, { Path, Rect, SvgProps } from 'react-native-svg';

export type DeleteIconProps = SvgProps & {
  size?: number;
  color?: string;
};

export const DeleteIcon = ({
  size = 24,
  color = lightColors.white,
  ...props
}: DeleteIconProps) => (
  <Svg width={size} height={(size * 26) / 24} viewBox="0 0 24 26" fill="none" {...props}>
    <Path
      d="M5 7.80005H19V22.8C19 23.9046 18.1046 24.8 17 24.8H7C5.89543 24.8 5 23.9046 5 22.8V7.80005Z"
      stroke={color}
      strokeWidth={1.6}
      strokeLinejoin="round"
    />
    <Rect
      width={18}
      height={4}
      rx={1}
      transform="matrix(1 0 0 -1 3 7.80005)"
      stroke={color}
      strokeWidth={1.6}
      strokeLinejoin="round"
    />
    <Path
      d="M9 3.80005H15V1.80005C15 1.24776 14.5523 0.800049 14 0.800049H10C9.44772 0.800049 9 1.24776 9 1.80005V3.80005Z"
      stroke={color}
      strokeWidth={1.6}
      strokeLinejoin="round"
    />
    <Path
      d="M9.8 11.6V20"
      stroke={color}
      strokeWidth={1.6}
      strokeLinecap="round"
    />
    <Path
      d="M14.8 11.6V20"
      stroke={color}
      strokeWidth={1.6}
      strokeLinecap="round"
    />
  </Svg>
);
