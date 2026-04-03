import { Text } from '@/src/components/CustomText';
import { lightColors } from '@/src/theme/colors';
import React, { ReactNode, useCallback, useEffect, useState } from 'react';
import {
    LayoutAnimation,
    Platform,
    Pressable,
    StyleSheet,
    UIManager,
    View,
    ViewStyle,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';

const CIRCLE_ICON_PATH =
    'M12 3C16.9706 3 21 7.02944 21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3Z';

export type CircleIconProps = {
    /** Primary ring color (e.g. section accent). */
    accentColor: string;
    size?: number;
};

export const CircleIcon = ({
    accentColor,
    size = 24,
}: CircleIconProps) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path
            d={CIRCLE_ICON_PATH}
            stroke={accentColor}
            strokeWidth={2}
            fill="none"
        />
        <Path
            d={CIRCLE_ICON_PATH}
            stroke={lightColors.black}
            strokeOpacity={0.2}
            strokeWidth={2}
            fill="none"
        />
    </Svg>
);

/** Leading icon border / expanded chevron — uses semantic colors from theme. */
export const EXPANDABLE_ACCENT_PRESETS = {
    bleeding: lightColors.bleedingIconColor,
    emotions: lightColors.emotionsColor,
    body: lightColors.bodyColor,
    sexualActivity: lightColors.sexualActivity,
    contraception: lightColors.contraception,
    tests: lightColors.testColor,
    notes: lightColors.notesColor,
} as const;

export type ExpandableAccordionAccentVariant =
    keyof typeof EXPANDABLE_ACCENT_PRESETS;

/** Section labels — each maps to one entry in `EXPANDABLE_ACCENT_PRESETS`. */
export const EXPANDABLE_ACCORDION_TITLES = [
    'Bleeding',
    'Emotions',
    'Body',
    'Sexual Activity',
    'Contraception',
    'Tests',
    'Notes',
] as const;

export type ExpandableAccordionTitle =
    (typeof EXPANDABLE_ACCORDION_TITLES)[number];

export const TITLE_TO_ACCENT_VARIANT: Record<
    ExpandableAccordionTitle,
    ExpandableAccordionAccentVariant
> = {
    Bleeding: 'bleeding',
    Emotions: 'emotions',
    Body: 'body',
    'Sexual Activity': 'sexualActivity',
    Contraception: 'contraception',
    Tests: 'tests',
    Notes: 'notes',
};

if (
    Platform.OS === 'android' &&
    UIManager.setLayoutAnimationEnabledExperimental
) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

export type ExpandableAccordionProps = {
    title: ExpandableAccordionTitle;
    children: ReactNode;
    /**
     * Overrides accent inferred from `title` (leading circle icon stroke).
     */
    accentVariant?: ExpandableAccordionAccentVariant;
    /** Overrides `accentVariant` when you need a custom color. */
    accentColor?: string;
    /** Title color; default is theme `primaryDarker`. */
    titleColor?: string;
    /** Uncontrolled initial state */
    defaultExpanded?: boolean;
    /** Controlled expanded state */
    expanded?: boolean;
    onExpandedChange?: (expanded: boolean) => void;
    style?: ViewStyle;
    testID?: string;
};

const ExpandableAccordion = ({
    title,
    children,
    accentVariant,
    accentColor,
    titleColor = lightColors.primaryDarker,
    defaultExpanded = false,
    expanded: expandedProp,
    onExpandedChange,
    style,
    testID,
}: ExpandableAccordionProps) => {
    const resolvedVariant =
        accentVariant ?? TITLE_TO_ACCENT_VARIANT[title];
    const accent =
        accentColor ?? EXPANDABLE_ACCENT_PRESETS[resolvedVariant];
    const isControlled = expandedProp !== undefined;
    const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
    const expanded = isControlled ? expandedProp : internalExpanded;

    useEffect(() => {
        if (!isControlled) {
            setInternalExpanded(defaultExpanded);
        }
    }, [defaultExpanded, isControlled]);

    const setExpanded = useCallback(
        (next: boolean) => {
            if (!isControlled) {
                setInternalExpanded(next);
            }
            onExpandedChange?.(next);
        },
        [isControlled, onExpandedChange],
    );

    const handlePress = () => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setExpanded(!expanded);
    };

    return (
        <View style={[styles.root, style]} testID={testID}>
            <View style={styles.divider} />
            <Pressable
                style={({ pressed }) => [
                    styles.header,
                    pressed && styles.headerPressed,
                ]}
                onPress={handlePress}
                accessibilityRole="button"
                accessibilityLabel={title}
                accessibilityState={{ expanded }}
                accessibilityHint={
                    expanded ? 'Collapses section' : 'Expands section'
                }>
                <View style={styles.leadingSlot}>
                    <CircleIcon accentColor={accent} size={24} />
                </View>
                <View style={styles.titleWrap}>
                    <Text
                        fontVariant="medium"
                        weight="600"
                        size={16}
                        lineHeight={24}
                        style={styles.titleText}
                        color={titleColor}>
                        {title}
                    </Text>
                </View>
            </Pressable>
            {expanded ? (
                <View style={styles.body}>{children}</View>
            ) : null}
            <View style={styles.divider} />
        </View>
    );
};

const styles = StyleSheet.create({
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
        paddingVertical: 14,
        gap: 10,
        minHeight: 78,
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
    titleWrap: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    titleText: {
        fontFamily: 'SFProText-Medium',
    },
    body: {
        paddingHorizontal: 16,
        paddingBottom: 16,
        paddingTop: 0,
    },
});

export default ExpandableAccordion;
