import { Stack } from 'expo-router';
import React from 'react';

export default function InfoLayout() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ title: 'Info', headerShown: false }} />
            <Stack.Screen name="info-search" options={{ title: 'Info Search' }} />
        </Stack>
    );
}
