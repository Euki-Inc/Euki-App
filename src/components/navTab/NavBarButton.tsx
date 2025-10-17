import React from "react";
import { Image, ImageSourcePropType, Text, TouchableOpacity, View } from "react-native";
import { NavBarButtonStyles, NavBarIconStyles } from "./NavBarStyles";
export type TabNameType = 'Cycle' | 'Calendar' | 'Tracking' | 'Unfo' | 'Privacy';


type NavBarButtonPropsType = {
    id: string;
    name: TabNameType;
    index: number;
    isActive: boolean;
    isCenter: boolean;
    handleTabPress: (name: string, key: string, index: number, isActive: boolean) => void 
}


const iconSources = {
  index: require('@/src/assets/images/cycle.png'),
  calendar: require('@/src/assets/images/calendar.png'),
  track: require('@/src/assets/images/track.png'),
  info: require('@/src/assets/images/info.png'),
  privacy: require('@/src/assets/images/privacy.png'),
};

const tabNames = {
  index: 'Cycle',
  track: 'Track',
  calendar: 'Calendar',
  info: 'Info',
  privacy: 'Privacy',
};


// TODO: Update icons for Active Tab, get Info icon on normal inActive State
export const NavBarButton = ({ isCenter, isActive, handleTabPress, name, id, index }: NavBarButtonPropsType) => {
    const iconStyle = name && NavBarIconStyles[`${name}Icon` as keyof typeof NavBarIconStyles];
    const iconSource:string = name && iconSources[name as keyof typeof iconSources];
    const tabName = name && tabNames[name as keyof typeof tabNames];
    console.log("active button ", name, isActive)
    if (isCenter) {
      console.log('center button')
    return (
        <TouchableOpacity
          key={id}
          style={NavBarButtonStyles.centerTabContainer}
          onPress={() => handleTabPress(name, id,index, isActive)}
        >
          <View style={{ position: 'relative', width: '100%', height: '100%' }}>
            <Image
              source={require('@/src/assets/images/track.png')}
              style={{ width: 36, height: 36, position: 'absolute', top: -8, alignSelf: 'center' }}
              resizeMode="contain"
            />
            <Text style={[NavBarButtonStyles.tabLabel, isActive && NavBarButtonStyles.activeTabLabel, { position: 'absolute', bottom: -6.8, alignSelf: 'center', paddingRight:1 }]}>
              {tabName}
            </Text>
          </View>
        </TouchableOpacity>
    )}

    if (name === 'Info' as TabNameType) {
      console.log('info button')
        return (
          <TouchableOpacity
            key={id}
            style={NavBarButtonStyles.tabItem}
            onPress={() => handleTabPress(name, id, index, isActive)}
          >
            <View style={{ position: 'relative', width: '100%', height: '100%' }}>
              <Image
                source={require('@/src/assets/images/info.png')}
                style={{ width: 72, height: 72, position: 'absolute', top: -23, alignSelf: 'center' }}
                resizeMode="contain"
              />
              <Text style={[NavBarButtonStyles.tabLabel, isActive && NavBarButtonStyles.activeTabLabel, { position: 'absolute', bottom: 9.2, alignSelf: 'center', paddingRight: 1 }]}>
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
          <Image
                source={iconSource as ImageSourcePropType}
                style={iconStyle}
                resizeMode="contain"
              /> 
            <Text style={[
              NavBarButtonStyles.tabLabel, 
              isActive && NavBarButtonStyles.activeTabLabel, 
              name === 'Cycle' ? { position: 'absolute', bottom: 9.2, alignSelf: 'center', paddingRight:1 } :
              name === 'Calendar' ? { position: 'absolute', bottom: 9.2, alignSelf: 'center', paddingRight:1 } :
              name === 'Privacy' ? { position: 'absolute', bottom: 9.2, alignSelf: 'center', paddingRight:1 } : 
              { position: 'absolute', bottom: 5, alignSelf: 'center' }
            ]}>
              {tabName}
            </Text>
          </View>
        </TouchableOpacity>
      );

}
