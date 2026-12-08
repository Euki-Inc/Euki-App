import AsyncStorage from '@react-native-async-storage/async-storage';
import { DeviceEventEmitter } from 'react-native';

const AGREED_TO_TOS_KEY = 'agreedToToS';
const ONBOARDING_PATH_KEY = 'onboardingPath';
const ONBOARDING_STEP_KEY = 'onboardingStep';

/** Emitted after delete-all so root can remount onboarding without a full relaunch. */
export const ONBOARDING_REQUIRED_EVENT = 'euki:onboardingRequired';

export const notifyOnboardingRequired = (): void => {
  DeviceEventEmitter.emit(ONBOARDING_REQUIRED_EVENT);
};

export type OnboardingPath = 'A' | 'B';

/** Canonical persisted steps for resume (spec 4.7). */
export type OnboardingStep =
  | '1'
  | '2'
  | '3'
  | '4'
  | '5'
  | '6'
  | 'all-set'
  | 'safety';

export type OnboardingState = {
  agreedToToS: boolean;
  path: OnboardingPath | null;
  step: OnboardingStep | null;
};

/** Missing or any value other than `'true'` means the user has not agreed. */
export const getAgreedToToS = async (): Promise<boolean> => {
  const value = await AsyncStorage.getItem(AGREED_TO_TOS_KEY);
  return value === 'true';
};

export const setAgreedToToS = async (agreed: boolean): Promise<void> => {
  if (agreed) {
    await AsyncStorage.setItem(AGREED_TO_TOS_KEY, 'true');
  } else {
    await AsyncStorage.setItem(AGREED_TO_TOS_KEY, 'false');
  }
};

export const getOnboardingPath = async (): Promise<OnboardingPath | null> => {
  const value = await AsyncStorage.getItem(ONBOARDING_PATH_KEY);
  if (value === 'A' || value === 'B') {
    return value;
  }
  return null;
};

export const setOnboardingPath = async (path: OnboardingPath): Promise<void> => {
  await AsyncStorage.setItem(ONBOARDING_PATH_KEY, path);
};

export const getOnboardingStep = async (): Promise<OnboardingStep | null> => {
  const value = await AsyncStorage.getItem(ONBOARDING_STEP_KEY);
  const valid: OnboardingStep[] = ['1', '2', '3', '4', '5', '6', 'all-set', 'safety'];
  if (value && (valid as string[]).includes(value)) {
    return value as OnboardingStep;
  }
  return null;
};

export const setOnboardingStep = async (step: OnboardingStep): Promise<void> => {
  await AsyncStorage.setItem(ONBOARDING_STEP_KEY, step);
};

export const getOnboardingState = async (): Promise<OnboardingState> => {
  const [agreedToToS, path, step] = await Promise.all([
    getAgreedToToS(),
    getOnboardingPath(),
    getOnboardingStep(),
  ]);
  return { agreedToToS, path, step };
};

/**
 * Maps an in-flow UI step to the persisted resume step (spec 4.7).
 * Keypad substeps collapse to screen 4; all-set resumes at safety.
 */
export const toPersistedResumeStep = (
  uiStep: string,
): OnboardingStep => {
  switch (uiStep) {
    case 'set-pin':
    case 'confirm-pin':
    case 'enter-current':
      return '4';
    case 'all-set':
      return 'safety';
    case '1':
    case '2':
    case '3':
    case '4':
    case '5':
    case '6':
    case 'safety':
      return uiStep;
    default:
      return '1';
  }
};
