import { Icon } from '@/src/components/Icons';
import ModalComponent from '@/src/components/Modal';
import Colors from '@/src/components/styles/colors';
import * as en from '@/src/lib/lang/en.json';
import * as es from '@/src/lib/lang/es.json';
import { getLocales } from 'expo-localization';
import { I18n } from 'i18n-js';
import React, { FC, useState } from 'react';
import {
    Alert,
    Linking,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

type AdviceOverlayProps = {
  isVisible: boolean;
  onClose: () => void;
  htmlContent: string; // Contenido HTML a procesar
  showCheckbox?: boolean;
  onCheckboxToggle?: (checked: boolean) => void;
  primaryAction: {
    label: string;
    onPress: () => void;
  };
};

const OverlayReadMore: FC<AdviceOverlayProps> = ({
  isVisible,
  onClose,
  htmlContent,
  showCheckbox = false,
  onCheckboxToggle,
  primaryAction,
}) => {
  const [isChecked, setIsChecked] = useState(false);

  const handleCheckboxToggle = () => {
    const newCheckedState = !isChecked;
    setIsChecked(newCheckedState);
    if (onCheckboxToggle) {
      onCheckboxToggle(newCheckedState);
    }
  };

  const i18n = new I18n({ en, es });
  i18n.locale = getLocales()[0].languageCode || 'en';               

  const processHtmlContent = (html: string) => {
    const parts = html.split('\n\n'); // Divide por secciones
    const [headerText, titleText, ...linkSections] = parts;

    const links = linkSections.map(section => {
      const match = section.match(/<a href='(.*?)'>(.*?)<\/a>(.*)/); // Detecta href, texto del enlace y texto restante
      if (match) {
        return {
          href: match[1],
          linkText: match[2],
          remainingText: match[3]?.trim(),
        };
      }
      return { href: '', linkText: '', remainingText: section };
    });

    return { headerText, titleText, links };
  };

  const renderLinkText = (text: string) => {
    const parts = text.split(/(Use|Usa)/);

    console.log('parts', parts);

    return (
      <Text>
        {parts.map((part, index) => {
          if (part === 'Use' || part === 'Usa') {
            return (
              <Text key={index} style={styles.useLinkText}>
                {part + ' '}
              </Text>
            );
          }
          return (
            <Text key={index} style={styles.linkText}>
              {part.trim()}
            </Text>
          );
        })}
      </Text>
    );
  };

  const { headerText, titleText, links } = processHtmlContent(htmlContent);

  const openLink = (url: string) => {
    Linking.openURL(url).catch(err => {
      console.error('Error opening link: ', err);
      Alert.alert('Error', 'Unable to open the link.');
    });
  };

  return (
    <ModalComponent onClose={onClose} isVisible={isVisible}>
      <View style={styles.modalContent}>
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
          horizontal={false} // Desactiva el scroll horizontal
        >
          {/* Header Text */}
          <Text style={styles.headerText}>{headerText}</Text>

          {/* Title Text */}
          <Text style={styles.titleText}>{titleText}</Text>

          {/* Render Links */}
          <View style={styles.linksContainer}>
            {links.map((link, index) => (
              <View key={index} style={styles.linkItem}>
                <Text style={styles.bullet}>{'\u2022'}</Text>
                <Text style={styles.normalText}>
                  <Text
                    style={[styles.linkText, { textDecorationLine: 'none' }]}
                    onPress={() => openLink(link.href)}>
                    {renderLinkText(link.linkText)}
                  </Text>{' '}
                  {link.remainingText}
                </Text>
              </View>
            ))}
          </View>
        </ScrollView>

        {/* Checkbox */}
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
              { i18n.t('dont_show_button')}
            </Text>
          </Pressable>
        )}

        {/* Single Centered Action */}
        <View style={styles.singleActionContainer}>
          <Pressable onPress={primaryAction.onPress}>
            <Text style={styles.textButton}>{primaryAction.label}</Text>
          </Pressable>
        </View>
      </View>
    </ModalComponent>
  );
};

const styles = StyleSheet.create({
  modalContent: {
    maxHeight: '100%',
    width: '100%',
    paddingVertical: 0,
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 0,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: 10,
  },
  headerText: {
    fontSize: 16,
    color: Colors.Gray2,
    lineHeight: 26,
    marginBottom: 10,
  },
  titleText: {
    fontSize: 16,
    color: Colors.Gray2,
    marginBottom: 15,
    marginTop: 10,
  },
  normalText: {
    fontSize: 16,
    color: Colors.Gray2,
    lineHeight: 24,
    marginBottom: 10,
  },
  linksContainer: {
    width: '100%',
    paddingHorizontal: 5,
  },
  linkText: {
    color: Colors.Gray2,
    textDecorationLine: 'underline',
    textDecorationStyle: 'solid', // Asegura subrayado uniforme
  },
  noUnderline: {
    color: Colors.Gray2,
    textDecorationLine: 'none',
  },
  linkItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 5,
  },
  bullet: {
    fontSize: 16,
    color: Colors.Gray2,
    marginRight: 8,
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
  singleActionContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
  },
  textButton: {
    color: Colors.light.primary,
    fontSize: 16,
    fontWeight: '500',
    paddingHorizontal: 20,
  },
  useLinkText: {
    color: Colors.Gray2,
    textDecorationLine: 'none',
  },
});

export default OverlayReadMore;
