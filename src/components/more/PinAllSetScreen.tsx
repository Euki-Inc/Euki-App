import { LockIllustration } from '@/src/assets/images/svg/LockIllustration';
import { Text } from '@/src/components/CustomText';
import { Button } from '@/src/components/design-system/Button';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import { spacing } from '@/src/theme/spacing';
import { getTranslation } from '@/src/translations/getTranslation';
import { StyleSheet, View, type TextStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export interface PinAllSetScreenProps {
  onNext: () => void;
  /** Override copy (e.g. onboarding Lokalise keys). Defaults to More PIN settings strings. */
  title?: string;
  body?: string;
  buttonLabel?: string;
}


const PinAllSetScreen = ({
  onNext,
  title,
  body,
  buttonLabel,
}: PinAllSetScreenProps) => {
  return (
    <SafeAreaView style={styles.fullScreen} edges={['top', 'bottom']}>
      <View style={styles.centeredContent}>
        <LockIllustration size={375} />
        <Text style={styles.title}>
          {title ?? getTranslation('More-Settings-PIN_SectionHeaderAllSet')}
        </Text>
        <Text style={styles.body}>
          {body ?? getTranslation('More-Settings-PIN_SectionTextAllSet')}
        </Text>
      </View>
      <View style={styles.bottomButton}>
        <Button
          label={buttonLabel ?? getTranslation('next')}
          onPress={onNext}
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
    justifyContent: 'center',
    gap: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  title: {
    marginTop: 89,
    fontSize: fontSize.lgPlus,
    lineHeight: lineHeight.md,
    fontFamily: fontFamily.semibold,
    fontWeight: fontWeight.semibold as TextStyle['fontWeight'],
    color: lightColors.black,
    alignSelf: 'stretch',
    textAlign: 'left',
    paddingHorizontal: spacing.lg,
  },
  body: {
    fontSize: fontSize.md,
    fontFamily: fontFamily.regular,
    color: lightColors.black,
    textAlign: 'left',
    lineHeight: lineHeight.md,
    paddingHorizontal: spacing.lg,
  },
  bottomButton: {
    width: '100%',
    alignItems: 'center',
    paddingBottom: spacing.lg,
  },
});

export default PinAllSetScreen;
