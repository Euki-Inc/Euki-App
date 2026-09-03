/**
 * EukiAlertDialog
 *
 * In-app notification dialog shown when a notification fires while the app
 * is in the foreground. Matches the design: "You have an alert from Euki."
 * with Dismiss and View buttons.
 */
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import React from 'react';
import { Modal, Pressable, StyleSheet, Text, TextStyle, View } from 'react-native';

export type EukiAlertDialogProps = {
    visible: boolean;
    onDismiss: () => void;
    onView: () => void;
};

export const EukiAlertDialog: React.FC<EukiAlertDialogProps> = ({
    visible,
    onDismiss,
    onView,
}) => {
    return (
        <Modal visible={visible} transparent animationType="fade" onRequestClose={onDismiss}>
            <View style={styles.backdrop}>
                <View style={styles.dialog}>
                    <Text style={styles.message}>You have an alert from Euki.</Text>
                    <View style={styles.divider} />
                    <View style={styles.buttons}>
                        <Pressable style={styles.btn} onPress={onDismiss}>
                            <Text style={styles.dismissText}>Dismiss</Text>
                        </Pressable>
                        <View style={styles.btnDivider} />
                        <Pressable style={styles.btn} onPress={onView}>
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
        paddingHorizontal: 40,
    },
    dialog: {
        backgroundColor: lightColors.white,
        borderRadius: 14,
        overflow: 'hidden',
        minWidth: 270,
    },
    message: {
        fontSize: fontSize.md,
        fontFamily: fontFamily.regular,
        fontWeight: fontWeight.regular as TextStyle['fontWeight'],
        lineHeight: lineHeight.md,
        color: lightColors.black,
        textAlign: 'center',
        paddingHorizontal: 20,
        paddingVertical: 20,
    },
    divider: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: lightColors.gray,
    },
    buttons: {
        flexDirection: 'row',
    },
    btn: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    btnDivider: {
        width: StyleSheet.hairlineWidth,
        backgroundColor: lightColors.gray,
    },
    dismissText: {
        fontSize: fontSize.md,
        fontFamily: fontFamily.regular,
        color: lightColors.primary,
    },
    viewText: {
        fontSize: fontSize.md,
        fontFamily: fontFamily.semibold,
        fontWeight: fontWeight.semibold as TextStyle['fontWeight'],
        color: lightColors.primary,
    },
});
