import { lightColors } from '@/src/theme/colors';
import { FC } from 'react';
import { ActivityIndicator, StyleSheet, View, ViewProps } from 'react-native';

type LoadingScreenProps = ViewProps;

const LoadingScreen: FC<LoadingScreenProps> = ({ style, ...rest }) => {
  return (
    <View style={[styles.container, style]} {...rest}>
      <ActivityIndicator size="large" color={lightColors.primary} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: lightColors.white,
    position: 'absolute',
    width: '100%',
    height: '100%',
    zIndex: 500,
  },
});

export default LoadingScreen;
