import { Image, Text, TouchableOpacity, View } from "react-native";
import Svg, { Path } from 'react-native-svg';
import { TabItem } from "./NavBar";
import { NavBarButtonStyles } from "./NavBarStyles";


type NavBarButtonPropsType = {
    tab: TabItem;
    isActive: boolean;
    handleTabPress: (tab: TabItem) => void 
}

export const NavBarButton = ({ tab, isActive, handleTabPress }: NavBarButtonPropsType) => {
    // console.log("tab id", tab.id, typeof tab.id)
    const isCenter = tab.id === "tracking";

    if (isCenter) {
    return (
        <TouchableOpacity
          key={tab.id}
          style={NavBarButtonStyles.centerTabContainer}
          onPress={() => handleTabPress(tab)}
        >
          <View style={{ position: 'relative', width: '100%', height: '100%' }}>
            <Image
              source={require('@/src/assets/images/track.png')}
              style={{ width: 36, height: 36, position: 'absolute', top: -8, alignSelf: 'center' }}
              resizeMode="contain"
            />
            <Text style={[NavBarButtonStyles.tabLabel, isActive && NavBarButtonStyles.activeTabLabel, { position: 'absolute', bottom: -6.8, alignSelf: 'center', paddingRight:1 }]}>
              {tab.label}
            </Text>
          </View>
        </TouchableOpacity>
    )}

    if (tab.id === 'info') {
        return (
          <TouchableOpacity
            key={tab.id}
            style={NavBarButtonStyles.tabItem}
            onPress={() => handleTabPress(tab)}
          >
            <View style={{ position: 'relative', width: '100%', height: '100%' }}>
              <Image
                source={require('@/src/assets/images/info.png')}
                style={{ width: 72, height: 72, position: 'absolute', top: -23, alignSelf: 'center' }}
                resizeMode="contain"
              />
              <Text style={[NavBarButtonStyles.tabLabel, isActive && NavBarButtonStyles.activeTabLabel, { position: 'absolute', bottom: 9.2, alignSelf: 'center', paddingRight: 1 }]}>
                {tab.label}
              </Text>
            </View>
          </TouchableOpacity>
        );
      }
  
      return (
        <TouchableOpacity
          key={tab.id}
          style={NavBarButtonStyles.tabItem}
          onPress={() => handleTabPress(tab)}
        >
          <View style={{ position: 'relative', width: '100%', height: '100%' }}>
            {tab.icon === 'cycle.png' ? (
              <Image
                source={require('@/src/assets/images/cycle.png')}
                style={{ width: 20, height: 20, position: 'absolute', top: 3, alignSelf: 'center' }}
                resizeMode="contain"
              />
            ) : tab.icon === 'calendar.png' ? (
              <Image
                source={require('@/src/assets/images/calendar.png')}
                style={{ width: 18, height: 18, position: 'absolute', top: 4, alignSelf: 'center' }}
                resizeMode="contain"
              />
            ) : tab.icon === 'track.png' ? (
              <Image
                source={require('@/src/assets/images/track.png')}
                style={[NavBarButtonStyles.tabIcon, isActive && NavBarButtonStyles.activeTabIcon, { position: 'absolute', top: 12, alignSelf: 'center' }]}
                resizeMode="contain"
              />
            ) : tab.icon === 'privacy.png' ? (
              <Image
                source={require('@/src/assets/images/privacy.png')}
                style={{ width: 24, height: 24, position: 'absolute', top: 1, alignSelf: 'center' }}
                resizeMode="contain"
              />
            ) : (
              <Svg width={24} height={24} viewBox="0 0 24 24" style={{ position: 'absolute', top: 12, alignSelf: 'center' }}>
                <Path
                  d={tab.icon}
                  fill={isActive ? "#000000" : "#000000"}
                />
              </Svg>
            )}
            <Text style={[
              NavBarButtonStyles.tabLabel, 
              isActive && NavBarButtonStyles.activeTabLabel, 
              tab.id === 'cycle' ? { position: 'absolute', bottom: 9.2, alignSelf: 'center', paddingRight:1 } :
              tab.id === 'calendar' ? { position: 'absolute', bottom: 9.2, alignSelf: 'center', paddingRight:1 } :
              tab.id === 'privacy' ? { position: 'absolute', bottom: 9.2, alignSelf: 'center', paddingRight:1 } : 
              { position: 'absolute', bottom: 5, alignSelf: 'center' }
            ]}>
              {tab.label}
            </Text>
          </View>
        </TouchableOpacity>
      );

}
