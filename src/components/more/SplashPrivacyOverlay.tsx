import { lightColors } from '@/src/theme/colors';
import { Image, Modal, StyleSheet, View } from 'react-native';

/**
 * Full-screen splash shown while the app is inactive (app switcher / Control Center)
 * so PIN-protected content is not visible in the system UI.
 * Uses Modal so it also covers in-app Modals (e.g. pin-settings flows).
 */
const SplashPrivacyOverlay = () => {
  return (
    <Modal visible animationType="none" presentationStyle="fullScreen" statusBarTranslucent>
      <View style={styles.overlay}>
        <Image
          source={require('@/src/assets/images/splash.png')}
          style={styles.image}
          resizeMode="cover"
        />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: lightColors.gray1,
  },
  image: {
    width: '100%',
    height: '100%',
  },
});

export default SplashPrivacyOverlay;
