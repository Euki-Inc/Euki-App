import { Text } from '@/src/components/CustomText';
import { lightColors } from '@/src/theme/colors';
import { StyleSheet, View } from 'react-native';

/**
 * Shown in settings combination C (Track period OFF) instead of the next-cycle banner.
 *
 * NOTE: The Lokalise key for this string does not yet exist.
 * Flagging: the copy "You can access insights once you toggle on 'Track Period'
 * on the More page under Cycle Settings." has no assigned Lokalise key.
 * CC should create one and replace the hard-coded string below.
 */
export const TrackPeriodOffBanner = () => (
  <View style={styles.container}>
    <Text size={15} color={lightColors.black} style={styles.text}>
      {/* TODO: Replace with getTranslation(<Lokalise key>) once CC creates the key. */}
      {"You can access insights once you toggle on \"Track Period\" on the More page under Cycle Settings."}
    </Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: lightColors.bleedingPredictedColor,
    borderRadius: 8,
    padding: 16,
    backgroundColor: lightColors.white,
    marginHorizontal: 16,
    marginBottom: 12,
  },
  text: {
    lineHeight: 22,
  },
});
