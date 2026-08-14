// import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';
//TODO: Add Localization provider
import useLocalStorage from '@/src/hooks/useLocalStorage';
import {
    getGestationalLimits,
    getPolicyMinors,
    getWaitingPeriods,
} from '@/src/services/policyService';
import { getAllCalendarDays } from '@/src/storage/calendarQueries';
import { loadCycleSettings } from '@/src/storage/cycleSettingsStorage';
import { findEukiDataFile } from '@/src/storage/findNativeDataFiles';
import { runLegacyCalendarDataMigration } from '@/src/storage/legacyMigration';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import dayjs from 'dayjs'; //TODO: dayjs has known timezone issues, might need to use a different library

export const unstable_settings = {
    anchor: '(tabs)',
};

const queryClient = new QueryClient();

export default function RootLayout() {
    const { dataStorage, removeStorage, saveWithKey, getByKey } = useLocalStorage();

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


    // When app is launched, check if data from older version is still in the sandbox and import.
    // The migration runs exactly once, guarded by the 'legacy-migration-complete' AsyncStorage flag.
    useEffect(() => {
        (async () => {
            const legacyMigrationComplete = await AsyncStorage.getItem('legacy-migration-complete');
            if(true) {
            // if (!legacyMigrationComplete) {
                try {
                    const count = await runLegacyCalendarDataMigration();
                    console.log(`[App] Legacy migration complete — ${count} rows migrated`);

                    const savedDays = await getAllCalendarDays();
                    console.log(
                        `[App] SQLite verification — ${savedDays.length} row(s) in calendar.sqlite`,
                    );
                    for (const day of savedDays) {
                        console.log(`[App] SQLite row date=${day.date}`, day);
                    }

                    //Finds decrypted user data (pincode, latest bleeding tracking date) and migrate to AsyncStorage.
                    await findEukiDataFile();
                } catch (err) {
                    console.error('[App] Legacy migration failed:', err);
                } finally {
                    await AsyncStorage.setItem('legacy-migration-complete', 'true');
                }
            }
        })();

        const loadInitialData = async () => { 
            try {
                console.log('loading initial data');
                // Default cycle prefs to true on first launch only (never overwrite false).
                await loadCycleSettings();

                // ✅ Perform all queries in parallel to reduce loading time
                const [waitingPeriods, policyMinors, gestationalLimits] = await Promise.all([
                    getByKey('waitingPeriods'),
                    getByKey('policyMinors'),
                    getByKey('gestationalLimits'),
                ]);

                // ✅ Only load missing data (getWaitingPeriods)
                const loadPromises: Promise<void>[] = [];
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
            {/* <SQLiteProvider databaseName='calendar.db' directory={docPath}> */}
            {/* <SQLiteProvider databaseName="zipcode.db" assetSource={{ assetId: require('@/src/storage/zipcode.db')}}> */}
                <QueryClientProvider client={queryClient}>
                    <Stack>
                        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                    </Stack>
                    <StatusBar   
                        style="dark"
                    />
                </QueryClientProvider>
            {/* </SQLiteProvider> */}
        </SafeAreaProvider>
    );
}