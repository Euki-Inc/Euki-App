import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, lineHeight } from '@/src/theme/fonts';
import { StyleSheet, TextStyle } from 'react-native';

export const DAY_SIZE = 36;

/** Dot grid: 2 rows × 4 columns (max 8 dots) below the day circle. */
export const DOT_GRID_COLUMNS = 4;
export const DOT_GRID_MAX_ROWS = 2;
export const DOT_GRID_MAX_DOTS = DOT_GRID_COLUMNS * DOT_GRID_MAX_ROWS;
export const DOT_GRID_ROW_GAP = 2;

/** Extend streak cells so red period ranges connect across column gaps. */
export const PERIOD_STREAK_OVERLAP = 3;

/** Space reserved under the round day cell for the dot grid. */
export const DOT_ROW_HEIGHT = 7 + 8 + DOT_GRID_ROW_GAP + 8;

/** Stable references — avoids new object identity every render */
export const CUSTOM_SELECTED = {
    container: {
        width: DAY_SIZE,
        height: DAY_SIZE,
        borderRadius: 25,
        borderWidth: 3,
        borderColor: lightColors.primary,
        backgroundColor: lightColors.primary,
        alignItems: 'center' as const,
        justifyContent: 'center' as const,
    },
    text: {
        color: lightColors.white,
        textAlign: 'center' as const,
        fontFamily: fontFamily.regular,
        fontSize: fontSize.md,
        fontStyle: 'normal' as const,
        fontWeight: '400' as TextStyle['fontWeight'],
        lineHeight: lineHeight.md,
    },
};

export const CUSTOM_TODAY = {
    container: {
        width: DAY_SIZE,
        height: DAY_SIZE,
        borderRadius: 25,
        borderWidth: 2,
        borderColor: lightColors.primaryLightest,
        backgroundColor: lightColors.primaryLightest,
        alignItems: 'center' as const,
        justifyContent: 'center' as const,
    },
    text: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.md,
        fontStyle: 'normal' as const,
        fontWeight: '590' as TextStyle['fontWeight'],
        lineHeight: lineHeight.md,
        color: lightColors.primary,
    },
};

export const dayComponentStyles = StyleSheet.create({
    cell: {
        width: DAY_SIZE,
        minHeight: DAY_SIZE + DOT_ROW_HEIGHT,
        alignItems: 'center',
        justifyContent: 'flex-start',
    },
    periodCell: {
        width: '120%',
        marginHorizontal: -PERIOD_STREAK_OVERLAP,
    },
    ring: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: DAY_SIZE,
        height: DAY_SIZE,
        borderRadius: DAY_SIZE / 2,
        borderWidth: 2,
        borderColor: lightColors.primaryLightest,
    },
    dotsGrid: {
        marginTop: 7,
        width: DAY_SIZE,
        alignItems: 'center',
    },
    dotsGridRow: {
        flexDirection: 'row',
        width: DAY_SIZE,
        alignItems: 'center',
    },
    dotSlot: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 0,
    },
    dotBelow: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
});
