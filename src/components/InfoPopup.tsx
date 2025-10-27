import Colors from '@/src/components/styles/colors';
import React from 'react';
import {
    Dimensions,
    Modal,
    Pressable,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

interface InfoPopupProps {
    visible: boolean;
    infoText: string;
    onClose: () => void;
}

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

export const InfoPopup: React.FC<InfoPopupProps> = ({ visible, infoText, onClose }) => {
    return (
        <Modal visible={visible} transparent={true} animationType="fade" onRequestClose={onClose}>
            <Pressable style={styles.overlay} onPress={onClose}>
                <View style={styles.container}>
                    <Pressable onPress={() => {}} style={styles.popup}>
                        {/* Contenido del popup */}
                        <View style={styles.content}>
                            <Text style={styles.infoText}>{infoText}</Text>
                        </View>

                        {/* Línea separadora */}
                        <View style={styles.separator} />

                        {/* Botón OK */}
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
        backgroundColor: Colors.white,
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
        fontFamily: 'SFProText-Medium',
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
        fontFamily: 'SFProText-Medium',
        fontSize: 16,
        color: Colors.light.primary,
        fontWeight: '600',
    },
});
