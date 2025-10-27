import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { NavBarButton, TabNameType } from './NavBarButton';

export interface TabItem {
    id: string;
    icon: string;
    label: string;
    route?: string;
    nativeTab?: number;
    onPress?: () => void;
    isActive?: boolean;
}

type RouteType = {
    key: string;
    name: string;
    params: any;
    path: string;
};

type NavBarStateType = {
    history: { key: string; type: string }[];
    index: number;
    key: string;
    preloadedRouteKeys: string[];
    routeNames: string[];
    routes: RouteType[];
    stale: boolean;
    type: string;
};

type NavBarPropsType = {
    activeTab: string;
};

export const NavBar = ({ state, navigation }: any) => {
    const [activeTab, setActiveTab] = useState<number>(state.index);

    //TODO: Add translations
    // const { translations } = useContext(LocalizationContext);
    // const tabs: TabItem[] = [
    //     {
    //       id: 'cycle',
    //       icon: 'cycle.png',
    //       label: 'Cycle',
    //       nativeTab: 0,
    //       onPress: () => console.log('navigate to cycle'),
    //     },
    //     {
    //       id: 'calendar',
    //       icon: 'calendar.png',
    //       label: 'Calendar',
    //       nativeTab: 1,
    //       onPress: () => console.log('navigate to calendar'),
    //     },
    //     {
    //       id: 'tracking',
    //       icon: 'track.png',
    //       label: 'Track',
    //       nativeTab: 2,
    //       onPress: () => console.log('navigate to tracking'),
    //     },
    //     {
    //       id: 'info',
    //       icon: 'infox.png',
    //       label: 'Info',
    //       onPress: () => console.log('navigate to info'),
    //     },
    //     {
    //       id: 'privacy',
    //       icon: 'privacy.png',
    //       label: 'Privacy',
    //       nativeTab: 4,
    //       onPress: () => console.log('navigate to settings'),
    //     },
    //   ];

    const handleTabPress = (name: string, key: string, index: number, isActive: boolean) => {
        console.log('handleTabPress received from navBar', name, key, index, isActive);
        const event = navigation.emit({
            type: 'tabPress',
            target: key,
            canPreventDefault: true,
        });

        if (!isActive && !event.defaultPrevented) {
            setActiveTab(index);
            navigation.navigate(name);
        }
    };

    const renderTabItem = (route: RouteType, index: number) => {
        const isActive: boolean = state.index === index;
        const isCenter = index === 2;

        return (
            <NavBarButton
                key={route.key}
                id={route.key}
                name={route.name as TabNameType}
                isActive={isActive}
                handleTabPress={handleTabPress}
                isCenter={isCenter}
                index={index}
            />
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.topBorder} />
            <View style={styles.tabBar}>
                {state.routes.map((route: RouteType, index: number) => renderTabItem(route, index))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        height: 75,
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'transparent',
    },
    topBorder: {
        height: 1,
        backgroundColor: 'black',
        marginTop: 7, // tab_bar_padding: 7dp
    },
    tabBar: {
        flexDirection: 'row',
        flex: 1,
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: '#fbfbfb',
    },
    tabItem: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingVertical: 8,
    },
    tabContent: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    tabIcon: {
        width: 24,
        height: 24,
    },
    activeTabIcon: {
        // El icono activo mantiene el mismo tamaño
    },
    separator: {
        width: '100%',
        height: 4, // 4dp como en el layout nativo
        backgroundColor: 'transparent',
        marginTop: 3, // 3dp como en el layout nativo
    },
    activeSeparator: {
        backgroundColor: 'transparent', // En el nativo no cambia
    },
});
