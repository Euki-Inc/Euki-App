import { Text } from '@/src/components/CustomText';
import { lightColors } from '@/src/theme/colors';
import { getTranslation } from '@/src/translations/getTranslation';
import { StyleSheet, View } from 'react-native';

export interface CategoryTooltipProps {
  tooltipKey: string;
}

export const CategoryTooltip = ({ tooltipKey }: CategoryTooltipProps) => (
  <View
    style={styles.container}
    accessibilityRole="text"
    accessibilityLabel={getTranslation(tooltipKey)}>
    <Text size={14} lineHeight={20} color={lightColors.primaryDarker}>
      {getTranslation(tooltipKey)}
    </Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: lightColors.primaryLightest,
    borderColor: lightColors.primaryLighter,
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
});
