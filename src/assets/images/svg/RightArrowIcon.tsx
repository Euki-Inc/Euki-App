import { lightColors } from '@/src/theme/colors';
import Svg, { Path, SvgProps } from 'react-native-svg';

export type RightArrowIconProps = SvgProps & {
    size?: number;
    color?: string;
};

export const RightArrowIcon = ({
    size = 24,
    color = lightColors.primaryDarker,
    ...props
}: RightArrowIconProps) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...props}>
        <Path
            d="M8.81723 4.82517L17.0667 12.0411L8.88236 19.1428"
            stroke={color}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);
