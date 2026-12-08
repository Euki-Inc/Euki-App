import { SadFaceIllustration } from '@/src/assets/images/svg/SadFaceIllustration';
import { Text } from '@/src/components/CustomText';
import { Button } from '@/src/components/design-system/Button';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import { spacing } from '@/src/theme/spacing';
import { getTranslation } from '@/src/translations/getTranslation';
import { StyleSheet, View, type TextStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export interface PinSafetyScreenProps {
  safetyPin: string;
  onDismiss: () => void;
  /** Override copy (e.g. onboarding Lokalise keys). Defaults to More PIN settings strings. */
  title?: string;
  body?: string;
  buttonLabel?: string;
}


const PinSafetyScreen = ({
  safetyPin,
  onDismiss,
  title,
  body,
  buttonLabel,
}: PinSafetyScreenProps) => {
  return (
    <SafeAreaView style={styles.fullScreen} edges={['top', 'bottom']}>
      <View style={styles.centeredContent}>
        <SadFaceIllustration size={375} />

        <Text style={styles.title}>
          {title ?? getTranslation('More-Settings-PIN_SafetyScreenSectionHeader')}
        </Text>

        <View style={styles.safetyPinRow}>
          {safetyPin.split('').map((digit, i) => (
            <Text key={i} style={styles.safetyPinDigit}>
              {digit}
            </Text>
          ))}
        </View>

        <Text style={styles.body}>
          {body ?? getTranslation('More-Settings-PIN_SafetyScreenSectionText')}
        </Text>
      </View>
      <View style={styles.bottomButton}>
        <Button
          label={buttonLabel ?? getTranslation('got_it_button')}
          onPress={onDismiss}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  fullScreen: {
    flex: 1,
    backgroundColor: lightColors.white,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing['2xl'],
    paddingTop: spacing['4xl'],
    paddingBottom: spacing.lg,
  },
  centeredContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  title: {
    marginTop: 89,
    fontSize: 20,
    lineHeight: lineHeight.xl,
    fontFamily: fontFamily.semibold,
    fontWeight: fontWeight.semibold as TextStyle['fontWeight'],
    color: lightColors.black,
    alignSelf: 'stretch',
    textAlign: 'center',
  },
  body: {
    fontSize: fontSize.md,
    fontFamily: fontFamily.regular,
    color: lightColors.black,
    textAlign: 'left',
    lineHeight: lineHeight.md,
  },
  bottomButton: {
    width: '100%',
    alignItems: 'center',
    paddingBottom: spacing.lg,
  },
  safetyPinRow: {
    flexDirection: 'row',
    gap: spacing.xl,
    marginVertical: spacing.sm,
  },
  safetyPinDigit: {
    fontSize: fontSize['2xl'],
    lineHeight: lineHeight['2xl'],
    fontFamily: fontFamily.bold,
    fontWeight: fontWeight.bold as TextStyle['fontWeight'],
    color: lightColors.primary,
  },
});

export default PinSafetyScreen;
