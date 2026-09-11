/**
 * EukiAlertDialog
 *
 * In-app notification dialog shown when a notification fires while the app
 * is in the foreground. Matches the design: centered iOS-style alert with
 * Dismiss / View actions.
 */
import { fontFamily, fontWeight, lineHeight } from '@/src/theme/fonts';
import { Modal, Pressable, StyleSheet, Text, TextStyle, View } from 'react-native';

/** iOS system blue used by native alert action labels. */
const IOS_ALERT_BLUE = '#007AFF';

export type EukiAlertDialogProps = {
    visible: boolean;
    message: string;
    onDismiss: () => void;
    onView: () => void;
};

export const EukiAlertDialog = ({
    visible,
    message,
    onDismiss,
    onView,
}: EukiAlertDialogProps) => {
    return (
        <Modal visible={visible} transparent animationType="fade" onRequestClose={onDismiss}>
            <View style={styles.backdrop}>
                <View style={styles.dialog}>
                    <Text style={styles.message}>{message}</Text>
                    <View style={styles.divider} />
                    <View style={styles.buttons}>
                        <Pressable style={styles.btn} onPress={onDismiss} accessibilityRole="button">
                            <Text style={styles.dismissText}>Dismiss</Text>
                        </Pressable>
                        <View style={styles.btnDivider} />
                        <Pressable style={styles.btn} onPress={onView} accessibilityRole="button">
                            <Text style={styles.viewText}>View</Text>
                        </Pressable>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.35)',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 52,
    },
    dialog: {
        backgroundColor: 'rgba(242, 242, 247, 0.96)',
        borderRadius: 14,
        overflow: 'hidden',
        width: '100%',
        maxWidth: 270,
    },
    message: {
        fontSize: 17,
        fontFamily: fontFamily.regular,
        fontWeight: fontWeight.regular as TextStyle['fontWeight'],
        lineHeight: 22,
        color: '#000000',
        textAlign: 'center',
        paddingHorizontal: 16,
        paddingTop: 20,
        paddingBottom: 18,
    },
    divider: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: 'rgba(60, 60, 67, 0.36)',
    },
    buttons: {
        flexDirection: 'row',
        minHeight: 44,
    },
    btn: {
        flex: 1,
        paddingVertical: 11,
        alignItems: 'center',
        justifyContent: 'center',
    },
    btnDivider: {
        width: StyleSheet.hairlineWidth,
        backgroundColor: 'rgba(60, 60, 67, 0.36)',
    },
    dismissText: {
        fontSize: 17,
        fontFamily: fontFamily.regular,
        fontWeight: fontWeight.regular as TextStyle['fontWeight'],
        lineHeight: lineHeight.md,
        color: IOS_ALERT_BLUE,
    },
    viewText: {
        fontSize: 17,
        fontFamily: fontFamily.semibold,
        fontWeight: fontWeight.semibold as TextStyle['fontWeight'],
        lineHeight: lineHeight.md,
        color: IOS_ALERT_BLUE,
    },
});
