import { lightColors } from '@/src/theme/colors';
import React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

const BLOOD_PATH =
  'M8.44822 0C8.44822 0 15.5945 7.48672 13.6714 12.3515C11.7484 17.2162 5.14801 17.2162 3.30876 12.3515C1.4695 7.48672 8.44822 0 8.44822 0Z';

export type BloodIconProps = SvgProps & {
  size?: number;
  color?: string;
};

export const BloodIcon: React.FC<BloodIconProps> = ({
  size = 16,
  color = lightColors.bleedingIconColor,
  ...props
}) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill="none" {...props}>
    <Path d={BLOOD_PATH} fill={color} />
  </Svg>
);
