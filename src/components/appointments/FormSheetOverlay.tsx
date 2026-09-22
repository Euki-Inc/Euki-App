/**
 * Full-screen dimmed host for appointment/reminder bottom sheets.
 * iOS: FullWindowOverlay so the shade covers header/tab bar.
 * Android: RN Modal.
 * Root always has an opaque dim + a full-screen Pressable so the shade
 * is visible and outside taps dismiss.
 */
import { type ReactNode } from 'react';
import {
    Modal,
    Platform,
    Pressable,
    StyleSheet,
    View,
    useWindowDimensions,
} from 'react-native';
import { FullWindowOverlay } from 'react-native-screens';

export type FormSheetOverlayProps = {
    visible: boolean;
    children: ReactNode;
    onRequestClose: () => void;
};

export const FormSheetOverlay = ({
    visible,
    children,
    onRequestClose,
}: FormSheetOverlayProps) => {
    const { width, height } = useWindowDimensions();

    if (!visible) return null;

    const content = (
        <View style={[styles.root, { width, height }]}>
            {/* Dim is on the root so it always paints even if Pressable layout fails. */}
            <Pressable
                style={styles.backdrop}
                onPress={onRequestClose}
                accessibilityRole="button"
                accessibilityLabel="Close"
            />
            <View style={styles.sheetHost} pointerEvents="box-none">
                {children}
            </View>
        </View>
    );

    if (Platform.OS === 'ios') {
        return <FullWindowOverlay>{content}</FullWindowOverlay>;
    }

    return (
        <Modal
            visible
            transparent
            animationType="fade"
            presentationStyle="overFullScreen"
            statusBarTranslucent
            onRequestClose={onRequestClose}
        >
            {content}
        </Modal>
    );
};

const styles = StyleSheet.create({
    root: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.45)',
    },
    backdrop: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
    sheetHost: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
});
