import { lightColors } from '@/src/theme/colors';
import Svg, { Line, Path, Rect, SvgProps } from 'react-native-svg';

export type DeleteIconProps = SvgProps & {
    size?: number;
    color?: string;
};

export const DeleteIcon = ({
    size = 24,
    color = lightColors.white,
    ...props
}: DeleteIconProps) => (
    <Svg width={size} height={(size * 25) / 24} viewBox="0 0 24 25" fill="none" {...props}>
        <Path
            d="M6 7.5H20V22.5C20 23.6046 19.1046 24.5 18 24.5H8C6.89543 24.5 6 23.6046 6 22.5V7.5Z"
            stroke={color}
            strokeLinejoin="round"
        />
        <Rect
            width={18}
            height={4}
            rx={1}
            transform="matrix(1 0 0 -1 4 7.5)"
            stroke={color}
            strokeLinejoin="round"
        />
        <Path
            d="M10 3.5H16V1.5C16 0.947715 15.5523 0.5 15 0.5H11C10.4477 0.5 10 0.947715 10 1.5V3.5Z"
            stroke={color}
            strokeLinejoin="round"
        />
        <Line x1={10.5} y1={10.5} x2={10.5} y2={20.5} stroke={color} />
        <Line x1={15.5} y1={10.5} x2={15.5} y2={20.5} stroke={color} />
    </Svg>
);
