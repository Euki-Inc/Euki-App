import { CalendarIcon, CycleIcon, InfoIcon, PrivacyIcon } from '@/src/assets/images/svg/index';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { NavBarButtonStyles, NavBarIconStyles } from './NavBarStyles';

export type TabNameType = 'Cycle' | 'Calendar' | 'Tracking' | 'Unfo' | 'Privacy';

type NavBarButtonPropsType = {
    id: string;
    name: TabNameType;
    index: number;
    isActive: boolean;
    isCenter: boolean;
    handleTabPress: (name: string, key: string, index: number, isActive: boolean) => void;
};

const NavIcon = ({ isActive, iconName }: { isActive: boolean; iconName: string }) => {
    const icons = {
        index: <CycleIcon isActive={isActive} />,
        calendar: <CalendarIcon isActive={isActive} />,
        info: <InfoIcon isActive={isActive} />,
        privacy: <PrivacyIcon isActive={isActive} />,
    };

    return icons[iconName as keyof typeof icons];
};

const tabNames = {
    index: 'Cycle',
    track: 'Track',
    calendar: 'Calendar',
    info: 'Info',
    privacy: 'Privacy',
};

export const NavBarButton = ({
    isCenter,
    isActive,
    handleTabPress,
    name,
    id,
    index,
}: NavBarButtonPropsType) => {
    const iconStyle = name && NavBarIconStyles[`${name}Icon` as keyof typeof NavBarIconStyles];
    const tabName = name && tabNames[name as keyof typeof tabNames];

    if (isCenter) {
        return (
            <TouchableOpacity
                key={id}
                style={NavBarButtonStyles.centerTabContainer}
                onPress={() => handleTabPress(name, id, index, isActive)}
            >
                <View style={{ position: 'relative', width: '100%', height: '100%' }}>
                    <Image
                        source={require('@/src/assets/images/track.png')}
                        style={{
                            width: 36,
                            height: 36,
                            position: 'absolute',
                            top: -8,
                            alignSelf: 'center',
                        }}
                        resizeMode="contain"
                    />
                    <Text
                        style={[
                            NavBarButtonStyles.tabLabel,
                            isActive && NavBarButtonStyles.activeTabLabel,
                            {
                                position: 'absolute',
                                bottom: -6.8,
                                alignSelf: 'center',
                                paddingRight: 1,
                            },
                        ]}
                    >
                        {tabName}
                    </Text>
                </View>
            </TouchableOpacity>
        );
    }

    return (
        <TouchableOpacity
            key={id}
            style={NavBarButtonStyles.tabItem}
            onPress={() => handleTabPress(name, id, index, isActive)}
        >
            <View style={{ position: 'relative', width: '100%', height: '100%' }}>
                {isActive && (
                    <Image
                        source={require('@/src/assets/images/navBarActiveAccent.png')}
                        style={{
                            width: 68,
                            height: 68,
                            bottom: 15,
                            flexShrink: 0,
                            alignSelf: 'center',
                        }}
                        resizeMode="contain"
                    />
                )}
                <View
                    style={{
                        position: 'absolute',
                        bottom: 25,
                        alignSelf: 'center',
                        paddingRight: 1,
                    }}
                >
                    <NavIcon isActive={isActive} iconName={name} />
                </View>
                <Text
                    style={[
                        NavBarButtonStyles.tabLabel,
                        isActive && NavBarButtonStyles.activeTabLabel,
                        name === 'Cycle'
                            ? {
                                  position: 'absolute',
                                  bottom: 9.2,
                                  alignSelf: 'center',
                                  paddingRight: 1,
                              }
                            : name === 'Calendar'
                              ? {
                                    position: 'absolute',
                                    bottom: 9.2,
                                    alignSelf: 'center',
                                    paddingRight: 1,
                                }
                              : name === 'Privacy'
                                ? {
                                      position: 'absolute',
                                      bottom: 9.2,
                                      alignSelf: 'center',
                                      paddingRight: 1,
                                  }
                                : { position: 'absolute', bottom: 5, alignSelf: 'center' },
                    ]}
                >
                    {tabName}
                </Text>
            </View>
        </TouchableOpacity>
    );
};
