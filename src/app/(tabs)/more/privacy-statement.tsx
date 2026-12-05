import { Text } from '@/src/components/CustomText';
import { HeaderLayout } from '@/src/components/layout/HeaderLayout';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, lineHeight } from '@/src/theme/fonts';
import { spacing } from '@/src/theme/spacing';
import { getTranslation } from '@/src/translations/getTranslation';
import { ScrollView, StyleSheet } from 'react-native';

const PrivacyStatementScreen = () => {
  const statementText = getTranslation('More-AboutEuki-Privacy_StatementBody');

  return (
    <HeaderLayout title={getTranslation('More-AboutEuki-Privacy_StatementHeader')} backButton>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.body}>{statementText}</Text>
      </ScrollView>
    </HeaderLayout>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing['4xl'],
  },
  effectiveDate: {
    fontSize: fontSize.sm,
    fontFamily: fontFamily.regular,
    color: lightColors.gray2,
    marginBottom: spacing.lg,
  },
  body: {
    fontSize: fontSize.md,
    fontFamily: fontFamily.regular,
    color: lightColors.black,
    lineHeight: lineHeight.md,
  },
});

export default PrivacyStatementScreen;
