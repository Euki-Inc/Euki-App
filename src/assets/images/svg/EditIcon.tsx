import { lightColors } from '@/src/theme/colors';
import Svg, { Path, SvgProps } from 'react-native-svg';

const EDIT_PATH =
    'M13.2001 5.20001L16.4 2L22 7.60001L18.8 10.8M13.2001 5.20001L2.33137 16.0687M13.2001 5.20001L16 7.99999L18.8 10.8M18.8 10.8L7.93138 21.6686M2.33137 16.0687C2.1192 16.2808 2 16.5686 2 16.8687V22H7.13138C7.43144 22 7.7192 21.8809 7.93138 21.6686M2.33137 16.0687C2.33137 16.0687 4.18054 15.9987 4.72727 16.5455C5.27401 17.0922 5.63636 18.3636 5.63636 18.3636C5.63636 18.3636 6.90781 18.726 7.45455 19.2727C8.00128 19.8195 7.93138 21.6686 7.93138 21.6686';

export type EditIconProps = SvgProps & {
    size?: number;
    color?: string;
};

export const EditIcon = ({
    size = 24,
    color = lightColors.white,
    ...props
}: EditIconProps) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...props}>
        <Path
            d={EDIT_PATH}
            stroke={color}
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);
