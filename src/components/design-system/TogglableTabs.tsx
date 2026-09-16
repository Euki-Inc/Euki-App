import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import { Pressable, StyleSheet, Text, TextStyle, View } from 'react-native';

export type TogglableTabOption<T extends string> = {
    value: T;
    label: string;
};

export type TogglableTabsProps<T extends string> = {
    options: readonly TogglableTabOption<T>[];
    value: T;
    onChange: (value: T) => void;
};

export function TogglableTabs<T extends string>({
    options,
    value,
    onChange,
}: TogglableTabsProps<T>) {
    return (
        <View style={styles.tabs} accessibilityRole="tablist">
            {options.map((option) => {
                const selected = option.value === value;
                return (
                    <Pressable
                        key={option.value}
                        style={styles.tab}
                        onPress={() => onChange(option.value)}
                        accessibilityRole="tab"
                        accessibilityState={{ selected }}
                    >
                        <Text style={[styles.tabLabel, selected && styles.tabLabelActive]}>
                            {option.label}
                        </Text>
                        <View
                            style={[styles.tabUnderline, selected && styles.tabUnderlineActive]}
                        />
                    </Pressable>
                );
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    tabs: {
        flexDirection: 'row',
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: lightColors.primaryLighter,
    },
    tab: {
        flex: 1,
        alignItems: 'center',
        paddingTop: 14,
    },
    tabLabel: {
        fontSize: fontSize.md,
        lineHeight: lineHeight.md,
        fontFamily: fontFamily.regular,
        fontWeight: fontWeight.regular as TextStyle['fontWeight'],
        color: lightColors.disabledColor,
        marginBottom: 12,
    },
    tabLabelActive: {
        color: lightColors.black,
        fontFamily: fontFamily.semibold,
        fontWeight: fontWeight.semibold as TextStyle['fontWeight'],
    },
    tabUnderline: {
        alignSelf: 'stretch',
        height: 3,
        backgroundColor: 'transparent',
        borderRadius: 2,
    },
    tabUnderlineActive: {
        backgroundColor: lightColors.primaryLighter,
    },
});
