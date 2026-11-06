import { NotYetTrackedIcon } from '@/src/assets/images/svg/track/NotYetTrackedIcon';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import { StyleSheet, TextStyle, View } from 'react-native';
import { getTranslation } from '../translations/getTranslation';


export const NotYetTrackedEmptyState = () => {
  return (
    <View style={styles.root} accessibilityLabel={getTranslation('Home_YouHaventTracked')}>
      <View style={styles.top}>
        <View style={[styles.iconWrap, styles.iconTilt]}>
          <NotYetTrackedIcon size={120} />
        </View>
      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    paddingTop: 12,
    paddingHorizontal: 24,
  },
  top: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
  },
  message: {
    color: lightColors.black,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.md,
    fontWeight: fontWeight.mediumPlus as TextStyle['fontWeight'],
    lineHeight: lineHeight.md,
    textAlign: 'center',
  },
  iconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconTilt: {
    transform: [{ rotate: '-38deg' }],
  },
});

