// import { Tabs } from 'expo-router';
// import { TabList, Tabs, TabSlot } from 'expo-router/ui';
import { NavBar } from '@/src/components/navTab/NavBar';
import { Tabs } from 'expo-router';
import React from 'react';

export default function TabLayout() {
    //TODO: Comeback to resetting navigation on tab switch https://docs.expo.dev/router/advanced/custom-tabs/#resetting-navigation

    return (
        <Tabs tabBar={(props) => <NavBar {...props} screenOptions={{ headerShown: false }}/>}>
            <Tabs.Screen name="index" options={{ title: 'Cycle' }} />
            <Tabs.Screen name="calendar" options={{ title: 'Calendar' }} />
            <Tabs.Screen name="track" options={{ title: 'Track' }} />
            <Tabs.Screen name="info" options={{ title: 'Info', headerShown: false }} />
            <Tabs.Screen name="privacy" options={{ title: 'Privacy' }} />
        </Tabs>
    );
}
