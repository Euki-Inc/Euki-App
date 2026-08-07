import { lightColors } from '@/src/theme/colors';
import React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

const CIRCLE_PATH =
  'M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z';

const MARK_PATH = 'M12 16V12M12 8H12.01';

export type InfoFillIconProps = SvgProps & {
  size?: number;
  backgroundColor?: string;
  markColor?: string;
};

export const InfoFillIcon: React.FC<InfoFillIconProps> = ({
  size = 20,
  backgroundColor = lightColors.primary,
  markColor = lightColors.white,
  ...props
}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...props}>
    <Path d={CIRCLE_PATH} fill={backgroundColor} />
    <Path
      d={MARK_PATH}
      stroke={markColor}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
