import { lightColors } from '@/src/theme/colors';
import React, { FC } from 'react';
import { StyleSheet, View, ViewProps } from 'react-native';
import { getTranslation } from '../translations/getTranslation';
import { Text } from './CustomText';

export type NoteListProps = ViewProps & {
  note: string;
};

export const NoteList: FC<NoteListProps> = ({ note }) => {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.selectedIcon} accessibilityElementsHidden importantForAccessibility="no">
          <View style={styles.selectedIconOuter} />
          <View style={styles.selectedIconInner} />
        </View>
        <View style={styles.content}>
          <Text style={styles.title} color={lightColors.black}>
            {getTranslation('Global_NoteButton')}
          </Text>
        </View>
      </View>

      <View style={styles.row}>
        <View style={styles.bulletIcon} accessibilityElementsHidden importantForAccessibility="no">
          <View style={styles.bulletDot} />
        </View>
        <View style={styles.content}>
          <Text style={styles.noteText} color={lightColors.black}>
            {note}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    gap: 8,
    marginTop: 16,
  },
  row: {
    width: '100%',
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  selectedIcon: {
    width: 24,
    height: 24,
    position: 'relative',
  },
  selectedIconOuter: {
    width: 28.8,
    height: 28.8,
    left: -2.4,
    top: -2.4,
    position: 'absolute',
  },
  selectedIconInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    left: 6,
    top: 6.26,
    position: 'absolute',
    backgroundColor: lightColors.notesColor,
  },
  content: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    marginLeft: 10,
  },
  title: {
    flex: 1,
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 30,
  },
  bulletIcon: {
    width: 24,
    height: 24,
    position: 'relative',
  },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    left: 9,
    top: 9,
    position: 'absolute',
    backgroundColor: lightColors.black,
  },
  noteText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
  },
});

export default NoteList;
