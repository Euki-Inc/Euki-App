import { NextIcon } from '@/src/assets/images/svg/NextIcon';
import { lightColors } from '@/src/theme/colors';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from './CustomText';
import { fontFamily } from '@/src/theme/fonts';

interface NavigableItemProps {
  title: string;
  onPress: () => void;
}

const NavigableItem = ({ title, onPress }: NavigableItemProps) => {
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
        <NextIcon size={16} color={lightColors.primary} />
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
    borderTopWidth: 1,
    borderTopColor: lightColors.primaryLighter,
    backgroundColor: '#fff',
  },
  itemContent: {
    flex: 1,
    justifyContent: 'center',
  },
  itemTitle: {
    fontFamily: fontFamily.medium,
    fontWeight: '500',
    fontSize: 16,
    lineHeight: 24,
    color: '#45359D',
    marginRight: 16,
  },
});

export default NavigableItem; 