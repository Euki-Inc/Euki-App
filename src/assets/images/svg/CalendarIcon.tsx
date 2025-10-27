import { Path, Rect, Svg } from 'react-native-svg';

export const CalendarIcon = ({ isActive }: { isActive: boolean }) => {
    return (
        <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <Rect x="6" y="3" width="2" height="4" rx="1" fill={isActive ? '#018464' : '#39CD8E'} />
            <Rect
                x="16"
                y="3"
                width="2"
                height="4"
                rx="1"
                fill={isActive ? '#018464' : '#39CD8E'}
            />
            <Path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M4 5C3.44772 5 3 5.44772 3 6V19C3 19.5523 3.44772 20 4 20H20C20.5523 20 21 19.5523 21 19V6C21 5.44772 20.5523 5 20 5H4ZM5.99997 18C5.44769 18 4.99997 17.5523 4.99997 17V14V11C4.99997 10.4477 5.44769 10 5.99997 10H18C18.5523 10 19 10.4477 19 11V14V17C19 17.5523 18.5523 18 18 18H5.99997Z"
                fill={isActive ? '#018464' : '#39CD8E'}
            />
        </Svg>
    );
};
