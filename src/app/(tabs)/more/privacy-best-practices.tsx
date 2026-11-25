import { PrivacyIllustration } from '@/src/assets/images/svg/PrivacyIllustration';
import { Text } from '@/src/components/CustomText';
import { HeaderLayout } from '@/src/components/layout/HeaderLayout';
import SimpleAccordionSection from '@/src/components/more/SimpleAccordionSection';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, lineHeight } from '@/src/theme/fonts';
import { spacing } from '@/src/theme/spacing';
import { getTranslation } from '@/src/translations/getTranslation';
import { ScrollView, StyleSheet, View } from 'react-native';

const PrivacyBestPracticesScreen = () => {
  return (
    <HeaderLayout title={getTranslation('Info-Privacy_PrivacyHeader')} backButton>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.illustrationContainer}>
          <PrivacyIllustration size={343} />
        </View>

        <Text style={styles.intro}>
          {getTranslation('Info-Privacy_PrivacyBestPracticesContent')}
        </Text>

        <View style={styles.accordionContainer}>
          <SimpleAccordionSection title={getTranslation('Info-Privacy-Accordions_PrivateMessagesTitle')}>
            <Text style={styles.sectionBody}>
              {getTranslation('Info-Privacy-Accordions_PrivateMessagesContent')}
            </Text>
          </SimpleAccordionSection>

          <SimpleAccordionSection title={getTranslation('Info-Privacy-Accordions_InternetSearchHistoryTitle')}>
            <Text style={styles.sectionBody}>
              {getTranslation('Info-Privacy-Accordions_InternetSearchHistoryContent')}
            </Text>
          </SimpleAccordionSection>

          <SimpleAccordionSection title={getTranslation('Info-Privacy-Accordions_PaymentHistoryTitle')}>
            <Text style={styles.sectionBody}>
              {getTranslation('Info-Privacy-Accordions_PaymentHistoryContent')}
            </Text>
          </SimpleAccordionSection>

          <SimpleAccordionSection title={getTranslation('Info-Privacy-Accordions_LocationDataAdTrackingTitle')}>
            <Text style={styles.sectionBody}>
              {getTranslation('Info-Privacy-Accordions_LocationDataAdTrackingContent')}
            </Text>
          </SimpleAccordionSection>

          <SimpleAccordionSection title={getTranslation('Info-Privacy-Accordions_ResourcesTitle')}>
            <Text style={styles.sectionBody}>
              {getTranslation('Info-Privacy-Accordions_ResourcesContent')}
            </Text>
          </SimpleAccordionSection>
        </View>
      </ScrollView>
    </HeaderLayout>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingBottom: spacing['4xl'],
  },
  illustrationContainer: {
    alignItems: 'center',
    marginTop: spacing.lg,
    marginBottom: spacing['2xl'],
  },
  intro: {
    fontSize: fontSize.md,
    fontFamily: fontFamily.regular,
    color: lightColors.black,
    lineHeight: lineHeight.md,
    marginBottom: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  accordionContainer: {
    marginTop: spacing.sm,
  },
  sectionBody: {
    fontSize: fontSize.sm,
    fontFamily: fontFamily.regular,
    color: lightColors.black,
    lineHeight: lineHeight.md,
  },
});

export default PrivacyBestPracticesScreen;
