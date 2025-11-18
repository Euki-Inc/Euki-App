import { HummIcon } from '@/src/assets/images/svg/HummIcon';
import { Text } from '@/src/components/CustomText';
import ModalComponent from '@/src/components/Modal';
import Colors from '@/src/components/styles/colors';
import en from '@/src/translations/en.json';
import es from '@/src/translations/es.json';
import { getLocales } from 'expo-localization';
import { I18n } from 'i18n-js';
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
  const i18n = new I18n({ en, es });
  i18n.locale = getLocales()[0].languageCode || 'en';
  return (
    <ModalComponent isVisible={isVisible} hideCloseButton>
      <View style={styles.content}>
        <HummIcon 
          width={95.13}
          height={45.87}
        />
        
        <Text style={styles.message}>
          {i18n.t('error_loading_results')}
        </Text>

        <View style={styles.buttonContainer}>
          <Pressable 
            style={styles.button} 
            onPress={onRetry}
          >
            <Text style={[styles.buttonText, styles.retryText]}>
              {i18n.t('retry')}
            </Text>
          </Pressable>
          
          <Pressable 
            style={styles.button}
            onPress={onReset}
          >
            <Text style={[styles.buttonText, styles.resetText]}>
              {i18n.t('reset')}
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