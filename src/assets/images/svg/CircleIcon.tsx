import Svg, { Circle } from 'react-native-svg';

export type CircleIconProps = {
    /** Primary ring / fill color (e.g. section accent). */
    accentColor: string;
    size?: number;
    /** Solid fill when the category has tracked data. */
    filled?: boolean;
};

/** Circle sits in a 24×24 artboard; r=9 + strokeWidth 2 matches outer radius 10. */
const RING_RADIUS = 9;
const SOLID_RADIUS = 10;

export const CircleIcon = ({
    accentColor,
    size = 24,
    filled = false,
}: CircleIconProps) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        {filled ? (
            <Circle cx={12} cy={12} r={SOLID_RADIUS} fill={accentColor} />
        ) : (
            <Circle
                cx={12}
                cy={12}
                r={RING_RADIUS}
                stroke={accentColor}
                strokeWidth={2}
                fill="none"
            />
        )}
    </Svg>
);
