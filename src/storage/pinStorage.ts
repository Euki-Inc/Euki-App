import AsyncStorage from '@react-native-async-storage/async-storage';

const PIN_CODE_KEY = 'pinCode';

/** Read the saved PIN from AsyncStorage, or null if none is set. */
export const getPinCode = async (): Promise<string | null> => {
  return AsyncStorage.getItem(PIN_CODE_KEY);
};

/** Save a 4-digit PIN to AsyncStorage. */
export const setPinCode = async (pin: string): Promise<void> => {
  await AsyncStorage.setItem(PIN_CODE_KEY, pin);
};

/** Remove the saved PIN from AsyncStorage. */
export const removePinCode = async (): Promise<void> => {
  await AsyncStorage.removeItem(PIN_CODE_KEY);
};

/**
 * Returns the safety PIN for the given user PIN.
 * Safety PIN is 1111 unless the user's PIN is 1111, in which case it's 2222.
 */
export const getSafetyPin = (pin: string): string => {
  return pin === '1111' ? '2222' : '1111';
};
