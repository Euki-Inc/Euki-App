import { lightColors } from '@/src/theme/colors';
import Svg, { Path, SvgProps } from 'react-native-svg';

export type LeftArrowIconProps = SvgProps & {
    size?: number;
    color?: string;
};

export const LeftArrowIcon = ({
    size = 24,
    color = lightColors.primaryDarker,
    ...props
}: LeftArrowIconProps) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...props}>
        <Path
            d="M15.1828 19.1748L6.93328 11.9589L15.1176 4.8572"
            stroke={color}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);
