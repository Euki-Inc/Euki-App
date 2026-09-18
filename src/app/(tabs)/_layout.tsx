// import { Tabs } from 'expo-router';
// import { TabList, Tabs, TabSlot } from 'expo-router/ui';
import { NavBar } from '@/src/components/navTab/NavBar';
import { lightColors } from '@/src/theme/colors';
import { Tabs } from 'expo-router';
export default function TabLayout() {
    return (
        <Tabs
            initialRouteName="index"
            tabBar={(props) => <NavBar {...props} />}
            screenOptions={{
                headerShown: false,
                lazy: true,
                sceneStyle: { backgroundColor: lightColors.white },
            }}
        >
            <Tabs.Screen name="index" options={{ title: 'Home' }} />
            <Tabs.Screen name="calendar" options={{ title: 'Calendar' }} />
            <Tabs.Screen name="insights" options={{ title: 'Insights' }} />
            <Tabs.Screen name="info" options={{ title: 'Info', headerShown: false }} />
            <Tabs.Screen name="more" options={{ title: 'More' }} />
            {/* Stack-style screens inside tabs so the tab bar stays visible */}
            <Tabs.Screen name="appointments" options={{ href: null }} />
            <Tabs.Screen name="reminders" options={{ href: null }} />
            <Tabs.Screen name="webview" options={{ href: null }} />
        </Tabs>
    );
}
