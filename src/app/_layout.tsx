import FakeErrorScreen from '@/src/components/more/FakeErrorScreen';
import PinLockScreen from '@/src/components/more/PinLockScreen';
import SplashPrivacyOverlay from '@/src/components/more/SplashPrivacyOverlay';
import OnboardingOverlay from '@/src/components/onboarding/OnboardingOverlay';
import useLocalStorage from '@/src/hooks/useLocalStorage';
import { recalculateInsights } from '@/src/services/insightsCalculator';
import {
    APPOINTMENT_NOTIFICATION_BODY,
    clearAppBadge,
    dismissAlertAndSyncBadge,
    getRouteForNotificationData,
    registerNotificationPresentation,
    REMINDER_NOTIFICATION_BODY,
    setForegroundAlertPresenter,
    shouldOpenAppFromNotificationResponse,
} from '@/src/services/notificationService';
import {
    getGestationalLimits,
    getPolicyMinors,
    getWaitingPeriods,
} from '@/src/services/policyService';
import { deleteCalendarDaysBefore } from '@/src/storage/calendarQueries';
import {
    getIsPeriodPredictionAllowed,
    getIsTrackPeriodAllowed,
    loadCycleSettings,
} from '@/src/storage/cycleSettingsStorage';
import {
    getAutoDeletionPeriod,
    periodToCutoffDate,
} from '@/src/storage/dataDeletionStorage';
import {
    deleteLegacyData,
    findEukiDataFile,
    LEGACY_MIGRATION_COMPLETE_KEY,
} from '@/src/storage/findNativeDataFiles';
import { runLegacyCalendarDataMigration } from '@/src/storage/legacyMigration';
import {
    getAgreedToToS,
    ONBOARDING_REQUIRED_EVENT,
} from '@/src/storage/onboardingStorage';
import { getPinCode, getSafetyPin } from '@/src/storage/pinStorage';
import { getTranslation } from '@/src/translations/getTranslation';
import { exitApp } from '@/src/utils/exitApp';
import {
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    useFonts,
} from '@expo-google-fonts/inter';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import dayjs from 'dayjs'; //TODO: dayjs has known timezone issues, might need to use a different library
import * as Notifications from 'expo-notifications';
import { router, Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Alert, AppState, DeviceEventEmitter, StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export const unstable_settings = {
    anchor: '(tabs)',
};

const queryClient = new QueryClient();

void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
    const [fontsLoaded] = useFonts({
        Inter_400Regular,
        Inter_500Medium,
        Inter_600SemiBold,
        Inter_700Bold,
    });

    const { dataStorage, removeStorage, saveWithKey, getByKey } = useLocalStorage();

    // ── PIN lock screen state ────────────────────────────────────────
    const [lockVisible, setLockVisible] = useState(false);
    const [fakeErrorVisible, setFakeErrorVisible] = useState(false);
    const [pinError, setPinError] = useState<string | undefined>(undefined);
    const [showSplashOverlay, setShowSplashOverlay] = useState(false);
    /** False until the initial AsyncStorage PIN read finishes — avoids painting the app unlocked. */
    const [pinCheckReady, setPinCheckReady] = useState(false);
    /** False until agreedToToS is read — avoids painting tabs before onboarding. */
    const [tosCheckReady, setTosCheckReady] = useState(false);
    const [needsOnboarding, setNeedsOnboarding] = useState(false);
    const storedPinRef = useRef<string | null>(null);
    const isFreshStartRef = useRef(true);
    /** Set when leaving active (app switcher / background); cleared after lock is shown on resume. */
    const shouldLockOnResumeRef = useRef(false);


    useEffect(() => {
        (async () => {
            const legacyMigrationComplete = await AsyncStorage.getItem(LEGACY_MIGRATION_COMPLETE_KEY);
            if (!legacyMigrationComplete) {
                try {
                    try {
                        const count = await runLegacyCalendarDataMigration();
                        console.log(`[App] Legacy migration complete — ${count} rows migrated`);
                    } catch (err) {
                        console.error('[App] Legacy calendar migration failed:', err);
                    } 
                    // PIN migration.
                    try {
                        await findEukiDataFile();
                    } catch (err) {
                        console.error(
                        `[App] PIN migration failed with error: ${err}):`, err)
                    } 
                } catch (err) {
                    console.error('[App] Migration failed');
                } finally {
                    await deleteLegacyData();
                    await AsyncStorage.setItem(LEGACY_MIGRATION_COMPLETE_KEY, 'true');
                    await loadCycleSettings();
                    // Rebuild CycleData + insights metrics from migrated period bleeding
                    // so Insights can show stats when tracking + prediction are on.
                    try {
                        const [trackPeriodAllowed, periodPredictionAllowed] = await Promise.all([
                            getIsTrackPeriodAllowed(),
                            getIsPeriodPredictionAllowed(),
                        ]);
                        if (trackPeriodAllowed && periodPredictionAllowed) {
                            await recalculateInsights();
                            console.log('[App] Insights recalculated after legacy migration');
                        }
                    } catch (err) {
                        console.error('[App] Insights recalculation after migration failed:', err);
                    }
                    console.log('[App] Migration complete');
                }
            }

            const [pin, agreed] = await Promise.all([getPinCode(), getAgreedToToS()]);
            storedPinRef.current = pin;
            if (pin) {
                setLockVisible(true);
            }
            setNeedsOnboarding(!agreed);
            setPinCheckReady(true);
            setTosCheckReady(true);
        })();
    }, []);

    useEffect(() => {
        // Keep native splash until fonts + PIN + ToS gates resolve.
        if (fontsLoaded && pinCheckReady && tosCheckReady) {
            void SplashScreen.hideAsync();
        }
    }, [fontsLoaded, pinCheckReady, tosCheckReady]);

    useEffect(() => {
        const sub = DeviceEventEmitter.addListener(ONBOARDING_REQUIRED_EVENT, () => {
            storedPinRef.current = null;
            setLockVisible(false);
            setFakeErrorVisible(false);
            setPinError(undefined);
            // Remount overlay even if it was already visible.
            setNeedsOnboarding(false);
            requestAnimationFrame(() => setNeedsOnboarding(true));
        });
        return () => sub.remove();
    }, []);

    useEffect(() => {
        const subscription = AppState.addEventListener('change', async (nextState) => {
            if (nextState === 'inactive' || nextState === 'background') {
                shouldLockOnResumeRef.current = true;
                setShowSplashOverlay(true);
            } else if (nextState === 'active') {
                if (shouldLockOnResumeRef.current) {
                    shouldLockOnResumeRef.current = false;
                    const pin = await getPinCode();
                    storedPinRef.current = pin;
                    if (pin) {
                        isFreshStartRef.current = false;
                        setPinError(undefined);
                        setFakeErrorVisible(false);
                        // Show lock before removing splash so the app never flashes unlocked.
                        setLockVisible(true);
                        setShowSplashOverlay(false);
                    } else {
                        setLockVisible(false);
                        setShowSplashOverlay(false);
                    }
                } else {
                    setShowSplashOverlay(false);
                }
            }
        });
        return () => subscription.remove();
    }, []);

    // Auto-delete on app open
    useEffect(() => {
        (async () => {
            try {
                const period = await getAutoDeletionPeriod();
                if (period) {
                    const cutoff = periodToCutoffDate(period);
                    await deleteCalendarDaysBefore(cutoff);
                    await recalculateInsights();
                }
            } catch (err) {
                console.error('[App] Auto-delete failed:', err);
            }
        })();
    }, []);

    const handlePinSubmit = useCallback(async (enteredPin: string) => {
        const storedPin = (await getPinCode()) ?? storedPinRef.current;
        storedPinRef.current = storedPin;
        if (!storedPin) return;

        const safetyPin = getSafetyPin(storedPin);

        if (enteredPin === storedPin) {
            // Real PIN (1111 when that is the user's PIN) → unlock
            setFakeErrorVisible(false);
            setLockVisible(false);
            setPinError(undefined);
            if (isFreshStartRef.current) {
                isFreshStartRef.current = false;
            }
        } else if (enteredPin === safetyPin) {
            // Safety PIN (2222 when user PIN is 1111; otherwise 1111) → fake error
            setLockVisible(false);
            setPinError(undefined);
            setFakeErrorVisible(true);
        } else {
            setPinError(getTranslation('Global-PIN_IncorrectError'));
        }
    }, []);

    const handleFakeErrorDismiss = useCallback(() => {
        setFakeErrorVisible(false);
        exitApp();
    }, []);

    // Register Dismiss / View actions on the system notification (background).
    useEffect(() => {
        void registerNotificationPresentation();
    }, []);

    // Foreground: native centered alert (same look as iOS UIAlertController).
    useEffect(() => {
        setForegroundAlertPresenter((notification) => {
            const data = notification.request.content.data as
                | { type?: string; id?: string }
                | undefined;
            const message =
                data?.type === 'reminder'
                    ? REMINDER_NOTIFICATION_BODY
                    : APPOINTMENT_NOTIFICATION_BODY;
            const route = getRouteForNotificationData(data);

            Alert.alert(message, undefined, [
                {
                    text: getTranslation('dismiss'),
                    style: 'cancel',
                    onPress: () => {
                        void dismissAlertAndSyncBadge(notification.request.identifier);
                    },
                },
                {
                    text: getTranslation('Global-Alert_View'),
                    style: 'default',
                    onPress: () => {
                        void clearAppBadge();
                        router.navigate(route);
                    },
                },
            ]);
        });
        return () => setForegroundAlertPresenter(null);
    }, []);

    // View (or notification tap) — open Appointments or Reminders.
    // Also handles a cold start from a killed app via the last response.
    useEffect(() => {
        const handledKeys = new Set<string>();

        const openFromResponse = (response: Notifications.NotificationResponse | null) => {
            if (!response || !shouldOpenAppFromNotificationResponse(response)) return;

            const key = `${response.notification.request.identifier}:${response.actionIdentifier}`;
            if (handledKeys.has(key)) return;
            handledKeys.add(key);

            const data = response.notification.request.content.data as
                | { type?: string; id?: string }
                | undefined;
            const route = getRouteForNotificationData(data);
            // Wait for the root navigator so a killed-app launch can route.
            setTimeout(() => {
                void clearAppBadge();
                router.navigate(route);
                void Notifications.clearLastNotificationResponseAsync();
            }, 400);
        };

        void Notifications.getLastNotificationResponseAsync().then(openFromResponse);

        const sub = Notifications.addNotificationResponseReceivedListener(openFromResponse);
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

    // Calendar/policy bootstrap. Legacy PIN migration runs in the mount gate above
    // (before onboarding path / lock decisions) and is guarded by the same flag.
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

    // Keep the native splash up until fonts + PIN + ToS checks are ready. Otherwise
    // the tabs can paint before lock/onboarding overlays.
    if (!fontsLoaded || !pinCheckReady || !tosCheckReady) {
        return null;
    }

    return (
        <GestureHandlerRootView style={styles.root}>
            <SafeAreaProvider>
                    <QueryClientProvider client={queryClient}>
                        <Stack>
                            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                        </Stack>
                        <StatusBar
                            style="dark"
                        />
                    </QueryClientProvider>
            </SafeAreaProvider>

            {showSplashOverlay ? <SplashPrivacyOverlay /> : null}

            {needsOnboarding ? (
                <OnboardingOverlay onComplete={() => setNeedsOnboarding(false)} />
            ) : null}

            {lockVisible ? (
                <PinLockScreen
                    errorMessage={pinError}
                    onSubmit={handlePinSubmit}
                    onDismissError={() => setPinError(undefined)}
                />
            ) : null}

            {fakeErrorVisible ? (
                <FakeErrorScreen onDismiss={handleFakeErrorDismiss} />
            ) : null}
        </GestureHandlerRootView>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
    },
});
