import { Text } from '@/src/components/CustomText';
import Colors from '@/src/components/styles/colors';
import en from '@/src/lib/lang/en.json';
import es from '@/src/lib/lang/es.json';
import { getLocales } from 'expo-localization';
import { I18n } from 'i18n-js';
import { FC } from 'react';
import { StyleSheet, View } from 'react-native';
import SelectDropdown from 'react-native-select-dropdown';

type EditAnswersMenuProps = {
  onSelect: (selectedItem: string, index: number) => void;
};

const EditAnswersMenu: FC<EditAnswersMenuProps> = ({ onSelect }) => {
  const i18n = new I18n({ en, es });
  i18n.locale = getLocales()[0].languageCode || 'en';
  const editOptions = [
    {
      title: i18n.t('nav_bar_edit_answers_update').toLocaleUpperCase(),
      key: 'UPDATE ANSWERS',
    },
    {
      title: i18n.t('nav_bar_edit_answers_delete').toLocaleUpperCase(),
      key: 'DELETE ANSWERS',
    },
  ];
  return (
    <SelectDropdown
      showsVerticalScrollIndicator={false}
      dropdownStyle={styles.dropdownMenuStyle}
      data={editOptions}
      onSelect={(selectedItem, index) => {
        onSelect(selectedItem.key, index);
      }}
      renderButton={() => {
        return (
          <View style={styles.dropdownButtonStyle}>
            <Text fontVariant="medium" color={Colors.black}>
              {i18n.t('nav_bar_edit_answers').toLocaleUpperCase()}
            </Text>
          </View>
        );
      }}
      renderItem={item => {
        return (
          <View
            style={{
              ...styles.dropdownItemStyle,
            }}>
            <Text size={12}>{item.title}</Text>
          </View>
        );
      }}
    />
  );
};

const styles = StyleSheet.create({
  dropdownButtonStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: 12,
  },
  dropdownMenuStyle: {
    marginLeft: 10,
  },
  dropdownItemStyle: {
    padding: 12,
  },
});

export default EditAnswersMenu;
