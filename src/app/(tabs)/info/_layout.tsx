import { lightColors } from '@/src/theme/colors';
import { Stack } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import React from 'react';

export default function InfoLayout() {
    return (
        <SQLiteProvider databaseName="zipcode.db" assetSource={{ assetId: require('@/src/storage/zipcode.db')}}>
        <Stack
            screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: lightColors.white },
            }}
        >
            <Stack.Screen name="index" options={{ title: 'Info' }} />
            <Stack.Screen name="info-search" options={{ title: 'Info Search' }} />
        </Stack>
        </SQLiteProvider>
    );
}

