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
import { StyleSheet, Switch, View } from 'react-native';

/** Off-track gray matching Figma / native iOS switch. */
const SWITCH_TRACK_OFF = lightColors.disabledColor;

const CycleSettingsScreen = () => {
  const [trackPeriodAllowed, setTrackPeriodAllowed] = useState(true);
  const [periodPredictionAllowed, setPeriodPredictionAllowed] = useState(true);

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

  return (
    <HeaderLayout title={getTranslation('More-Settings-CycleSettings_Label')} backButton>
      <View style={styles.content}>
        {/* Track period */}
        <View style={styles.settingBlock}>
          <View style={styles.settingHeader}>
            <Text style={styles.settingLabel}>{getTranslation('More-Settings-CycleSettings_TrackPeriodLabel')}</Text>
            <Switch
              value={trackPeriodAllowed}
              onValueChange={onTrackPeriodChange}
              trackColor={{ false: SWITCH_TRACK_OFF, true: lightColors.primaryLighter }}
              thumbColor={lightColors.white}
              ios_backgroundColor={SWITCH_TRACK_OFF}
            />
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
            <Text style={styles.settingLabel}>{getTranslation('More-Settings-CycleSettings_PeriodPredictionLabel')}</Text>
            <Switch
              value={periodPredictionAllowed}
              onValueChange={onPeriodPredictionChange}
              trackColor={{ false: SWITCH_TRACK_OFF, true: lightColors.primaryLighter }}
              thumbColor={lightColors.white}
              ios_backgroundColor={SWITCH_TRACK_OFF}
              accessibilityState={{
                disabled: !trackPeriodAllowed,
                checked: periodPredictionAllowed,
              }}
            />
          </View>
          <Text style={styles.settingDescription}>
            {getTranslation('More-Settings-CycleSettings-Tooltips_PeriodPrediction')}
          </Text>
        </View>

        <View style={styles.divider} />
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
    fontSize: fontSize.md,
    fontFamily: fontFamily.semibold,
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
