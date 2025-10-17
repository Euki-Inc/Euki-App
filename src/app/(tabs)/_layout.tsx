// import { Tabs } from 'expo-router';
// import { TabList, Tabs, TabSlot } from 'expo-router/ui';
import { NavBar } from '@/src/components/navTab/NavBar';
import { useColorScheme } from '@/src/hooks/use-color-scheme';
import { Tabs } from "expo-router";
import React from 'react';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  //TODO: Comeback to resetting navigation on tab switch https://docs.expo.dev/router/advanced/custom-tabs/#resetting-navigation

  // return (
  //   <Tabs
  //     screenOptions={{
  //       tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
  //       headerShown: false,
  //       tabBarButton: HapticTab,
  //     }}>
  //     <Tabs.Screen
  //       name="index"
  //       options={{
  //         title: 'Home',
  //         tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
  //       }}
  //     />
  //     <Tabs.Screen
  //       name="explore"
  //       options={{
  //         title: 'Explore',
  //         tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
  //       }}
  //     />
  //   </Tabs>
  // );

  return (
    <Tabs tabBar={props => <NavBar {...props} />}>
      {/* <TabSlot />
      <TabList >
        

      </TabList> */}
    </Tabs>
  );
}

