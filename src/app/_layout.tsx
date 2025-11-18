// import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';
//TODO: Add Localization provider
import useLocalStorage from '@/src/hooks/useLocalStorage';
import * as en from '@/src/lib/lang/en.json';
import * as es from '@/src/lib/lang/es.json';
import {
    getGestationalLimits,
    getPolicyMinors,
    getWaitingPeriods,
} from '@/src/services/policyService';
import { copyDatabaseFile } from '@/src/storage/dbConfig';
import dayjs from 'dayjs'; //TODO: dayjs has known timezone issues, might need to use a different library
import { getLocales } from 'expo-localization';
import { I18n } from 'i18n-js';
// import { useColorScheme } from '@/hooks/use-color-scheme';
import Colors from '@/src/components/styles/colors';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SQLiteProvider } from 'expo-sqlite';

export const unstable_settings = {
    anchor: '(tabs)',
};

const queryClient = new QueryClient();

export default function RootLayout() {
    // const { latestBleedingTracking = 0 } = props;
    // const colorScheme = useColorScheme();
    const { dataStorage, removeStorage, saveWithKey, getByKey } = useLocalStorage();
    // const [currentScreen, setCurrentScreen] = useState<string>('');

    // Set the key-value pairs for the different languages you want to support.
    const i18n = new I18n({ en, es });
    // Set the locale once at the beginning of your app.
    i18n.locale = getLocales()[0].languageCode || 'en';

    useEffect(() => {
        (async () => {
            if (dataStorage) {
                const deleteDataOn = dataStorage?.userResponse?.deleteDataOn;
                const todayDate = dayjs().format('YYYYMMDD');
                if (deleteDataOn === todayDate) {
                    await removeStorage();
                }
            }
        })();
    }, [dataStorage, removeStorage]);

    useEffect(() => {
        const initializeDatabase = async () => {
            await copyDatabaseFile();
        };

        initializeDatabase();
    }, []);

    useEffect(() => {
        const loadInitialData = async () => {
            try {
                console.log('loading initial data');
                // ✅ Perform all queries in parallel to reduce loading time
                const [waitingPeriods, policyMinors, gestationalLimits] = await Promise.all([
                    getByKey('waitingPeriods'),
                    getByKey('policyMinors'),
                    getByKey('gestationalLimits'),
                ]);

                // ✅ Only load missing data (getWaitingPeriods)
                const loadPromises: Promise<void>[] = [];
                console.log(
                    'waitingPeriods ',
                    waitingPeriods,
                    'policyMinors ',
                    policyMinors,
                    'gestationalLimits ',
                    gestationalLimits
                );
                if (waitingPeriods === undefined || waitingPeriods === null) {
                    loadPromises.push(
                        getWaitingPeriods().then((data) => saveWithKey('waitingPeriods', data))
                    );
                }

                if (policyMinors === undefined || policyMinors === null) {
                    loadPromises.push(
                        getPolicyMinors().then((data) => saveWithKey('policyMinors', data))
                    );
                }

                if (gestationalLimits === undefined || gestationalLimits === null) {
                    loadPromises.push(
                        getGestationalLimits().then((data) =>
                            saveWithKey('gestationalLimits', data)
                        )
                    );
                }

                // ✅ Run all loads in parallel
                if (loadPromises.length > 0) {
                    console.log('📡 [App] Loading initial data...');
                    await Promise.all(loadPromises);
                    console.log('✅ [App] Initial data loaded');
                } else {
                    console.log('✅ [App] All initial data is already available');
                }
            } catch (error) {
                console.error('❌ [App] Error loading initial data:', error);
            }
        };

        loadInitialData();
    }, [getByKey, saveWithKey]);

    return (
        
        <SafeAreaProvider>
            <SQLiteProvider databaseName="zipcode.db" assetSource={{ assetId: require('@/src/assets/zipcode.db')}}>
                <QueryClientProvider client={queryClient}>
                    <Stack>
                        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                    </Stack>
                    <StatusBar   
                        backgroundColor={Colors.Gray1}
                    />
                </QueryClientProvider>
            </SQLiteProvider>
        </SafeAreaProvider>
    );
}
