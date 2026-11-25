import { SadFaceIcon } from '@/src/assets/images/svg/SadFaceIllustration';
import { Text } from '@/src/components/CustomText';
import { Button } from '@/src/components/design-system/Button';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize } from '@/src/theme/fonts';
import { spacing } from '@/src/theme/spacing';
import { getTranslation } from '@/src/translations/getTranslation';
import { Modal, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export interface FakeErrorScreenProps {
  onDismiss: () => void;
}


const FakeErrorScreen = ({ onDismiss }: FakeErrorScreenProps) => {
  return (
    <Modal visible animationType="none" presentationStyle="fullScreen" statusBarTranslucent>
      <SafeAreaProvider style={styles.root}>
        <View style={styles.overlay}>
          <View style={styles.content}>
            <SadFaceIcon size={91} />
            <Text style={styles.title}>
              {getTranslation('fake_screen_title')}
            </Text>
            <Text style={styles.body}>{getTranslation('fake_screen_info')}</Text>
            <Button
              label={getTranslation('got_it_button').toLocaleUpperCase()}
              onPress={onDismiss}
            />
          </View>
        </View>
      </SafeAreaProvider>
    </Modal>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: lightColors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: spacing['3xl'],
    marginTop: 250,
    gap: spacing.lg,
  },
  title: {
    alignSelf: 'stretch',
    lineHeight: 24,
    fontSize: fontSize.xl,
    fontFamily: fontFamily.semibold,
    color: lightColors.black,
    textAlign: 'left',
    marginTop: 215,
  },
  body: {
    alignSelf: 'stretch',
    fontSize: fontSize.md,
    fontFamily: fontFamily.regular,
    color: lightColors.black,
    textAlign: 'left',
    marginBottom: 30,
  },
});

export default FakeErrorScreen;
