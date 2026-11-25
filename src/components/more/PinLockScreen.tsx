import PinKeypadView from '@/src/components/more/PinKeypadView';
import { lightColors } from '@/src/theme/colors';
import { getTranslation } from '@/src/translations/getTranslation';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export interface PinLockScreenProps {
  errorMessage?: string;
  onSubmit: (pin: string) => void;
  onDismissError?: () => void;
}

/**
 * Full-screen PIN lock overlay shown whenever a PIN is set and the app is opened
 * or returns from background / app switcher (spec 4.3.6).
 * Absolute View (not RN Modal) so it paints reliably on cold start after splash hide.
 */
const PinLockScreen = ({
  errorMessage,
  onSubmit,
  onDismissError,
}: PinLockScreenProps) => {
  return (
    <SafeAreaProvider style={styles.root}>
      <View style={styles.overlay}>
        <PinKeypadView
          title={getTranslation('enter_code')}
          errorMessage={errorMessage}
          buttonLabel={getTranslation('Global_Enter')}
          onSubmit={onSubmit}
          onDismissError={onDismissError}
          showLastDigit={false}
        />
      </View>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFill,
    zIndex: 1000,
    elevation: 1000,
  },
  overlay: {
    flex: 1,
    backgroundColor: lightColors.white,
  },
});

export default PinLockScreen;
