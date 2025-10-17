import React from 'react';
import { StyleSheet, View } from 'react-native';
import { NavBarButton } from './NavBarButton';

export interface TabItem {
    id: string;
    icon: string;
    label: string;
    route?: string;
    nativeTab?: number;
    onPress?: () => void;
    isActive?: boolean;
  }

type NavBarPropsType = {
    activeTab: string;
}

export const NavBar = ({ state }: any) => {
    //TODO: Add translations
    // const { translations } = useContext(LocalizationContext);
    const tabs: TabItem[] = [
        {
          id: 'cycle',
          icon: 'cycle.png',
          label: 'Cycle',
          nativeTab: 0,
          onPress: () => console.log('navigate to cycle'),
        },
        {
          id: 'calendar',
          icon: 'calendar.png',
          label: 'Calendar',
          nativeTab: 1,
          onPress: () => console.log('navigate to calendar'),
        },
        {
          id: 'tracking',
          icon: 'track.png',
          label: 'Track',
          nativeTab: 2,
          onPress: () => console.log('navigate to tracking'),
        },
        {
          id: 'info',
          icon: 'infox.png',
          label: 'Info',
          onPress: () => console.log('navigate to info'),
        },
        {
          id: 'privacy',
          icon: 'privacy.png',
          label: 'Privacy',
          nativeTab: 4,
          onPress: () => console.log('navigate to settings'),
        },
      ];

    const handleTabPress = (tab: TabItem) => {
        console.log('�� [CustomTabBar] Tab pressed:', tab.id, tab.label);
        
        if (tab.onPress) {
          
          try {
            tab.onPress();
            console.log('✅ [CustomTabBar] Native navigation called successfully');
          } catch (error) {
            console.error('❌ [CustomTabBar] Error calling native navigation:', error);
          }
        } else if (tab.route) {
          console.log('📱 [CustomTabBar] Navigating within React Native to:', tab.route);
          try {
            // (navigation.navigate as any)(tab.route);
            console.log('✅ [CustomTabBar] React Native navigation called successfully');
          } catch (error) {
            console.error('❌ [CustomTabBar] Error navigating in RN:', error);
          }
        } else {
          console.log('ℹ️ [CustomTabBar] Current tab - no navigation needed');
        }
      };

    const renderTabItem = (tab: TabItem, index: number) => {
        const isActive = state.id === tab.id;
        const isCenter = index === 2;

        return <NavBarButton key={tab.id} tab={tab} isActive={isActive} handleTabPress={handleTabPress} />
    }

    return (
    <View style={styles.container}>
    <View style={styles.topBorder} />
    <View style={styles.tabBar}>
      {tabs.map((tab, index) => renderTabItem(tab, index))}
    </View>
  </View> 
    )
}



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