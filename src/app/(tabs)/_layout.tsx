import { NavBar } from '@/src/components/navTab/NavBar';
import { lightColors } from '@/src/theme/colors';
import { Tabs } from 'expo-router';

/** Deep-link / back destination for this tabs group (replaces `initialRouteName`). */
export const unstable_settings = {
    anchor: 'index',
};

export default function TabLayout() {
    return (
        <Tabs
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
            {/*
              Keep these as normal declared tabs (no href:null).
              In Expo Router 58, href:null → hidden:true and redirects away when focused.
              NavBar only renders MAIN_TAB_ROUTES, so these stay off the tab bar UI.
            */}
            <Tabs.Screen name="appointments" options={{ title: 'Appointments' }} />
            <Tabs.Screen name="reminders" options={{ title: 'Reminders' }} />
            <Tabs.Screen name="webview" options={{ title: 'WebView' }} />
        </Tabs>
    );
}
