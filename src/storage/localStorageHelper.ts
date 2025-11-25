import { StorageSchema } from '@/src/hooks/useLocalStorage';
import { StorageNotesSchema } from '@/src/hooks/useNotesLocalStorage';
import AsyncStorage from '@react-native-async-storage/async-storage';

type StorageKeys = 'euky-storage' | 'euky-notes-storage';

export const getStoredData = async (key: StorageKeys) => {
  const getstorageFn =
    key === 'euky-storage' ? getEukyStorageData : getEukyNotesStorageData;
  try {
    const currentValue = await getstorageFn(key);
    return currentValue ?? [];
  } catch (e) {
    console.error('Error retrieving data', e);
  }
};

const getEukyStorageData = async (key: StorageKeys) => {
  const currentValue = await AsyncStorage.getItem(key);
  const jsonValue = JSON.parse(currentValue as string) as StorageSchema;
  return jsonValue;
};

const getEukyNotesStorageData = async (key: StorageKeys) => {
  const currentValue = await AsyncStorage.getItem(key);
  const jsonValue = JSON.parse(currentValue as string) as StorageNotesSchema;
  return jsonValue;
};
