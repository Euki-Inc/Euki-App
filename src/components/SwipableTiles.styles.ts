import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, lineHeight } from '@/src/theme/fonts';
import { StyleSheet } from 'react-native';

export const CARD_WIDTH = 240;
export const CARD_HEIGHT = 220;
export const CARD_PADDING = 24;
export const TILE_GAP = 24;
export const TILE_STRIDE = CARD_WIDTH + TILE_GAP;

export const swipableTilesStyles = StyleSheet.create({
  viewport: {
    width: '100%',
    marginTop: 16,
    marginBottom: 16,
    overflow: 'hidden',
  },
  listContent: {
    alignItems: 'center',
  },
  tileSlot: {
    width: TILE_STRIDE,
    height: CARD_HEIGHT,
    justifyContent: 'center',
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    padding: CARD_PADDING,
    backgroundColor: lightColors.white,
    borderRadius: 24,
    borderWidth: 2,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  cardInner: {
    alignSelf: 'stretch',
    justifyContent: 'center',
    alignItems: 'center',
  },
  topBlock: {
    alignSelf: 'stretch',
    gap: 12,
    alignItems: 'flex-start',
  },
  cycleRow: {
    alignSelf: 'stretch',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cycleDayText: {
    alignSelf: 'stretch',
    textAlign: 'center',
    color: lightColors.black,
    fontSize: fontSize.sm,
    fontFamily: fontFamily.regular,
    lineHeight: lineHeight.sm,
  },
  dateText: {
    alignSelf: 'stretch',
    textAlign: 'center',
    color: lightColors.black,
    fontSize: fontSize.xl,
    fontFamily: fontFamily.medium,
    lineHeight: lineHeight.xl,
  },
  nextBlock: {
    alignSelf: 'stretch',
    alignItems: 'center',
    gap: 6,
  },
  nextRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  nextText: {
    color: lightColors.black,
    fontSize: fontSize.md,
    fontFamily: fontFamily.regular,
  },
});
