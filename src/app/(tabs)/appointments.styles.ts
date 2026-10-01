import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import { StyleSheet, TextStyle } from 'react-native';

export const styles = StyleSheet.create({
    body: {
        flex: 1,
        backgroundColor: lightColors.white,
    },
    listContent: {
        paddingTop: 16,
        paddingBottom: 100,
    },
    listContentEmpty: {
        flexGrow: 1,
        justifyContent: 'center',
    },
    empty: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 32,
    },
    emptyText: {
        fontSize: fontSize.md,
        lineHeight: lineHeight.md,
        fontFamily: fontFamily.regular,
        fontWeight: fontWeight.regular as TextStyle['fontWeight'],
        color: lightColors.black,
        textAlign: 'center',
    },
    seeMore: {
        alignItems: 'center',
        paddingVertical: 8,
        marginBottom: 8,
    },
    seeMoreText: {
        fontSize: fontSize.md,
        lineHeight: lineHeight.md,
        fontFamily: fontFamily.regular,
        fontWeight: fontWeight.regular as TextStyle['fontWeight'],
        color: lightColors.primary,
    },
    footer: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        paddingBottom: 22,
        alignItems: 'center',
        backgroundColor: lightColors.white,
    },
    addBtn: {
        marginBottom: 0,
    },
});
