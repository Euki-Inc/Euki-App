import Colors from '@/src/components/styles/colors';
import React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

interface IconProps extends SvgProps {
    path: string;
    size?: number;
    color?: string;
    fill?: string;
}

export const Icon: React.FC<IconProps> = ({
    path,
    size = 24,
    color = Colors.light.primary,
    fill = 'none',
    ...props
}) => {
    return (
        <Svg width={size} height={size} viewBox="0 0 24 24" {...props}>
            <Path
                d={path}
                stroke={color}
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill={fill}
            />
        </Svg>
    );
};
