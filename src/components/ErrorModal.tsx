import { HummIcon } from '@/src/assets/images/svg/HummIcon';
import { Text } from '@/src/components/CustomText';
import ModalComponent from '@/src/components/Modal';
import Colors from '@/src/components/styles/colors';
import { getTranslation } from '@/src/translations/getTranslation';
import { FC } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

type ErrorModalProps = {
  isVisible: boolean;
  onRetry: () => void;
  onReset: () => void;
};

const ErrorModal: FC<ErrorModalProps> = ({
  isVisible,
  onRetry,
  onReset,
}) => {
  return (
    <ModalComponent isVisible={isVisible} hideCloseButton>
      <View style={styles.content}>
        <HummIcon 
          width={95.13}
          height={45.87}
        />
        
        <Text style={styles.message}>
          {getTranslation('Info-Abortion-CareNav_ErrorText')}
        </Text>

        <View style={styles.buttonContainer}>
          <Pressable 
            style={styles.button} 
            onPress={onRetry}
          >
            <Text style={[styles.buttonText, styles.retryText]}>
              {getTranslation('retry')}
            </Text>
          </Pressable>
          
          <Pressable 
            style={styles.button}
            onPress={onReset}
          >
            <Text style={[styles.buttonText, styles.resetText]}>
              {getTranslation('reset')}
            </Text>
          </Pressable>
        </View>
      </View>
    </ModalComponent>
  );
};

const styles = StyleSheet.create({
  content: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  message: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
    textAlign: 'left',
    color: '#000000',
  },
  buttonContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  button: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 24,
  },
  retryText: {
    color: Colors.light.primary,
  },
  resetText: {
    color: Colors.light.primary,
  }
});

export default ErrorModal; 