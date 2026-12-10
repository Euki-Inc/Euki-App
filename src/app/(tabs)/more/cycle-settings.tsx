import { ToggleOffIcon } from '@/src/assets/images/svg/ToggleOffIcon';
import { ToggleOnIcon } from '@/src/assets/images/svg/ToggleOnIcon';
import { Text } from '@/src/components/CustomText';
import { HeaderLayout } from '@/src/components/layout/HeaderLayout';
import {
  getIsPeriodPredictionAllowed,
  getIsTrackPeriodAllowed,
  setIsPeriodPredictionAllowed,
  setIsTrackPeriodAllowed,
} from '@/src/storage/cycleSettingsStorage';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, lineHeight } from '@/src/theme/fonts';
import { spacing } from '@/src/theme/spacing';
import { getTranslation } from '@/src/translations/getTranslation';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

const CycleSettingsScreen = () => {
  // null until values are read from AsyncStorage — do not assume true.
  const [trackPeriodAllowed, setTrackPeriodAllowed] = useState<boolean | null>(null);
  const [periodPredictionAllowed, setPeriodPredictionAllowed] = useState<boolean | null>(null);

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      (async () => {
        const [track, prediction] = await Promise.all([
          getIsTrackPeriodAllowed(),
          getIsPeriodPredictionAllowed(),
        ]);
        if (!cancelled) {
          setTrackPeriodAllowed(track);
          setPeriodPredictionAllowed(prediction);
        }
      })();
      return () => {
        cancelled = true;
      };
    }, []),
  );

  const onTrackPeriodChange = async (value: boolean) => {
    setTrackPeriodAllowed(value);
    await setIsTrackPeriodAllowed(value);
    if (!value) {
      // Turning Track period off forces Period prediction off
      setPeriodPredictionAllowed(false);
      await setIsPeriodPredictionAllowed(false);
    }
  };

  const onPeriodPredictionChange = async (value: boolean) => {
    // Period prediction can only be ON when Track period is also ON
    if (!trackPeriodAllowed) return;
    setPeriodPredictionAllowed(value);
    await setIsPeriodPredictionAllowed(value);
  };

  const ready = trackPeriodAllowed !== null && periodPredictionAllowed !== null;

  return (
    <HeaderLayout title={getTranslation('More-Settings-CycleSettings_Label')} backButton>
      <View style={styles.content}>
        {ready ? (
          <>
            {/* Track period */}
            <View style={styles.settingBlock}>
              <View style={styles.settingHeader}>
                <Text style={styles.settingLabel}>
                  {getTranslation('More-Settings-CycleSettings_TrackPeriodLabel')}
                </Text>
                <Pressable
                  onPress={() => onTrackPeriodChange(!trackPeriodAllowed)}
                  accessibilityRole="switch"
                  accessibilityState={{ checked: trackPeriodAllowed }}
                  hitSlop={spacing.sm}
                >
                  {trackPeriodAllowed ? <ToggleOnIcon /> : <ToggleOffIcon />}
                </Pressable>
              </View>
              <Text style={styles.settingDescription}>
                {getTranslation('More-Settings-CycleSettings-Tooltips_TrackPeriod')}
              </Text>
            </View>

            <View style={styles.divider} />

            {/* Period prediction — visually identical when Track period is off (spec 4.2);
                block interaction in onValueChange and expose disabled to screen readers only. */}
            <View style={styles.settingBlock}>
              <View style={styles.settingHeader}>
                <Text style={styles.settingLabel}>
                  {getTranslation('More-Settings-CycleSettings_PeriodPredictionLabel')}
                </Text>
                <Pressable
                  onPress={() => onPeriodPredictionChange(!periodPredictionAllowed)}
                  accessibilityRole="switch"
                  accessibilityState={{
                    disabled: !trackPeriodAllowed,
                    checked: periodPredictionAllowed,
                  }}
                  hitSlop={spacing.sm}
                >
                  {periodPredictionAllowed ? <ToggleOnIcon /> : <ToggleOffIcon />}
                </Pressable>
              </View>
              <Text style={styles.settingDescription}>
                {getTranslation('More-Settings-CycleSettings-Tooltips_PeriodPrediction')}
              </Text>
            </View>

            <View style={styles.divider} />
          </>
        ) : null}
      </View>
    </HeaderLayout>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.lg,
  },
  settingBlock: {
    paddingVertical: spacing.lg,
    gap: spacing.xs,
  },
  settingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  settingLabel: {
    flex: 1,
    fontSize: fontSize.lg,
    lineHeight: lineHeight.md,
    fontFamily: fontFamily.medium,
    color: lightColors.black,
  },
  settingDescription: {
    fontSize: fontSize.md,
    fontFamily: fontFamily.regular,
    color: lightColors.black,
    lineHeight: lineHeight.md,
    paddingRight: spacing['4xl'],
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: lightColors.gray,
  },
});

export default CycleSettingsScreen;
