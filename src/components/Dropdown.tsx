import { convertToSentence } from '@/src/utils/stringHelpers';
import { FC } from 'react';
import { StyleSheet, View } from 'react-native';
import SelectDropdown from 'react-native-select-dropdown';

import { Text } from '@/src/components/CustomText';
import { Icon } from '@/src/components/Icons';
import { lightColors } from '@/src/theme/colors';

export type DropdownSchema = {
  label: string;
  value: string;
};

type DropdownProps = {
  placeholder?: string;
  options: DropdownSchema[];
  defaultValue?: DropdownSchema;
  onChange?: (value: DropdownSchema, index: number) => void;
  isDisabled?: boolean;
};

export const DropdownComponent: FC<DropdownProps> = ({
  placeholder = 'Select',
  options = [],
  defaultValue = null,
  onChange,
  isDisabled = false,
}) => {
  const handleOnChange = (value: DropdownSchema, index: number) => {
    onChange && onChange(value, index);
  };
  return (
    options.length > 0 && (
      <View>
        <SelectDropdown
          disabled={isDisabled}
          defaultValue={defaultValue}
          data={options}
          onSelect={(selectedItem, index) => {
            handleOnChange(selectedItem, index);
          }}
          renderButton={(selectedItem, isOpened) => {
            return (
              <View
                style={[
                  styles.dropdownButtonStyle,
                  isDisabled && styles.dropdownButtonStyleDisabled,
                ]}>
                {selectedItem && (
                  <Icon
                    color={lightColors.primary}
                    size={18}
                    name={'checkmark'}
                    style={styles.dropdownButtonIconStyle}
                  />
                )}
                <Text style={styles.dropdownButtonTxtStyle}>
                  {(selectedItem && convertToSentence(selectedItem.label)) ||
                    placeholder}
                </Text>
                <Icon
                  size={18}
                  color={lightColors.primary}
                  name={isOpened ? 'carrot-up' : 'carrot-down'}
                />
              </View>
            );
          }}
          renderItem={(item, index, isSelected) => {
            return (
              <View
                style={{
                  ...styles.dropdownItemStyle,
                  ...(isSelected && { backgroundColor: '#D2D9DF' }),
                }}>
                {isSelected && (
                  <View className="mr-4" style={styles.dropdonwIconStyle}>
                    <Icon
                      color={lightColors.primary}
                      size={16}
                      name="checkmark"
                    />
                  </View>
                )}
                <Text className="flex-1">{convertToSentence(item.label)}</Text>
              </View>
            );
          }}
          showsVerticalScrollIndicator={false}
          dropdownStyle={styles.dropdownMenuStyle}
        />
      </View>
    )
  );
};

const styles = StyleSheet.create({
  dropdownButtonStyle: {
    padding: 12,
    backgroundColor: `${lightColors.primary}1A`,
    borderWidth: 1,
    borderColor: lightColors.primary,
    borderRadius: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dropdownButtonStyleDisabled: {
    backgroundColor: `${lightColors.gray1}`,
    borderColor: lightColors.gray2,
    opacity: 0.5,
  },
  dropdownButtonTxtStyle: {
    flex: 1,
    fontWeight: '500',
  },
  dropdownButtonIconStyle: {
    marginRight: 8,
  },
  dropdownMenuStyle: {
    backgroundColor: '#E9ECEF',
    borderRadius: 8,
  },
  dropdownItemStyle: {
    width: '100%',
    flexDirection: 'row',
    paddingHorizontal: 12,
    alignItems: 'center',
    paddingVertical: 8,
  },
  dropdonwIconStyle: {
    marginRight: 8,
  },
});
