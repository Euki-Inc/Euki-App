import { lightColors } from '@/src/theme/colors';
import React from 'react';
import Svg, { Circle, Path, SvgProps } from 'react-native-svg';

export type CloseXIconProps = SvgProps & { size?: number };

export const CloseXIcon: React.FC<CloseXIconProps> = ({ size = 28, ...props }) => (
  <Svg width={size} height={size} viewBox="0 0 28 28" fill="none" {...props}>
    <Circle cx="14" cy="14" r="14" fill="#F1EDFF" />
    <Path
      d="M6 6.00049L21.999 21.9995"
      stroke={lightColors.primaryDarker}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M6 21.9995L21.999 6.00049"
      stroke={lightColors.primaryDarker}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
