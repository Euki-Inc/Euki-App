import { Text } from '@/src/components/CustomText';
import { Icon } from '@/src/components/Icons';
import { HeaderLayout } from '@/src/components/layout/HeaderLayout';
import CustomPopup from '@/src/components/more/CustomPopup';
import { useExternalLink } from '@/src/components/more/ExternalLinkConfirmation';
import { IconPaths } from '@/src/constants/iconPaths';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight } from '@/src/theme/fonts';
import { spacing } from '@/src/theme/spacing';
import { getTranslation } from '@/src/translations/getTranslation';
import * as Clipboard from 'expo-clipboard';
import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  TextStyle,
  View,
} from 'react-native';


// TODO: Store URLs in a separate file
const FEEDBACK_URL = 'https://blocksurvey.io/user-experience-survey-2026-YUbfYYU8RSeE.5QKG.EoMw';
const BUG_REPORT_URL = 'https://blocksurvey.io/bug-report-kJ.Zll8jRci5rj0jKKXLKg';
const EMAIL_ADDRESS = 'eukiapp@protonmail.com';

interface RowItem {
  label: string;
  icon: 'chevron' | 'external';
  onPress: () => void;
}

const MoreScreen = () => {
  const { openUrl, ExternalLinkPopup } = useExternalLink();
  const [emailPopupVisible, setEmailPopupVisible] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const handleEmailUs = useCallback(async () => {
    const mailtoUrl = `mailto:${EMAIL_ADDRESS}`;
    const canOpen = await Linking.canOpenURL(mailtoUrl);
    if (canOpen) {
      await Linking.openURL(mailtoUrl);
    } else {
      setEmailCopied(false);
      setEmailPopupVisible(true);
    }
  }, []);

  const handleCopyEmail = useCallback(async () => {
    await Clipboard.setStringAsync(EMAIL_ADDRESS);
    setEmailCopied(true);
    setTimeout(() => {
      setEmailCopied(false);
    }, 2000);
  }, []);

  const settingsRows: RowItem[] = [
    { label: getTranslation('More-Settings-CycleSettings_Label'), icon: 'chevron', onPress: () => router.push('/(tabs)/more/cycle-settings') },
    { label: getTranslation('More-Settings-PIN_Label'), icon: 'chevron', onPress: () => router.push('/(tabs)/more/pin-settings') },
    { label: getTranslation('More-Settings-DataDeletion_Header'), icon: 'chevron', onPress: () => router.push('/(tabs)/more/data-deletion') },
  ];

  const supportRows: RowItem[] = [
    { label: getTranslation('More-Support-Feedback_Label'), icon: 'external', onPress: () => openUrl(FEEDBACK_URL) },
    { label: getTranslation('More-Support-ReportABug_Label'), icon: 'external', onPress: () => openUrl(BUG_REPORT_URL) },
    { label: getTranslation('More-Support-EmailUs_Label'), icon: 'external', onPress: handleEmailUs },
  ];

  const aboutRows: RowItem[] = [
    { label: getTranslation('More-AboutEuki-OurMission_Label'), icon: 'chevron', onPress: () => router.push('/(tabs)/more/our-mission') },
    { label: getTranslation('More-AboutEuki-BuildEuki_Label'), icon: 'chevron', onPress: () => router.push('/(tabs)/more/build-euki-with-us') },
    { label: getTranslation('More-AboutEuki-Privacy_Label'), icon: 'chevron', onPress: () => router.push('/(tabs)/more/privacy-at-euki') },
  ];

  const renderRow = (item: RowItem, index: number, isLast: boolean) => (
    <Pressable
      key={index}
      style={[styles.row, !isLast && styles.rowBorder]}
      onPress={item.onPress}
      accessibilityRole="button"
    >
      <Text style={styles.rowLabel}>{item.label}</Text>
      <Icon
        path={item.icon === 'chevron' ? IconPaths.next : IconPaths['external-link']}
        size={20}
        color={lightColors.primaryDarker}
      />
    </Pressable>
  );

  return (
    <HeaderLayout title={getTranslation('Global-NavBar_MoreLabel')}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        {/* Settings section */}
        <Text style={styles.sectionHeader}>{getTranslation('More-Settings_GroupLabel')}</Text>
        <View style={styles.section}>
          {settingsRows.map((row, i) => renderRow(row, i, i === settingsRows.length - 1))}
        </View>

        <View style={styles.divider} />

        {/* Support section */}
        <Text style={styles.sectionHeader}>{getTranslation('More-Support_GroupLabel')}</Text>
        <View style={styles.section}>
          {supportRows.map((row, i) => renderRow(row, i, i === supportRows.length - 1))}
        </View>

        <View style={styles.divider} />

        {/* About Euki section */}
        <Text style={styles.sectionHeader}>{getTranslation('More-AboutEuki_GroupLabel')}</Text>
        <View style={styles.section}>
          {aboutRows.map((row, i) => renderRow(row, i, i === aboutRows.length - 1))}
        </View>
      </ScrollView>

      <ExternalLinkPopup />

      <CustomPopup
        visible={emailPopupVisible}
        title={getTranslation('More-Support-EmailUs_Label')}
        body={getTranslation('More-Support-EmailUs-Popup_Body')}
        buttonLayout="vertical"
        buttons={[
          {
            label: emailCopied ? getTranslation('More-Support-EmailUs-Popup_CopiedButton') : getTranslation('More-Support-EmailUs-Popup_CopyButton'),
            onPress: handleCopyEmail,
          },
          {
            label: getTranslation('More-Support-EmailUs-Popup_CloseButton'),
            onPress: () => setEmailPopupVisible(false),
          },
        ]}
      />
    </HeaderLayout>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing['2xl'],
  },
  sectionHeader: {
    fontSize: fontSize.md,
    fontFamily: fontFamily.semibold,
    fontWeight: fontWeight.semibold as TextStyle['fontWeight'],
    color: lightColors.black,
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
  },
  section: {
    backgroundColor: lightColors.white,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.lg,
  },
  rowBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: lightColors.gray,
  },
  rowLabel: {
    fontSize: fontSize.md,
    fontFamily: fontFamily.regular,
    color: lightColors.black,
    flex: 1,
    marginRight: spacing.md,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: lightColors.gray,
    marginTop: spacing.lg,
  },
});

export default MoreScreen;
