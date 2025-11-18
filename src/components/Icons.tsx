import Colors from '@/src/components/styles/colors';
import { IconPaths } from '@/src/constants/iconPaths';
import React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

interface IconProps extends SvgProps {
    path?: string;
    name?: keyof typeof IconPaths;
    size?: number;
    color?: string;
    fill?: string;
}

export const Icon: React.FC<IconProps> = ({
    path,
    name,
    size = 24,
    color = Colors.light.primary,
    fill = 'none',
    ...props
}) => {
    // Use path if provided, otherwise look up by name
    const iconPath = path || (name ? IconPaths[name] : null);
    
    if (!iconPath) {
        console.warn(`Icon: No path found for name "${name}" and no path prop provided`);
        return null;
    }

    return (
        <Svg width={size} height={size} viewBox="0 0 24 24" {...props}>
            <Path
                d={iconPath}
                stroke={color}
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill={fill}
            />
        </Svg>
    );
};
