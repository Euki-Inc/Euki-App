import { useState } from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

type StorageKey = 'euky-user-data-storage';

export type UserDataLocalStorage = {
  prevRoute?: string;
  userActions?: {
    onBoardingEnd?: boolean;
  };
};

const initialState: UserDataLocalStorage = {};

const useUserDataLocalStorage = (
  key: StorageKey = 'euky-user-data-storage',
) => {
  const [dataUserDataStorage, setUserDataStorage] =
    useState<UserDataLocalStorage>(initialState);

  const saveUserDataStorage = async (value: UserDataLocalStorage) => {
    const stringData = JSON.stringify(value);
    try {
      await AsyncStorage.setItem(key, stringData);
      setUserDataStorage(value);
    } catch (e) {
      console.error('Error saving data', e);
    }
  };

  const removeUserDataStorage = async () => {
    try {
      await AsyncStorage.removeItem(key);
      setUserDataStorage({});
    } catch (e) {
      console.error('Error removing data', e);
    }
  };

  const getUserDataStoredData = async () => {
    try {
      const currentValue = await AsyncStorage.getItem(key);
      const currentValueString: string = currentValue
        ? (currentValue as string)
        : '{}';
      const jsonValue = JSON.parse(currentValueString) as UserDataLocalStorage;
      setUserDataStorage(jsonValue);
      return jsonValue;
    } catch (e) {
      console.error('Error retrieving data', e);
    }
  };

  return {
    dataUserDataStorage,
    saveUserDataStorage,
    removeUserDataStorage,
    getUserDataStoredData,
  };
};

export default useUserDataLocalStorage;
