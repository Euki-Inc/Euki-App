import { useCallback, useRef, useState } from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';
//TODO: Search for Drodown lib for Expo
// import { DropdownSchema } from '@/components/ui/DropDown';

import { ProvidersFormatedList } from '@/src/types/providerTypes';
import { SupportsFormatedList } from '@/src/types/supportTypes';

type StorageKeys = 'euky-storage' | 'euky-notes-storage';

export type FiltersSchema = {
    abortionTypeOptions?: string[];
    modelOfCareOptions?: string[];
    supportOptions?: string[];
    providerDistance?: any; //TODO: update to dropdown schema
    providerState?: any; //TODO: update to dropdown schema
    supportState?: any; //TODO: update to dropdown schema
    notesValue?: string[];
};

export type StorageSchema = {
    userResponse?: {
        weeksPregnant?: string;
        zipCode?: number;
        areMinor?: boolean;
        howFarCanTravel?: any; //TODO: update to dropdown schema
        deleteDataOn?: string;
    };
    filters?: FiltersSchema;
    providers?: ProvidersFormatedList;
    supports?: SupportsFormatedList;
    waitingPeriod?: string;
};

// ✅ Memory cache system
const storageCache = new Map<string, { data: any; timestamp: number }>();
const CACHE_DURATION = 5000; // 5 seconds

const useLocalStorage = (key: StorageKeys = 'euky-storage') => {
    const [dataStorage, setDataStorage] = useState<StorageSchema>();
    const lastFetchRef = useRef<number>(0);
    console.log("inside useLocalStorage ")
    // ✅ Function to check if cache is valid
    const isCacheValid = useCallback((cacheKey: string): boolean => {
        console.log("come here")
        const cached = storageCache.get(cacheKey);
        console.log("cached ", cached)
        if (!cached) return false;

        const isValid = Date.now() - cached.timestamp < CACHE_DURATION;
        if (!isValid) {
            storageCache.delete(cacheKey);
        }
        return isValid;
    }, []);
    console.log("inside useLocalStorage 1")


    // ✅ Function to get data from cache
    const getFromCache = useCallback((cacheKey: string): any => {
        const cached = storageCache.get(cacheKey);
        return cached?.data;
    }, []);
    console.log("inside useLocalStorage 2")


    // ✅ Function to save to cache
    const saveToCache = useCallback((cacheKey: string, data: any): void => {
        storageCache.set(cacheKey, {
            data,
            timestamp: Date.now(),
        });
    }, []);

    console.log("inside useLocalStorage 3")
    
    const saveStorageData = useCallback(
        async (value: StorageSchema) => {
            try {
                console.log('💾 [saveStorageData] Guardando:', {
                    zipCode: value.userResponse?.zipCode,
                    howFarCanTravel: value.userResponse?.howFarCanTravel,
                    weeksPregnant: value.userResponse?.weeksPregnant,
                });

                const stringData = JSON.stringify(value);
                await AsyncStorage.setItem(key, stringData);
                setDataStorage(value);

                // ✅ Update cache
                saveToCache(key, value);

                console.log('✅ [saveStorageData] Guardado exitoso');

                return { result: true };
            } catch (e) {
                console.error('❌ [saveStorageData] Error:', e);
                return { result: false };
            }
        },
        [key, saveToCache]
    );

    console.log("inside useLocalStorage 4")


    const removeStorage = useCallback(async () => {
        try {
            await AsyncStorage.removeItem(key);
            setDataStorage(undefined);

            // ✅ Clear cache
            storageCache.delete(key);

            return { result: true };
        } catch (e) {
            console.error('Error removing data', e);
            return { result: false };
        }
    }, [key]);

    console.log("inside useLocalStorage 5")


const getStoredData = useCallback(async (): Promise<StorageSchema | undefined> => {
    console.log("inside useLocalStorage  6")

        try {

            console.log("GETTING IT ")
            // console.log("getStoredData")
            // // ✅ Check cache first
            // if (isCacheValid(key)) {
            //     const cachedData = getFromCache(key);
            //     console.log('🚀 [getStoredData] Data from cache:', {
            //         zipCode: cachedData?.userResponse?.zipCode,
            //         howFarCanTravel: cachedData?.userResponse?.howFarCanTravel,
            //         weeksPregnant: cachedData?.userResponse?.weeksPregnant,
            //     });
            //     setDataStorage(cachedData);
            //     return cachedData;
            // }

            // // ✅ Throttling - avoid frequent queries
            // const now = Date.now();
            // if (now - lastFetchRef.current < 1000) {
            //     // 1 second minimum between queries
            //     console.log('⏳ [getStoredData] Throttling - query too frequent');
            //     return dataStorage;
            // }
            // lastFetchRef.current = now;

            const value = await AsyncStorage.getItem(key);
            if (!value) {
                console.log('❌ [getStoredData] No data in storage');
                setDataStorage(undefined);
                return undefined;
            }

            const parsedValue = JSON.parse(value) as StorageSchema;
            setDataStorage(parsedValue);

            // ✅ Save to cache
            saveToCache(key, parsedValue);
            console.log("parsedValue ", parsedValue)

            console.log('✅ [getStoredData] Data obtained from AsyncStorage:', {
                zipCode: parsedValue.userResponse?.zipCode,
                howFarCanTravel: parsedValue.userResponse?.howFarCanTravel,
                weeksPregnant: parsedValue.userResponse?.weeksPregnant,
            });
            return parsedValue;
        } catch (error) {
            console.error('❌ [getStoredData] Error:', error);
            setDataStorage(undefined);
            return undefined;
        }
    }, [key, isCacheValid, getFromCache, saveToCache, dataStorage]);

    console.log("inside useLocalStorage 7")

    const removeAnswers = useCallback(async () => {
        try {
            const currentData = await getStoredData();
            if (currentData) {
                const { userResponse, ...rest } = currentData;
                await saveStorageData(rest);
            }
            return { result: true };
        } catch (e) {
            console.error('❌ [removeAnswers] Error:', e);
            return { result: false };
        }
    }, [getStoredData, saveStorageData]);

    console.log("inside useLocalStorage 8")

    const saveWithKey = useCallback(
        async (key: string, value: any) => {
            try {
                await AsyncStorage.setItem(key, JSON.stringify(value));

                // ✅ Update cache for specific keys
                saveToCache(key, value);

                setDataStorage(value);
            } catch (e) {
                console.error('Error saving data', e);
            }
        },
        [saveToCache]
    );
    console.log("inside useLocalStorage 9")


    const getByKey = useCallback(
        async (key: string) => {
            try {
                // ✅ Check cache first
                if (isCacheValid(key)) {
                    return getFromCache(key);
                }

                const currentValue = await AsyncStorage.getItem(key);
                const jsonValue = JSON.parse(currentValue as string);

                // ✅ Save to cache
                saveToCache(key, jsonValue);

                return jsonValue;
            } catch (e) {
                console.error('Error retrieving data', e);
            }
        },
        [isCacheValid, getFromCache, saveToCache]
    );

    return {
        dataStorage,
        saveStorageData,
        removeStorage,
        removeAnswers,
        getStoredData,
        saveWithKey,
        getByKey,
    };
};

export default useLocalStorage;
