import { Stack } from 'expo-router';
import React from 'react';

export default function MenstrualCycle() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ title: 'Menstruation', headerShown: false }} />
            {/* <Stack.Screen name="info-search" options={{title: "Info Search"}} /> */}
        </Stack>
    );
}
