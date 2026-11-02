import { lightColors } from '@/src/theme/colors';
import Svg, { Path, SvgProps } from 'react-native-svg';

export type PlusMinusIconProps = SvgProps & {
  size?: number;
  color?: string;
};

/** ± icon sized like CalendarRangeIcon / PeriodDropIcon (default 16, use 20 in Insights). */
export const PlusMinusIcon = ({
  size = 16,
  color = lightColors.black,
  ...props
}: PlusMinusIconProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill="none" {...props}>
    {/* Plus horizontal */}
    <Path
      d="M4 6H12"
      stroke={color}
      strokeWidth={1.33}
      strokeLinecap="round"
    />
    {/* Plus vertical */}
    <Path
      d="M8 3V9"
      stroke={color}
      strokeWidth={1.33}
      strokeLinecap="round"
    />
    {/* Minus */}
    <Path
      d="M4 12H12"
      stroke={color}
      strokeWidth={1.33}
      strokeLinecap="round"
    />
  </Svg>
);
