import { Stack } from 'expo-router';
import React from 'react';

export default function InfoLayout() {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" options={{ title: 'Info' }} />
            <Stack.Screen name="info-search" options={{ title: 'Info Search' }} />
        </Stack>
    );
}
