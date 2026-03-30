import { lightColors } from '@/src/theme/colors';
import { Path, Svg } from 'react-native-svg';

export const PrivacyIcon = ({ isActive }: { isActive: boolean }) => {
    const fill = isActive ? lightColors.secondary : lightColors.black;
    return (
        <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <Path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M17 8H18C19.1 8 20 8.9 20 10V20C20 21.1 19.1 22 18 22H6C4.9 22 4 21.1 4 20V10C4 8.9 4.9 8 6 8H7V6C7 3.24 9.24 1 12 1C14.76 1 17 3.24 17 6V8ZM12 2.9C10.29 2.9 8.9 4.29 8.9 6V8H15.1V6C15.1 4.29 13.71 2.9 12 2.9ZM14 14C14 12.8954 13.1046 12 12 12C10.8954 12 10 12.8954 10 14V16C10 17.1046 10.8954 18 12 18C13.1046 18 14 17.1046 14 16V14Z"
                fill={fill}
            />
        </Svg>
    );
};
