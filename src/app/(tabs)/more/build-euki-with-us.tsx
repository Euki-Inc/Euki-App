import { BuildEukiIllustration } from '@/src/assets/images/svg/BuildEukiIllustration';
import { Text } from '@/src/components/CustomText';
import { Button } from '@/src/components/design-system/Button';
import { HeaderLayout } from '@/src/components/layout/HeaderLayout';
import { useExternalLink } from '@/src/components/more/ExternalLinkConfirmation';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, lineHeight } from '@/src/theme/fonts';
import { spacing } from '@/src/theme/spacing';
import { getTranslation } from '@/src/translations/getTranslation';
import { ScrollView, StyleSheet, View } from 'react-native';

const UAT_URL = 'https://eukiapp.org/useradvisoryteam';

const BuildEukiWithUsScreen = () => {
  const { openUrl, ExternalLinkPopup } = useExternalLink();

  return (
    <HeaderLayout title={getTranslation('More-AboutEuki-BuildEuki_Label')} backButton>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.illustrationContainer}>
          <BuildEukiIllustration size={345} />
        </View>

        {getTranslation('More-AboutEuki-BuildEuki_Content')
          .split(/\n\n+/)
          .map((paragraph) => paragraph.trim())
          .filter(Boolean)
          .map((paragraph, index) => (
            <Text key={index} style={styles.body}>
              {paragraph}
            </Text>
          ))}

        <Button
          label={getTranslation('More-AboutEuki-BuildEuki_ApplyButton')}
          onPress={() => openUrl(UAT_URL)}
          style={styles.applyButton}
        />
      </ScrollView>

      <ExternalLinkPopup />
    </HeaderLayout>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing['4xl'],
  },
  illustrationContainer: {
    alignItems: 'center',
    marginTop: spacing.lg,
    marginBottom: spacing['2xl'],
  },
  body: {
    fontSize: fontSize.md,
    fontFamily: fontFamily.regular,
    color: lightColors.black,
    lineHeight: lineHeight.md,
    marginBottom: spacing.lg,
  },
  applyButton: {
    alignSelf: 'stretch',
    marginHorizontal: 0,
  },
});

export default BuildEukiWithUsScreen;
