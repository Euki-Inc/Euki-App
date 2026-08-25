import { Icon } from '@/src/components/Icons';
import { lightColors } from '@/src/theme/colors';
import { FC } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';

type ModalProps = {
  children?: React.ReactNode;
  isVisible?: boolean;
  onClose?: () => void;
  hideCloseButton?: boolean;
};

const ModalComponent: FC<ModalProps> = ({
  children,
  isVisible = false,
  onClose,
  hideCloseButton = false,
}) => {
  const handleOnClose = (): void => {
    console.log('handleOnClose');
    if (onClose) {
      onClose();
    }
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={isVisible}
      onRequestClose={handleOnClose}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          {!hideCloseButton && (
            <Pressable style={[styles.closeButton]} onPress={handleOnClose}>
              <Icon color={lightColors.primary} size={20} name="close-x" />
            </Pressable>
          )}
          {children}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    paddingHorizontal: 45,
    paddingVertical: 100,

    position: 'relative',
    flex: 1,
    justifyContent: 'center',
    padding: 30,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalView: {
    padding: 35,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    backgroundColor: lightColors.white,
  },
  closeButton: {
    padding: 5,
    position: 'absolute',
    right: 5,
    top: 5,
  },
});

export default ModalComponent;
