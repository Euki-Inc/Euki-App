import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize } from '@/src/theme/fonts';
import { spacing } from '@/src/theme/spacing';
import { StyleSheet } from 'react-native';

export const NavBarButtonLayoutStyles = StyleSheet.create({
    tabColumn: {
        flex: 1,
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        gap: spacing.xs,
    },
    iconWrap: {
        width: 24,
        height: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
});

export const NavBarButtonTextStyles = StyleSheet.create({
    tabLabel: {
        fontSize: fontSize.xs,
        fontFamily: fontFamily.regular,
        fontWeight: '600',
        color: lightColors.black,
        textAlign: 'center',
    },
    tabLabelActive: {
        color: lightColors.secondary,
    },
});
