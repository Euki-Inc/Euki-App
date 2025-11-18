import { Text } from '@/src/components/CustomText';
import Colors from '@/src/components/styles/colors';
import { FC, ReactNode } from 'react';
import {
    Pressable,
    StyleSheet,
    TextStyle,
    View,
    ViewStyle,
} from 'react-native';

type RadioButtonsItem = {
  key: string;
  label: string | ReactNode;
  value: string;
};

type RadioButtonsProps = {
  options: RadioButtonsItem[];
  activeItem?: string;
  onSelectItem: (selectedItem: string) => void;
  containerStyle?: ViewStyle;
  itemStyle?: ViewStyle;
  textStyle?: TextStyle;
};

const RadioButtons: FC<RadioButtonsProps> = ({
  options,
  activeItem,
  onSelectItem,
  containerStyle,
  itemStyle,
  textStyle,
}) => {
  return (
    <View style={[styles.container, containerStyle]}>
      {options.map(option => {
        const isActive = activeItem === option.value;

        return (
          <Pressable
            key={option.key}
            onPress={() => onSelectItem(option.value)}
            style={[styles.item, itemStyle]}>
            <View style={[styles.radioOuter]}>
              {isActive && <View style={styles.radioInner} />}
            </View>
            {typeof option.label === 'string' ? (
              <Text className="flex-1" style={[textStyle]}>
                {option.label}
              </Text>
            ) : (
              option.label
            )}
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    gap: 16,
    marginVertical: 8,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  radioOuter: {
    alignItems: 'center',
    borderColor: Colors.light.primary,
    borderRadius: 9999,
    borderWidth: 1,
    height: 20,
    justifyContent: 'center',
    width: 20,
  },
  radioInner: {
    backgroundColor: Colors.light.primary,
    borderRadius: 9999,
    height: 16,
    width: 16,
  },
});

export default RadioButtons;
