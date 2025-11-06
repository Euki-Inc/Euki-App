import { Icon } from '@/src/components/Icons';
import { IconPaths } from '@/src/constants/iconPaths';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from './CustomText';

interface NavigableItemProps {
  title: string;
  onPress: () => void;
}

const NavigableItem = ({ title, onPress }: NavigableItemProps) => {
  console.log("NavigableItem ", title)
  return (
    <View>
      <Pressable
        style={styles.item}
        onPress={onPress}
      >
        <View style={styles.itemContent}>
          <Text style={styles.itemTitle} numberOfLines={2}>
            {title}
          </Text>
        </View>
        <Icon 
          path={IconPaths.next}
          size={20} 
          color="#4A3880"
        />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    minHeight: 80,
    borderBottomWidth: 0.4,
    borderBottomColor: '#000000',
    borderTopWidth: 0.4,
    borderTopColor: '#000000',
    backgroundColor: '#fff',
  },
  itemContent: {
    flex: 1,
    justifyContent: 'center',
  },
  itemTitle: {
    fontFamily: 'SFProText-Medium',
    fontWeight: '500',
    fontSize: 16,
    lineHeight: 24,
    color: '#45359D',
    marginRight: 16,
  },
});

export default NavigableItem; 