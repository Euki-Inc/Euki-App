import {
    CalendarIcon,
    CycleIcon,
    InfoIcon,
    InsightsTabIcon,
    MoreTabIcon,
} from '@/src/assets/images/svg/index';
import { getTranslation } from '@/src/translations/getTranslation';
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

const TAB_LABEL_KEYS: Record<TabRouteName, string> = {
    index: 'Global-NavBar_HomeLabel',
    calendar: 'Global-NavBar_CalendarLabel',
    insights: 'Global-NavBar_InsightsLabel',
    info: 'Global-NavBar_InfoLabel',
    more: 'Global-NavBar_MoreLabel',
};

const NavIcon = ({ isActive, routeName }: { isActive: boolean; routeName: TabRouteName }) => {
    const icons: Record<TabRouteName, React.ReactElement> = {
        index: <CycleIcon isActive={isActive} />,
        calendar: <CalendarIcon isActive={isActive} />,
        insights: <InsightsTabIcon isActive={isActive} />,
        info: <InfoIcon isActive={isActive} />,
        more: <MoreTabIcon isActive={isActive} />,
    };
    return icons[routeName];
};

export const NavBarButton = ({ isActive, handleTabPress, routeName, id, index }: NavBarButtonPropsType) => {
    const label = getTranslation(TAB_LABEL_KEYS[routeName]);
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
