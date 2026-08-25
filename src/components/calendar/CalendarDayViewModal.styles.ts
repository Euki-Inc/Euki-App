import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import { StyleSheet, TextStyle } from 'react-native';

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  sheet: {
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
  button: {
    width: '100%',
  },
});
