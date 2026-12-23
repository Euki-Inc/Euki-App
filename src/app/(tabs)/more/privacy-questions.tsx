import { PrivacyQuestionsIllustration } from '@/src/assets/images/svg/PrivacyQuestionsIllustration';
import { Text } from '@/src/components/CustomText';
import { HeaderLayout } from '@/src/components/layout/HeaderLayout';
import SimpleAccordionSection from '@/src/components/more/SimpleAccordionSection';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, lineHeight } from '@/src/theme/fonts';
import { spacing } from '@/src/theme/spacing';
import { getTranslation } from '@/src/translations/getTranslation';
import { ScrollView, StyleSheet, View } from 'react-native';

const PrivacyQuestionsScreen = () => {
  return (
    <HeaderLayout title={getTranslation('More-AboutEuki-Privacy_FAQs')} backButton>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.illustrationContainer}>
          <PrivacyQuestionsIllustration size={343} />
        </View>

        <View style={styles.accordionContainer}>
          <SimpleAccordionSection title={getTranslation('More-AboutEuki-Privacy_FAQsSubaccordion1')}>
            <Text style={styles.sectionBody}>
              {getTranslation('More-AboutEuki-Privacy_FAQsSubaccordion1Content')}
            </Text>
          </SimpleAccordionSection>

          <SimpleAccordionSection title={getTranslation('More-AboutEuki-Privacy_FAQsSubaccordion2')}>
            <Text style={styles.sectionBody}>
              {getTranslation('More-AboutEuki-Privacy_FAQsSubaccordion2Content')}
            </Text>
          </SimpleAccordionSection>

          <SimpleAccordionSection title={getTranslation('More-AboutEuki-Privacy_FAQsSubaccordion3')}>
            <Text style={styles.sectionBody}>
              {getTranslation('More-AboutEuki-Privacy_FAQsSubaccordion3Content')}
            </Text>
          </SimpleAccordionSection>

          <SimpleAccordionSection title={getTranslation('More-AboutEuki-Privacy_FAQsSubaccordion4')}>
            <Text style={styles.sectionBody}>
              {getTranslation('More-AboutEuki-Privacy_FAQsSubaccordion4Content')}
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
  accordionContainer: {
    marginTop: 0,
  },
  sectionBody: {
    fontSize: fontSize.sm,
    fontFamily: fontFamily.regular,
    color: lightColors.black,
    lineHeight: lineHeight.md,
  },
});

export default PrivacyQuestionsScreen;
