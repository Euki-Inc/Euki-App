import NavigableItem from '@/src/components/NavigatableItem';
import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

interface NavigableSection {
  id: number;
  title: string;
  route: keyof any;
  params?: any;
}

interface NavigableItemListProps {
  sections: NavigableSection[];
}

const NavigableItemList = ({ sections }: NavigableItemListProps) => {
  const handleItemPress = (section: NavigableSection) => {
    if (section.route) {
      console.log("COME HERE NAVIGATABLE ITEM LIST", section.route)
      router.push(section.route as any);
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