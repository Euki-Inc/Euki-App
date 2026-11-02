import {
  getIsPeriodPredictionAllowed,
  getIsTrackPeriodAllowed,
  setIsPeriodPredictionAllowed,
  setIsTrackPeriodAllowed,
} from '@/src/storage/cycleSettingsStorage';
import { lightColors } from '@/src/theme/colors';
import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { StyleSheet, Switch, Text, View } from 'react-native';

/** Temporary debug toggles for Insights settings combos A/B/C. Remove when Cycle Settings ships. */
export default function MoreScreen() {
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
  };

  const onPeriodPredictionChange = async (value: boolean) => {
    setPeriodPredictionAllowed(value);
    await setIsPeriodPredictionAllowed(value);
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Cycle settings (temp)</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Track period</Text>
        <Switch
          value={trackPeriodAllowed}
          onValueChange={onTrackPeriodChange}
          trackColor={{ false: lightColors.gray, true: lightColors.primaryLighter }}
          thumbColor={trackPeriodAllowed ? lightColors.primary : lightColors.white}
        />
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Period prediction</Text>
        <Switch
          value={periodPredictionAllowed}
          onValueChange={onPeriodPredictionChange}
          trackColor={{ false: lightColors.gray, true: lightColors.primaryLighter }}
          thumbColor={periodPredictionAllowed ? lightColors.primary : lightColors.white}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: lightColors.white,
    paddingHorizontal: 16,
    paddingTop: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: lightColors.black,
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: lightColors.gray,
  },
  label: {
    fontSize: 16,
    color: lightColors.black,
  },
});
