import { MissionIllustration } from '@/src/assets/images/svg/MissionIllustration';
import { HeaderLayout } from '@/src/components/layout/HeaderLayout';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, lineHeight } from '@/src/theme/fonts';
import { spacing } from '@/src/theme/spacing';
import { getTranslation } from '@/src/translations/getTranslation';
import { renderTranslationWithLink } from '@/src/translations/renderTranslationWithLink';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

const OurMissionScreen = () => {
  return (
    <HeaderLayout title={getTranslation('More-AboutEuki-OurMission_Header')} backButton>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.illustrationContainer}>
          <MissionIllustration size={343} />
        </View>

        {renderTranslationWithLink(getTranslation('More-AboutEuki-OurMission_Body'), {
          textStyle: styles.body,
          linkStyle: styles.link,
          onLinkPress: () => router.push('/(tabs)/more/build-euki-with-us'),
        })}
      </ScrollView>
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
  link: {
    color: lightColors.primary,
    textDecorationLine: 'underline',
  },
});

export default OurMissionScreen;
