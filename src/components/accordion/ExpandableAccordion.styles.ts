import { lightColors } from '@/src/theme/colors';
import { StyleSheet } from 'react-native';
import { fontFamily } from '@/src/theme/fonts';

export const expandableAccordionStyles = StyleSheet.create({
    root: {
        width: '100%',
        minHeight: 80,
        backgroundColor: lightColors.white,
    },
    divider: {
        height: StyleSheet.hairlineWidth,
        minHeight: 1,
        width: '100%',
        backgroundColor: lightColors.primaryLighter,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingLeft: 16,
        paddingRight: 16,
        paddingVertical: 14,
        minHeight: 78,
        width: '100%',
    },
    headerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        flex: 1,
    },
    headerPressed: {
        opacity: 0.85,
    },
    leadingSlot: {
        width: 24,
        height: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    titleText: {
        fontFamily: fontFamily.medium,
        flexShrink: 1,
    },
    infoButton: {
        padding: 2,
        marginLeft: 4,
    },
    bodyWrapper: {
        position: 'relative',
    },
    tooltipOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 10,
        elevation: 10,
        paddingHorizontal: 16,
    },
    body: {
        paddingHorizontal: 16,
        paddingBottom: 16,
        paddingTop: 0,
    },
});
