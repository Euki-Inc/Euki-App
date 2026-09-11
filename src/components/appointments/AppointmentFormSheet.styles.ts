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
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        maxHeight: '92%',
        paddingTop: 10,
    },
    handle: {
        alignSelf: 'center',
        width: 36,
        height: 4,
        borderRadius: 2,
        backgroundColor: lightColors.gray,
        marginBottom: 20,
    },
    scroll: {
        flexShrink: 1,
    },
    scrollContent: {
        paddingHorizontal: 24,
        paddingBottom: 8,
        gap: 20,
    },
    fieldGroup: {
        position: 'relative',
    },
    field: {
        borderWidth: 1.5,
        borderColor: lightColors.primary,
        borderRadius: 6,
        backgroundColor: lightColors.white,
        minHeight: 48,
        justifyContent: 'center',
        overflow: 'visible',
    },
    fieldActive: {
        borderColor: lightColors.primaryDarker,
    },
    textInput: {
        fontSize: fontSize.md,
        // Avoid explicit lineHeight on TextInput — it clips descenders (g, y, p) on iOS.
        fontFamily: fontFamily.regular,
        fontWeight: fontWeight.regular as TextStyle['fontWeight'],
        color: lightColors.black,
        paddingHorizontal: 14,
        paddingTop: 14,
        paddingBottom: 14,
        margin: 0,
        includeFontPadding: false,
    },
    textArea: {
        minHeight: 48,
        paddingTop: 14,
        paddingBottom: 14,
    },
    pickerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 14,
        paddingVertical: 14,
        minHeight: 48,
    },
    fieldValue: {
        flex: 1,
        fontSize: fontSize.md,
        lineHeight: lineHeight.md,
        fontFamily: fontFamily.regular,
        fontWeight: fontWeight.regular as TextStyle['fontWeight'],
        color: lightColors.black,
        paddingRight: 8,
    },
    placeholder: {
        color: lightColors.disabledColor,
    },
    /** Sits in the gap below the field so it doesn't affect field-to-field spacing. */
    counter: {
        position: 'absolute',
        right: 0,
        top: '100%',
        marginTop: 2,
        fontSize: fontSize.xs,
        lineHeight: lineHeight.xs,
        fontFamily: fontFamily.regular,
        color: lightColors.disabledColor,
        textAlign: 'right',
        zIndex: 1,
    },
    pickerPanel: {
        marginTop: 8,
        borderWidth: 1,
        borderColor: lightColors.primaryLighter,
        borderRadius: 6,
        overflow: 'hidden',
    },
    dropdownList: {
        marginTop: 8,
        borderWidth: 1,
        borderColor: lightColors.primary,
        borderRadius: 6,
        overflow: 'hidden',
    },
    dropdownItem: {
        paddingHorizontal: 14,
        paddingVertical: 12,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: lightColors.primaryLighter,
    },
    dropdownItemText: {
        fontSize: fontSize.md,
        fontFamily: fontFamily.regular,
        color: lightColors.black,
    },
    dropdownItemSelected: {
        color: lightColors.primary,
        fontWeight: fontWeight.semibold as TextStyle['fontWeight'],
        fontFamily: fontFamily.semibold,
    },
    buttons: {
        marginTop: 8,
        gap: 12,
        alignItems: 'center',
    },
    btn: {
        // Same fixed width for Save and Cancel so both pills match.
        width: 220,
        margin: 0,
        alignSelf: 'center',
        paddingHorizontal: 24,
    },
});
