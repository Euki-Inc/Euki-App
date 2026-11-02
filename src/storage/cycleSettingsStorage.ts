import AsyncStorage from '@react-native-async-storage/async-storage';

/** Cycle / period tracking preferences (AsyncStorage). */
export const CYCLE_SETTINGS_KEYS = {
  isTrackPeriodAllowed: 'isTrackPeriodOn',
  isPeriodPredictionAllowed: 'isPeriodPredictionOn',
} as const;

export type CycleSettingKey =
  (typeof CYCLE_SETTINGS_KEYS)[keyof typeof CYCLE_SETTINGS_KEYS];

const parseBool = (raw: string | null): boolean | null => {
  if (raw === null) return null;
  if (raw === 'true') return true;
  if (raw === 'false') return false;
  return null;
};

/**
 * On first launch only: write defaults (`true`) when a key is missing.
 * Never overwrites an existing value (including explicit `false`).
 */
export const loadCycleSettings = async (): Promise<void> => {
  const keys = Object.values(CYCLE_SETTINGS_KEYS);
  const pairs = await AsyncStorage.multiGet(keys);
  const toSet: [string, string][] = [];

  for (const [key, value] of pairs) {
    if (value === null) {
      toSet.push([key, 'true']);
    }
  }

  if (toSet.length > 0) {
    await AsyncStorage.multiSet(toSet);
  }
};

export const getCycleSetting = async (key: CycleSettingKey): Promise<boolean> => {
  const raw = await AsyncStorage.getItem(key);
  const parsed = parseBool(raw);
  // Missing key → treat as default on (and persist so later reads stay stable).
  if (parsed === null) {
    await AsyncStorage.setItem(key, 'true');
    return true;
  }
  return parsed;
};

export const setCycleSetting = async (
  key: CycleSettingKey,
  value: boolean,
): Promise<void> => {
  await AsyncStorage.setItem(key, value ? 'true' : 'false');
};

export const getIsTrackPeriodAllowed = (): Promise<boolean> =>
  getCycleSetting(CYCLE_SETTINGS_KEYS.isTrackPeriodAllowed);

export const getIsPeriodPredictionAllowed = (): Promise<boolean> =>
  getCycleSetting(CYCLE_SETTINGS_KEYS.isPeriodPredictionAllowed);

export const setIsTrackPeriodAllowed = (value: boolean): Promise<void> =>
  setCycleSetting(CYCLE_SETTINGS_KEYS.isTrackPeriodAllowed, value);

export const setIsPeriodPredictionAllowed = (value: boolean): Promise<void> =>
  setCycleSetting(CYCLE_SETTINGS_KEYS.isPeriodPredictionAllowed, value);
