import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { StyleSheet, View } from 'react-native';
// import { AppRootShema } from '@/schemas/appRouterShemas';
import NavigableItem from '@/src/components/NavigatableItem';

interface NavigableSection {
  id: number;
  title: string;
  route: keyof any;
  params?: any;
}

interface NavigableItemListProps {
  sections: NavigableSection[];
}

//TODO: WHAT IS THIS?? HOW IS THIS DIFFERENT FRON ACCORDION LIST??
const NavigableItemList = ({ sections }: NavigableItemListProps) => {
  const navigation = useNavigation<NativeStackNavigationProp<any>>();

  const handleItemPress = (section: NavigableSection) => {
    if (section.route) {
      navigation.push(section.route as any, section.params);
    }
  };

  return (
    <View style={styles.container}>
      {sections.map((section) => (
        <NavigableItem
          key={section.id}
          title={section.title}
          onPress={() => handleItemPress(section)}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: -16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.15)',
    backgroundColor: '#fff',
  }
});

export default NavigableItemList; 