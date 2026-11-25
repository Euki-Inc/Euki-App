import { PrivacyIllustration } from '@/src/assets/images/svg/PrivacyIllustration';
import { Text } from '@/src/components/CustomText';
import NavigableItem from '@/src/components/NavigatableItem';
import { HeaderLayout } from '@/src/components/layout/HeaderLayout';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, lineHeight } from '@/src/theme/fonts';
import { spacing } from '@/src/theme/spacing';
import { getTranslation } from '@/src/translations/getTranslation';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

const PrivacyAtEukiScreen = () => {
  return (
    <HeaderLayout title={getTranslation('More-AboutEuki-Privacy_Label')} backButton>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.illustrationContainer}>
          <PrivacyIllustration size={343} />
        </View>

        <Text style={styles.body}>
          {getTranslation('More-AboutEuki-Privacy_Content')}
        </Text>

        <View style={styles.navItems}>
          <NavigableItem
            title={getTranslation('Info-Privacy_PrivacyHeader')}
            onPress={() => router.push('/(tabs)/more/privacy-best-practices')}
          />
          <NavigableItem
            title={getTranslation('More-AboutEuki-Privacy_FAQs')}
            onPress={() => router.push('/(tabs)/more/privacy-questions')}
          />
          <NavigableItem
            title={getTranslation('More-AboutEuki-Privacy_StatementHeader')}
            onPress={() => router.push('/(tabs)/more/privacy-statement')}
          />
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
  body: {
    fontSize: fontSize.md,
    fontFamily: fontFamily.regular,
    color: lightColors.black,
    lineHeight: lineHeight.md,
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  navItems: {
    marginTop: spacing.sm,
  },
});

export default PrivacyAtEukiScreen;
