import React from 'react';
import { Platform, StatusBar, StyleSheet, View } from 'react-native';

import Colors from '@/src/components/styles/colors';
import { router } from 'expo-router';
import InitialForm from './find-care-form/initial-form';

const WelcomeFormPage = () => {
    const onCancel = (): void => {
        router.push('/(tabs)/info/[categories]/abortion/find-care');    
      };
      const onNotNow = (): void => {
        router.push('/(tabs)/info/[categories]/abortion/find-care');
      };
  return (
    <>
      <StatusBar 
        backgroundColor={Colors.black}
        barStyle={Platform.OS === 'ios' ? 'dark-content' : 'light-content'}
      />
      <View style={stylesWelcomeFormPage.container}>
        <InitialForm onNotNow={onNotNow} onCancel={onCancel} />
      </View>
    </>
  );
};

const stylesWelcomeFormPage = StyleSheet.create({
  container: {
    marginTop: 60,
    backgroundColor: Colors.white,
    flex: 1,
  },
});

export default WelcomeFormPage;
