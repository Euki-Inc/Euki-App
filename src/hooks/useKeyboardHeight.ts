import { useEffect, useState } from 'react';
import { Keyboard, Platform } from 'react-native';

/** Current keyboard height; 0 when the keyboard is hidden. */
export const useKeyboardHeight = (): number => {
    const [height, setHeight] = useState(0);

    useEffect(() => {
        const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
        const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

        const show = Keyboard.addListener(showEvent, (event) => {
            setHeight(event.endCoordinates.height);
        });
        const hide = Keyboard.addListener(hideEvent, () => {
            setHeight(0);
        });

        return () => {
            show.remove();
            hide.remove();
        };
    }, []);

    return height;
};
