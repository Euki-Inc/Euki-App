import { lightColors } from '@/src/theme/colors';
import Svg, { Path, SvgProps } from 'react-native-svg';

export type UpDownArrowsIconProps = SvgProps & {
    size?: number;
    color?: string;
};

export const UpDownArrowsIcon = ({
    size = 24,
    color = lightColors.primary,
    ...props
}: UpDownArrowsIconProps) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...props}>
        <Path
            d="M7.5 9.5625L12 5.4375L16.5 9.5625"
            stroke={color}
            strokeWidth={2}
            strokeLinecap="round"
        />
        <Path
            d="M16.5 14.4375L12 18.5625L7.5 14.4375"
            stroke={color}
            strokeWidth={2}
            strokeLinecap="round"
        />
    </Svg>
);
