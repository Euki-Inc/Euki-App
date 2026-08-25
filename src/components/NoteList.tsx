import { lightColors } from '@/src/theme/colors';
import React, { FC } from 'react';
import { StyleSheet, View, ViewProps } from 'react-native';
import { getTranslation } from '../translations/getTranslation';
import { Text } from './CustomText';

export type NoteListProps = ViewProps & {
  note: string;
};

const MARKER_SIZE = 12;
const TITLE_LINE_HEIGHT = 24;
const NOTE_LINE_HEIGHT = 24;

export const NoteList: FC<NoteListProps> = ({ note }) => {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.titleMarker} accessibilityElementsHidden importantForAccessibility="no">
          <View style={styles.titleDot} />
        </View>
        <Text
          size={20}
          weight="600"
          lineHeight={TITLE_LINE_HEIGHT}
          style={styles.title}
          color={lightColors.black}>
          {getTranslation('Track-Notes_CategoryLabel')}
        </Text>
      </View>

      <View style={styles.row}>
        <View style={styles.noteMarker} accessibilityElementsHidden importantForAccessibility="no">
          <View style={styles.bulletDot} />
        </View>
        <Text style={styles.noteText} color={lightColors.black}>
          {note}
        </Text>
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
    alignItems: 'flex-start',
    gap: 6,
  },
  titleMarker: {
    width: MARKER_SIZE,
    height: TITLE_LINE_HEIGHT,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  titleDot: {
    width: MARKER_SIZE,
    height: MARKER_SIZE,
    borderRadius: MARKER_SIZE / 2,
    backgroundColor: lightColors.notesColor,
  },
  title: {
    flexShrink: 1,
  },
  noteMarker: {
    width: MARKER_SIZE,
    height: NOTE_LINE_HEIGHT,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: lightColors.black,
  },
  noteText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '400',
    lineHeight: NOTE_LINE_HEIGHT,
  },
});

export default NoteList;
