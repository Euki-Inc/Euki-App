import AsyncStorage from '@react-native-async-storage/async-storage';
import { getTranslation } from '@/src/translations/getTranslation';
import { getTodayIsoDate, addIsoDaysLocal } from '@/src/utils/datesHelper';

const AUTO_DELETION_KEY = 'autoDeletionPeriod';

/** Stable storage IDs (English). Display copy comes from getDeletionPeriodLabel. */
export type DeletionPeriod = '1 year' | '9 months' | '6 months' | '3 months' | '1 month';

/** All valid auto-delete period options, ordered longest → shortest. */
export const DELETION_PERIOD_OPTIONS: DeletionPeriod[] = [
  '1 year',
  '9 months',
  '6 months',
  '3 months',
  '1 month',
];

const DELETION_PERIOD_TRANSLATION_KEYS: Record<DeletionPeriod, string> = {
  '1 year': 'More-Settings-DataDeletion-AutoDelete_Period1Year',
  '9 months': 'More-Settings-DataDeletion-AutoDelete_Period9Months',
  '6 months': 'More-Settings-DataDeletion-AutoDelete_Period6Months',
  '3 months': 'More-Settings-DataDeletion-AutoDelete_Period3Months',
  '1 month': 'More-Settings-DataDeletion-AutoDelete_Period1Month',
};

/** Localized label for a stored deletion period. */
export const getDeletionPeriodLabel = (period: DeletionPeriod): string =>
  getTranslation(DELETION_PERIOD_TRANSLATION_KEYS[period]);

/** Read the saved auto-deletion period, or null if auto-delete is off. */
export const getAutoDeletionPeriod = async (): Promise<DeletionPeriod | null> => {
  const raw = await AsyncStorage.getItem(AUTO_DELETION_KEY);
  return raw as DeletionPeriod | null;
};

/** Save the auto-deletion period to AsyncStorage. */
export const setAutoDeletionPeriod = async (period: DeletionPeriod): Promise<void> => {
  await AsyncStorage.setItem(AUTO_DELETION_KEY, period);
};

/** Remove the auto-deletion period (turns auto-delete off). */
export const removeAutoDeletionPeriod = async (): Promise<void> => {
  await AsyncStorage.removeItem(AUTO_DELETION_KEY);
};

/** Map from period label to approximate day count for subtraction. */
const PERIOD_TO_DAYS: Record<DeletionPeriod, number> = {
  '1 year': 365,
  '9 months': 274,
  '6 months': 183,
  '3 months': 91,
  '1 month': 30,
};

/**
 * Converts a deletion period string to an ISO cutoff date.
 * Data dated before this date should be deleted.
 * Uses datesHelper (never imports dayjs directly).
 */
export const periodToCutoffDate = (period: DeletionPeriod): string => {
  const today = getTodayIsoDate();
  const daysBack = PERIOD_TO_DAYS[period];
  return addIsoDaysLocal(today, -daysBack);
};

/**
 * Returns true if `newPeriod` is shorter than `oldPeriod`
 * (i.e. more data will be deleted).
 */
export const isShorterPeriod = (
  oldPeriod: DeletionPeriod,
  newPeriod: DeletionPeriod,
): boolean => {
  return PERIOD_TO_DAYS[newPeriod] < PERIOD_TO_DAYS[oldPeriod];
};
