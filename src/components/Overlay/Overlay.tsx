import { FC } from 'react';
import { Pressable, StyleSheet, View, ViewProps } from 'react-native';

export type OverlayProps = ViewProps & {
  onOverlayClose?: () => void;
};

const Overlay: FC<OverlayProps> = props => {
  const { onOverlayClose, style, ...rest } = props;

  const handleOverlayPress = (): void => {
    onOverlayClose && onOverlayClose();
  };

  return (
    <View style={styles.container}>
      <Pressable style={styles.overlayAction} onPress={handleOverlayPress} />
      <View style={[styles.children, style]} {...rest} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    height: '100%',
    left: 0,
    position: 'absolute',
    top: 0,
    width: '100%',
    zIndex: 1000,
  },
  overlayAction: {
    height: '100%',
    width: '100%',
  },
  children: {
    height: '100%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
  },
});

export default Overlay;
