import { lightColors } from '@/src/theme/colors';
import { spacing } from '@/src/theme/spacing';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NavBarButton, TabRouteName } from './NavBarButton';

type RouteType = {
    key: string;
    name: string;
    params: any;
    path: string;
};

export const NavBar = ({ state, navigation }: any) => {
    const insets = useSafeAreaInsets();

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
        <View style={[styles.wrapper, { paddingBottom: Math.min(insets.bottom, spacing.sm) }]}>
            <View style={styles.inner}>
                <View style={styles.row}>
                    {state.routes.map((route: RouteType, index: number) => (
                        <NavBarButton
                            key={route.key}
                            id={route.key}
                            routeName={route.name as TabRouteName}
                            isActive={state.index === index}
                            handleTabPress={handleTabPress}
                            index={index}
                        />
                    ))}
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
