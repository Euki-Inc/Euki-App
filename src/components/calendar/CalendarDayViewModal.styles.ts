import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import { StyleSheet, TextStyle } from 'react-native';

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
  },
  dismissArea: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  sheet: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'flex-end',
  },
  sheetInner: {
    backgroundColor: lightColors.white,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    maxHeight: '80%',
    paddingTop: 12,
    paddingHorizontal: 0,
  },
  dateText: {
    textAlign: 'center',
    marginBottom: 8,
    paddingHorizontal: 16,
    color: lightColors.black,
    fontSize: fontSize.xl,
    lineHeight: 30,
    fontWeight: fontWeight.semibold as TextStyle['fontWeight'],
    fontFamily: 'SFProText-Medium',
  },
  cycleDayText: {
    textAlign: 'center',
    marginBottom: 8,
    paddingHorizontal: 16,
    color: lightColors.black,
    fontSize: fontSize.sm,
    fontFamily: fontFamily.regular,
    fontWeight: fontWeight.regular as TextStyle['fontWeight'],
    lineHeight: lineHeight.sm,
  },
  scroll: {
    flexShrink: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 8,
  },
  trackedContent: {
    paddingHorizontal: 16,
  },
  trackedLabel: {
    color: lightColors.black,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    fontStyle: 'normal',
    fontWeight: fontWeight.mediumPlus as TextStyle['fontWeight'],
    lineHeight: lineHeight.sm,
    textAlign: 'center',
  },
  sectionTitleRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    marginTop: 16,
    // Match NoteList title row inset (NoteList.row paddingHorizontal: 16)
    // inside trackedContent's existing 16px padding.
    paddingHorizontal: 16,
  },
  titleMarker: {
    width: 12,
    height: 24,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  titleDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: lightColors.black,
  },
  sectionTitle: {
    flexShrink: 1,
    color: lightColors.black,
    fontSize: 20,
    lineHeight: 24,
    fontWeight: fontWeight.semibold as TextStyle['fontWeight'],
    fontFamily: fontFamily.semibold,
  },
  appointmentList: {
    marginTop: 8,
  },
  separator: {
    height: 1,
    backgroundColor: '#DCDCDC',
    marginTop: 16,
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    alignItems: 'center',
  },
});
