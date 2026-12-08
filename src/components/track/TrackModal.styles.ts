import { lightColors } from '@/src/theme/colors';
import { StyleSheet } from 'react-native';
import { fontFamily } from '@/src/theme/fonts';

export const trackModalStyles = StyleSheet.create({
  keyboardAvoidingView: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: lightColors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  closeButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateText: {
    flex: 1,
    textAlign: 'center',
    fontFamily: fontFamily.medium,
  },
  headerSpacer: {
    width: 40,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 16,
  },
  noteInputWrap: {
    width: '100%',
  },
  noteInput: {
    marginBottom: 0,
  },
  noteCharCount: {
    paddingTop: 0,
    marginTop: -10,
    textAlign: 'right',
  },
  footer: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: lightColors.primaryLighter,
    backgroundColor: lightColors.white,
  },
});
