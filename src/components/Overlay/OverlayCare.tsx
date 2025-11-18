import { Text } from '@/src/components/CustomText';
import { Icon } from '@/src/components/Icons';
import ModalComponent from '@/src/components/Modal';
import Colors from '@/src/components/styles/colors';
import * as en from '@/src/lib/lang/en.json';
import * as es from '@/src/lib/lang/es.json';
import { getLocales } from 'expo-localization';
import { I18n } from 'i18n-js';
import { FC, useState } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';

const ModalType = {
  MAP: 'MAP',
  CALL: 'CALL',
  BROWSE: 'BROWSE',
} as const;

type OverlayProps = {
  isVisible: boolean;
  onClose: () => void;
  modalType: (typeof ModalType)[keyof typeof ModalType];
  message: string;
  subMessage?: string;
  iconName?: string;
  primaryAction: {
    label: string;
    onPress: () => void;
  };
  secondaryAction?: {
    label: string;
    onPress: () => void;
  };
  showCheckbox?: boolean;
  onCheckboxToggle?: (checked: boolean) => void;
};

const OverlayCare: FC<OverlayProps> = ({
  isVisible,
  onClose,
  modalType,
  message,
  subMessage,
  iconName,
  primaryAction,
  secondaryAction,
  showCheckbox = false,
  onCheckboxToggle,
}) => {
  const [isChecked, setIsChecked] = useState(false);
  const i18n = new I18n({ en, es });
  i18n.locale = getLocales()[0].languageCode || 'en';

  const handleCheckboxToggle = () => {
    const newCheckedState = !isChecked;
    setIsChecked(newCheckedState);
    if (onCheckboxToggle) {
      onCheckboxToggle(newCheckedState);
    }
  };

  const isSingleAction = !secondaryAction;

  return (
    <ModalComponent onClose={onClose} isVisible={isVisible}>
      <View style={styles.container}>
        {iconName && (
          <Image
            source={
              modalType === ModalType.CALL
                ? require('@/src/assets/images/call-overlay-icon.png')
                : require('@/src/assets/images/overlay-icon.png')
            }
            style={styles.image}
          />
        )}

        <Text style={styles.message}>{message}</Text>

        {subMessage && <Text style={styles.subMessage}>{subMessage}</Text>}

        {showCheckbox && (
          <Pressable
            onPress={handleCheckboxToggle}
            style={styles.checkboxContainer}>
            <View
              style={[styles.checkbox, isChecked && styles.checkboxChecked]}>
              {isChecked && (
                <Icon
                  name="checkmark"
                  size={16}
                  color="white"
                  style={styles.checkmark}
                />
              )}
            </View>
            <Text style={styles.checkboxLabel}>
              {i18n.t('dont_show_button')}
            </Text>
          </Pressable>
        )}

        <View
          style={[
            styles.textButtonsContainer,
            isSingleAction && styles.singleActionContainer,
          ]}>
          {secondaryAction && (
            <Pressable onPress={secondaryAction.onPress}>
              <Text style={styles.textButton}>{secondaryAction.label}</Text>
            </Pressable>
          )}
          <Pressable onPress={primaryAction.onPress}>
            <Text style={styles.textButton}>{primaryAction.label}</Text>
          </Pressable>
        </View>
      </View>
    </ModalComponent>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 0,
    alignItems: 'flex-start',
    position: 'relative',
  },
  image: {
    alignSelf: 'center',
    width: 50,
    height: 50,
    marginTop: -20,
    marginBottom: 10,
  },
  message: {
    textAlign: 'left',
    color: Colors.Gray2,
    marginTop: 10,
    marginBottom: 20,
    fontSize: 16,
    width: '100%',
  },
  subMessage: {
    textAlign: 'left',
    color: Colors.Gray2,
    marginTop: 5,
    marginBottom: 10,
    fontSize: 16,
    width: '100%',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: Colors.light.primary,
    borderRadius: 3,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: Colors.light.primary,
  },
  checkmark: {
    alignSelf: 'center',
  },
  checkboxLabel: {
    fontSize: 14,
    color: Colors.Gray2,
  },
  textButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 15,
  },
  singleActionContainer: {
    justifyContent: 'center',
  },
  textButton: {
    color: Colors.light.primary,
    fontSize: 16,
    fontWeight: '500',
    paddingHorizontal: 20,
  },
});

export default OverlayCare;
