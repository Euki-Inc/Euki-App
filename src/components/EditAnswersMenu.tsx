import { Text } from '@/src/components/CustomText';
import { lightColors } from '@/src/theme/colors';
import { getTranslation } from '@/src/translations/getTranslation';
import { FC } from 'react';
import { StyleSheet, View } from 'react-native';
import SelectDropdown from 'react-native-select-dropdown';

type EditAnswersMenuProps = {
  onSelect: (selectedItem: string, index: number) => void;
};

const EditAnswersMenu: FC<EditAnswersMenuProps> = ({ onSelect }) => {
  const editOptions = [
    {
      title: getTranslation('nav_bar_edit_answers_update').toLocaleUpperCase(),
      key: 'UPDATE ANSWERS',
    },
    {
      title: getTranslation('nav_bar_edit_answers_delete').toLocaleUpperCase(),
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
            <Text fontVariant="medium" color={lightColors.black}>
              {getTranslation('nav_bar_edit_answers').toLocaleUpperCase()}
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
    backgroundColor: lightColors.white,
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
