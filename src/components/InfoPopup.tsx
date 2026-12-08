import { lightColors } from '@/src/theme/colors';
import {
    Dimensions,
    Modal,
    Pressable,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { fontFamily } from '@/src/theme/fonts';

interface InfoPopupProps {
    visible: boolean;
    infoText: string;
    onClose: () => void;
}

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

export const InfoPopup = ({ visible, infoText, onClose }: InfoPopupProps) => {
    return (
        <Modal visible={visible} transparent={true} animationType="fade" onRequestClose={onClose}>
            <Pressable style={styles.overlay} onPress={onClose}>
                <View style={styles.container}>
                    <Pressable onPress={() => {}} style={styles.popup}>
                        {/* Popup content */}
                        <View style={styles.content}>
                            <Text style={styles.infoText}>{infoText}</Text>
                        </View>

                        {/* Separator line */}
                        <View style={styles.separator} />

                        {/* OK button */}
                        <View style={styles.footer}>
                            <TouchableOpacity onPress={onClose} style={styles.okButton}>
                                <Text style={styles.okButtonText}>OK</Text>
                            </TouchableOpacity>
                        </View>
                    </Pressable>
                </View>
            </Pressable>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    container: {
        width: screenWidth * 0.85,
        maxWidth: 400,
        maxHeight: screenHeight * 0.7,
    },
    popup: {
        backgroundColor: lightColors.white,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.25,
        shadowRadius: 8,
        elevation: 8,
    },
    content: {
        paddingHorizontal: 24,
        paddingVertical: 24,
    },
    infoText: {
        fontFamily: fontFamily.medium,
        fontSize: 16,
        lineHeight: 24,
        color: '#333',
        textAlign: 'center',
        fontWeight: 'bold',
    },
    separator: {
        height: 1,
        backgroundColor: '#e0e0e0',
        marginHorizontal: 0,
    },
    footer: {
        paddingHorizontal: 20,
    },
    okButton: {
        backgroundColor: 'transparent',
        paddingVertical: 8,
        alignItems: 'center',
    },
    okButtonText: {
        fontFamily: fontFamily.medium,
        fontSize: 16,
        color: lightColors.primary,
        fontWeight: '600',
    },
});
