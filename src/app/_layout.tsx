// import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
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
import * as Notifications from 'expo-notifications';
import { EukiAlertDialog } from '@/src/components/EukiAlertDialog';
import {
    APPOINTMENT_NOTIFICATION_BODY,
    REMINDER_NOTIFICATION_BODY,
} from '@/src/services/notificationService';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet } from 'react-native';

export const unstable_settings = {
    anchor: '(tabs)',
};

const queryClient = new QueryClient();

export default function RootLayout() {
    const { dataStorage, removeStorage, saveWithKey, getByKey } = useLocalStorage();

    // ── In-app alert dialog state ────────────────────────────────────────────
    const [alertVisible, setAlertVisible] = useState(false);
    const [alertMessage, setAlertMessage] = useState<string>(APPOINTMENT_NOTIFICATION_BODY);
    const alertTypeRef = useRef<'appointment' | 'reminder'>('appointment');

    // Foreground notification listener — show in-app dialog instead of system banner
    useEffect(() => {
        const sub = Notifications.addNotificationReceivedListener((notification) => {
            const type = notification.request.content.data?.type as string | undefined;
            const isReminder = type === 'reminder';
            alertTypeRef.current = isReminder ? 'reminder' : 'appointment';
            setAlertMessage(
                isReminder ? REMINDER_NOTIFICATION_BODY : APPOINTMENT_NOTIFICATION_BODY,
            );
            setAlertVisible(true);
        });
        return () => sub.remove();
    }, []);

    // Background/killed tap listener — navigate to the right list on app open
    useEffect(() => {
        const sub = Notifications.addNotificationResponseReceivedListener((response) => {
            const type = response.notification.request.content.data?.type as string | undefined;
            if (type === 'reminder') {
                router.push('/reminders');
            } else {
                router.push('/appointments');
            }
        });
        return () => sub.remove();
    }, []);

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
        <GestureHandlerRootView style={styles.root}>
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
                        {/* In-app alert dialog for foreground notifications */}
                        <EukiAlertDialog
                            visible={alertVisible}
                            message={alertMessage}
                            onDismiss={() => setAlertVisible(false)}
                            onView={() => {
                                setAlertVisible(false);
                                if (alertTypeRef.current === 'reminder') {
                                    router.push('/reminders');
                                } else {
                                    router.push('/appointments');
                                }
                            }}
                        />
                    </QueryClientProvider>
                {/* </SQLiteProvider> */}
            </SafeAreaProvider>
        </GestureHandlerRootView>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
    },
});
