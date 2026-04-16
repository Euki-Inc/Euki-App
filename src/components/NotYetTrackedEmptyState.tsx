import { NotYetTrackedIcon } from '@/src/components/icons/track/NotYetTrackedIcon';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import React from 'react';
import { Alert, StyleSheet, Text, TextStyle, View } from 'react-native';
import { Button } from './design-system/Button';

const MESSAGE = "You haven't tracked anything yet.";

export const NotYetTrackedEmptyState: React.FC = () => {
  return (
    <View style={styles.root} accessibilityLabel={MESSAGE}>
      <View style={styles.top}>
        <View style={styles.messageBox}>
          <Text style={styles.message}>{MESSAGE}</Text>
        </View>
        <View style={[styles.iconWrap, styles.iconTilt]}>
          <NotYetTrackedIcon size={120} />
        </View>
      </View>
      <View style={[styles.buttonBar, { paddingBottom: 22 }]}>
        <Button label="Track now" onPress={() => Alert.alert('Track now')} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    paddingTop: 24,
    paddingHorizontal: 24,
  },
  top: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
  },
  buttonBar: {
    width: '100%',
    alignItems: 'center',
  },
  messageBox: {
    width: '100%',
    maxWidth: 340,
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  message: {
    color: lightColors.black,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.md,
    fontWeight: fontWeight.mediumPlus as TextStyle['fontWeight'],
    lineHeight: lineHeight.md,
    textAlign: 'center',
  },
  iconWrap: {
    marginTop: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconTilt: {
    transform: [{ rotate: '-38deg' }],
  },
});

