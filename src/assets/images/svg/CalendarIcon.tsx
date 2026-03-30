import { lightColors } from '@/src/theme/colors';
import { Line, Rect, Svg } from 'react-native-svg';

export const CalendarIcon = ({ isActive }: { isActive: boolean }) => {
    const color = isActive ? lightColors.secondary : lightColors.black;
    return (
        <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
            <Rect
                x={4}
                y={4.66663}
                width={16}
                height={15}
                rx={0.5}
                stroke={color}
                strokeWidth={2}
                fill="none"
            />
            <Rect x={3} y={5} width={18} height={4} fill={color} />
            <Line x1={7} y1={3} x2={7} y2={4} stroke={color} strokeWidth={2} strokeLinecap="round" />
            <Line x1={17} y1={3} x2={17} y2={4} stroke={color} strokeWidth={2} strokeLinecap="round" />
            <Rect x={16} y={12} width={2} height={2} rx={0.5} fill={color} />
            <Rect x={13} y={12} width={2} height={2} rx={0.5} fill={color} />
        </Svg>
    );
};
