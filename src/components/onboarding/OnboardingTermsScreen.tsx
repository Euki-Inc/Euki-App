import { Text } from '@/src/components/CustomText';
import { Button } from '@/src/components/design-system/Button';
import CustomPopup from '@/src/components/more/CustomPopup';
import { renderTermsBody } from '@/src/components/onboarding/renderTermsBody';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import { spacing } from '@/src/theme/spacing';
import { getTranslation } from '@/src/translations/getTranslation';
import { exitApp } from '@/src/utils/exitApp';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BackHandler,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  View,
  type TextStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export interface OnboardingTermsScreenProps {
  onAgree: () => void;
  /** Bumps when Screen 6 is (re)opened so scroll resets and I agree disables. */
  resetToken?: number;
}

/**
 * Onboarding 6 — Terms of Service. "I agree" enables after scroll to bottom
 * (or immediately if content fits). Cancel opens the Terms popup.
 */
export const OnboardingTermsScreen = ({
  onAgree,
  resetToken = 0,
}: OnboardingTermsScreenProps) => {
  const [agreeEnabled, setAgreeEnabled] = useState(false);
  const [popupVisible, setPopupVisible] = useState(false);
  const [scrollKey, setScrollKey] = useState(0);

  const header = getTranslation('Onboarding-Screen6_Header');
  const bodyNodes = useMemo(
    () => renderTermsBody(getTranslation('Onboarding-Screen6_Body')),
    [],
  );

  useEffect(() => {
    setAgreeEnabled(false);
    setPopupVisible(false);
    setScrollKey((k) => k + 1);
  }, [resetToken]);

  useEffect(() => {
    if (!popupVisible) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      setPopupVisible(false);
      return true;
    });
    return () => sub.remove();
  }, [popupVisible]);

  const handleScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (agreeEnabled) return;
      const { layoutMeasurement, contentOffset, contentSize } = event.nativeEvent;
      const paddingToBottom = 24;
      const atBottom =
        layoutMeasurement.height + contentOffset.y >= contentSize.height - paddingToBottom;
      if (atBottom) {
        setAgreeEnabled(true);
      }
    },
    [agreeEnabled],
  );

  const [viewportHeight, setViewportHeight] = useState(0);

  const onScrollViewLayout = useCallback((e: { nativeEvent: { layout: { height: number } } }) => {
    setViewportHeight(e.nativeEvent.layout.height);
  }, []);

  const onContentSizeChange = useCallback(
    (_w: number, h: number) => {
      if (viewportHeight > 0 && h <= viewportHeight + 8) {
        setAgreeEnabled(true);
      }
    },
    [viewportHeight],
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <Text style={styles.header}>{header}</Text>

      <ScrollView
        key={scrollKey}
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        onLayout={onScrollViewLayout}
        onContentSizeChange={onContentSizeChange}
        showsVerticalScrollIndicator
      >
        {bodyNodes}
      </ScrollView>

      <View style={styles.footer}>
        <Button
          label={getTranslation('Onboarding-Buttons_IAgree')}
          onPress={onAgree}
          disabled={!agreeEnabled}
          accessibilityState={{ disabled: !agreeEnabled }}
          style={{ marginBottom: 0}}
        />
        <Button
          label={getTranslation('Global_Cancel')}
          variant="secondary"
          onPress={() => setPopupVisible(true)}
        />
      </View>

      <CustomPopup
        visible={popupVisible}
        title={getTranslation('Onboarding-Screen6_PopupTitle')}
        body={getTranslation('Onboarding-Screen6_PopupBody')}
        buttons={[
          {
            label: getTranslation('Onboarding-Screen6_PopupClose'),
            onPress: () => {
              setPopupVisible(false);
              exitApp();
            },
          },
          {
            label: getTranslation('Onboarding-Screen6_PopupReviewTerms'),
            onPress: () => setPopupVisible(false),
            bold: true,
          },
        ]}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: lightColors.white,
  },
  header: {
    paddingHorizontal: spacing['2xl'],
    paddingTop: spacing['2xl'],
    paddingBottom: spacing.lg,
    fontSize: fontSize.xl,
    lineHeight: lineHeight.xl,
    fontFamily: fontFamily.semibold,
    fontWeight: fontWeight.semibold as TextStyle['fontWeight'],
    color: lightColors.black,
  },
  scroll: {
    flex: 1,
    paddingHorizontal: spacing['2xl'],
  },
  scrollContent: {
    paddingBottom: spacing.lg,
  },
  footer: {
    paddingHorizontal: spacing['2xl'],
    paddingBottom: spacing.lg,
    paddingTop: spacing.sm,
    alignItems: 'center',
  },
});
