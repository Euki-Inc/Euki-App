import { useState } from 'react';

import { KeyValueType } from '@/src/types/supportTypes';

import AsyncStorage from '@react-native-async-storage/async-storage';

type StorageKeys = 'euky-notes-storage';

export type StorageNotesSchema = KeyValueType;

const useNotesLocalStorage = (key: StorageKeys = 'euky-notes-storage') => {
  const [dataNotesStorage, setDataNotesStorage] = useState<StorageNotesSchema>(
    {},
  );

  const saveNotesStorageData = async (value: StorageNotesSchema) => {
    const stringData = JSON.stringify(value);
    try {
      await AsyncStorage.setItem(key, stringData);
      setDataNotesStorage(value);
    } catch (e) {
      console.error('Error saving data', e);
    }
  };

  const removeNotesStorage = async () => {
    try {
      await AsyncStorage.removeItem(key);
      setDataNotesStorage({});
    } catch (e) {
      console.error('Error removing data', e);
    }
  };

  const getNotesStoredData = async () => {
    try {
      const currentValue = await AsyncStorage.getItem(key);
      const currentValueString: string = currentValue
        ? (currentValue as string)
        : '{}';
      const jsonValue = JSON.parse(currentValueString) as StorageNotesSchema;
      setDataNotesStorage(jsonValue);
      return jsonValue;
    } catch (e) {
      console.error('Error retrieving data', e);
    }
  };

  return {
    dataNotesStorage,
    saveNotesStorageData,
    removeNotesStorage,
    getNotesStoredData,
  };
};

export default useNotesLocalStorage;
