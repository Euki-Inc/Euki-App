import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontWeight } from '@/src/theme/fonts';
import { StyleSheet } from 'react-native';

export const countableIconGridStyles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    paddingVertical: 8,
  },
  cell: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexShrink: 0,
  },
  iconPressable: {
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  chrome: {
    alignItems: 'center',
  },
  illustrationClip: {
    overflow: 'hidden',
    alignItems: 'center',
  },
  clip: {
    overflow: 'hidden',
    alignItems: 'center',
  },
  iconHitRow: {
    position: 'absolute',
    top: 0,
    left: 0,
    flexDirection: 'row',
    zIndex: 1,
  },
  iconHitHalf: {
    flex: 1,
    height: '100%',
  },
  pill: {
    position: 'absolute',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: lightColors.primary,
    paddingHorizontal: 14,
    zIndex: 2,
  },
  pillHit: {
    minWidth: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillBtn: {
    color: lightColors.white,
    fontSize: 17,
    fontWeight: '600',
    lineHeight: 24,
    textAlign: 'center',
  },
  pillBtnDisabled: {
    opacity: 0.4,
  },
  pillCount: {
    color: lightColors.white,
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 24,
    minWidth: 18,
    textAlign: 'center',
  },
  label: {
    marginTop: 4,
    width: '100%',
    textAlign: 'center',
    color: lightColors.primaryDarker,
    fontFamily: fontFamily.medium,
    fontStyle: 'normal',
    fontWeight: fontWeight.medium as '500',
    fontSize: 12,
    lineHeight: 14,
  },
});
