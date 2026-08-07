import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import { StyleSheet, TextStyle } from 'react-native';

export const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  sheet: {
    backgroundColor: lightColors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
    paddingTop: 12,
    paddingHorizontal: 0,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: lightColors.gray,
    alignSelf: 'center',
    marginBottom: 12,
  },
  dateText: {
    textAlign: 'center',
    marginBottom: 8,
    paddingHorizontal: 16,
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
    marginTop: 8,
    color: lightColors.black,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    fontStyle: 'normal',
    fontWeight: fontWeight.mediumPlus as TextStyle['fontWeight'],
    lineHeight: lineHeight.sm,
    textAlign: 'center',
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
