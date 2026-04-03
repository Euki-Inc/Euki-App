import Colors from '@/src/components/styles/colors';
import { lightColors } from '@/src/theme/colors';
import React from 'react';
import Svg, { Circle, Path, SvgProps } from 'react-native-svg';

const CHEVRON_PATH =
    'M14.6093 4.20539C14.9514 3.90984 15.4782 3.9364 15.786 4.26477C16.0939 4.59317 16.0663 5.09889 15.7242 5.39447L8.07847 12L15.7242 18.6055C16.0663 18.9011 16.0939 19.4068 15.786 19.7352C15.4782 20.0636 14.9514 20.0902 14.6093 19.7946L6.27588 12.5945C6.10031 12.4428 6 12.2268 6 12C6 11.7732 6.10031 11.5572 6.27588 11.4055L14.6093 4.20539Z';

export type BackButtonIconProps = SvgProps & {
    size?: number;
    circleFill?: string;
    chevronColor?: string;
};

export const BackButtonIcon: React.FC<BackButtonIconProps> = ({
    size = 24,
    circleFill = lightColors.primaryLightest,
    chevronColor = Colors.black,
    ...props
}) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...props}>
        <Circle cx={12} cy={12} r={12} fill={circleFill} />
        <Path
            d={CHEVRON_PATH}
            fill={chevronColor}
            stroke={chevronColor}
            strokeWidth={0.25}
            strokeLinecap="round"
        />
    </Svg>
);
