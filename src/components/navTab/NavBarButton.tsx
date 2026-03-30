import {
    CalendarIcon,
    CycleIcon,
    InfoIcon,
    InsightsTabIcon,
    MoreTabIcon,
} from '@/src/assets/images/svg/index';
import React from 'react';
import { StyleProp, Text, TextStyle, TouchableOpacity, View } from 'react-native';
import { NavBarButtonLayoutStyles, NavBarButtonTextStyles } from './NavBarStyles';

export type TabRouteName = 'index' | 'calendar' | 'insights' | 'info' | 'more';

type NavBarButtonPropsType = {
    id: string;
    routeName: TabRouteName;
    index: number;
    isActive: boolean;
    handleTabPress: (name: string, key: string, index: number, isActive: boolean) => void;
};

const TAB_LABELS: Record<TabRouteName, string> = {
    index: 'Home',
    calendar: 'Calendar',
    insights: 'Insights',
    info: 'Info',
    more: 'More',
};

const NavIcon = ({ isActive, routeName }: { isActive: boolean; routeName: TabRouteName }) => {
    const icons: Record<TabRouteName, React.ReactElement> = {
        index: <CycleIcon isActive={isActive} />,
        calendar: <CalendarIcon isActive={isActive} />,
        track: <InsightsTabIcon isActive={isActive} />,
        info: <InfoIcon isActive={isActive} />,
        privacy: <MoreTabIcon isActive={isActive} />,
    };
    return icons[routeName];
};

export const NavBarButton = ({ isActive, handleTabPress, routeName, id, index }: NavBarButtonPropsType) => {
    const label = TAB_LABELS[routeName];
    const labelStyle: StyleProp<TextStyle> = [
        NavBarButtonTextStyles.tabLabel,
        isActive ? NavBarButtonTextStyles.tabLabelActive : null,
    ];

    return (
        <TouchableOpacity
            style={NavBarButtonLayoutStyles.tabColumn}
            onPress={() => handleTabPress(routeName, id, index, isActive)}
            activeOpacity={0.7}
        >
            <View style={NavBarButtonLayoutStyles.iconWrap}>
                <NavIcon isActive={isActive} routeName={routeName} />
            </View>
            <Text style={labelStyle}>{label}</Text>
        </TouchableOpacity>
    );
};
