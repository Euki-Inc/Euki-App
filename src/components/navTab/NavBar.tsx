import { lightColors } from '@/src/theme/colors';
import { spacing } from '@/src/theme/spacing';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NavBarButton, TabRouteName } from './NavBarButton';

type RouteType = {
    key: string;
    name: string;
    params: any;
    path: string;
};

/** Main tab icons only — appointments/reminders stay in the tabs navigator but are not tab buttons. */
const MAIN_TAB_ROUTES: TabRouteName[] = ['index', 'calendar', 'insights', 'info', 'more'];

export const NavBar = ({ state, navigation }: any) => {
    const insets = useSafeAreaInsets();

    const currentRouteName = state.routes[state.index]?.name as string | undefined;
    // Design highlights Calendar while on appointments/reminders list screens.
    const activeTabName: TabRouteName =
        currentRouteName === 'appointments' || currentRouteName === 'reminders'
            ? 'calendar'
            : MAIN_TAB_ROUTES.includes(currentRouteName as TabRouteName)
              ? (currentRouteName as TabRouteName)
              : 'index';

    const handleTabPress = (name: string, key: string, index: number, isActive: boolean) => {
        const event = navigation.emit({
            type: 'tabPress',
            target: key,
            canPreventDefault: true,
        });

        if (!isActive && !event.defaultPrevented) {
            navigation.navigate(name);
        }
    };

    return (
        <View style={[styles.wrapper, { paddingBottom: Math.max(insets.bottom, spacing.sm) }]}>
            <View style={styles.inner}>
                <View style={styles.row}>
                    {MAIN_TAB_ROUTES.map((routeName) => {
                        const routeIndex = state.routes.findIndex(
                            (route: RouteType) => route.name === routeName,
                        );
                        if (routeIndex < 0) return null;
                        const route = state.routes[routeIndex] as RouteType;
                        return (
                            <NavBarButton
                                key={route.key}
                                id={route.key}
                                routeName={routeName}
                                isActive={activeTabName === routeName}
                                handleTabPress={handleTabPress}
                                index={routeIndex}
                            />
                        );
                    })}
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        backgroundColor: lightColors.white,
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: 'rgba(0, 0, 0, 0.12)',
        shadowColor: lightColors.black,
        shadowOffset: { width: 0, height: -1 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 8,
    },
    inner: {
        paddingHorizontal: spacing.md,
        paddingTop: spacing.sm,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
    },
});
