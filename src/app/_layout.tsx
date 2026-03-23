// import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';
//TODO: Add Localization provider
import Colors from '@/src/components/styles/colors';
import useLocalStorage from '@/src/hooks/useLocalStorage';
import {
    getGestationalLimits,
    getPolicyMinors,
    getWaitingPeriods,
} from '@/src/services/policyService';
import { findEukiDataFile } from '@/src/storage/findNativeDataFiles';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import dayjs from 'dayjs'; //TODO: dayjs has known timezone issues, might need to use a different library

export const unstable_settings = {
    anchor: '(tabs)',
};

const queryClient = new QueryClient();

export default function RootLayout() {
    const { dataStorage, removeStorage, saveWithKey, getByKey } = useLocalStorage();
    // const docPath = Paths.document.uri;
    // const dbPath = `${docPath}calendar.db`;
    // const file = new File(docPath + 'calendar.db');
    // console.log("FILE INFO", file.info());
    // const [currentScreen, setCurrentScreen] = useState<string>('');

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
        (async () => {
            await findEukiDataFile()
        })();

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

    return (
        
        <SafeAreaProvider>
            {/* <SQLiteProvider databaseName='calendar.db' directory={docPath}> */}
            {/* <SQLiteProvider databaseName="zipcode.db" assetSource={{ assetId: require('@/src/assets/zipcode.db')}}> */}
                <QueryClientProvider client={queryClient}>
                    <Stack>
                        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                    </Stack>
                    <StatusBar   
                        backgroundColor={Colors.Gray1}
                    />
                </QueryClientProvider>
            {/* </SQLiteProvider> */}
        </SafeAreaProvider>
    );
}