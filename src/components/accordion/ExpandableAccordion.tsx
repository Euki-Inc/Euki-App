import { CircleIcon } from '@/src/assets/images/svg/CircleIcon';
import { Text } from '@/src/components/CustomText';
import { Icon } from '@/src/components/Icons';
import { InfoFillIcon } from '@/src/assets/images/svg/InfoFillIcon';
import { CategoryTooltip } from '@/src/components/track/CategoryTooltip';
import { lightColors } from '@/src/theme/colors';
import React, { ReactNode, useCallback, useEffect, useState } from 'react';
import {
    LayoutAnimation,
    Platform,
    Pressable,
    UIManager,
    View,
    ViewStyle,
} from 'react-native';
import { expandableAccordionStyles as styles } from './ExpandableAccordion.styles';

/** Leading icon border / expanded chevron — uses semantic colors from theme. */
export const EXPANDABLE_ACCENT_PRESETS = {
    bleeding: lightColors.bleedingColor,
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
    /** Localized label; falls back to `title` when omitted. */
    displayTitle?: string;
    /** Solid fill on the leading circle when the category has data. */
    filled?: boolean;
    /** i18n key for an inline info tooltip (Bleeding, Sexual Activity). */
    tooltipKey?: string;
    /** Uncontrolled initial state */
    defaultExpanded?: boolean;
    /** Controlled expanded state */
    expanded?: boolean;
    onExpandedChange?: (expanded: boolean) => void;
    /** Fires after the expand/collapse layout animation finishes. */
    onToggleAnimationEnd?: (expanded: boolean) => void;
    /** Measured to scroll this section's title to the top of a parent ScrollView. */
    headerAnchorRef?: React.Ref<View>;
    style?: ViewStyle;
    testID?: string;
};

const ExpandableAccordion = ({
    title,
    children,
    accentVariant,
    accentColor,
    titleColor = lightColors.primaryDarker,
    displayTitle,
    filled = false,
    tooltipKey,
    defaultExpanded = false,
    expanded: expandedProp,
    onExpandedChange,
    onToggleAnimationEnd,
    headerAnchorRef,
    style,
    testID,
}: ExpandableAccordionProps) => {
    const resolvedVariant =
        accentVariant ?? TITLE_TO_ACCENT_VARIANT[title];
    const accent =
        accentColor ?? EXPANDABLE_ACCENT_PRESETS[resolvedVariant];
    const label = displayTitle ?? title;
    const isControlled = expandedProp !== undefined;
    const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
    const [tooltipVisible, setTooltipVisible] = useState(false);
    const expanded = isControlled ? expandedProp : internalExpanded;

    useEffect(() => {
        if (!isControlled) {
            setInternalExpanded(defaultExpanded);
        }
    }, [defaultExpanded, isControlled]);

    // Hide tooltip content when the accordion collapses.
    useEffect(() => {
        if (!expanded) {
            setTooltipVisible(false);
        }
    }, [expanded]);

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
        const next = !expanded;
        LayoutAnimation.configureNext(
            LayoutAnimation.Presets.easeInEaseOut,
            () => onToggleAnimationEnd?.(next),
        );
        setExpanded(next);
    };

    const handleTooltipPress = () => {
        setTooltipVisible((prev) => !prev);
    };

    return (
        <View style={[styles.root, style]} testID={testID}>
            <View style={styles.divider} />
            <View ref={headerAnchorRef} collapsable={false}>
            <Pressable
                style={({ pressed }) => [
                    styles.header,
                    pressed && styles.headerPressed,
                ]}
                onPress={handlePress}
                accessibilityRole="button"
                accessibilityLabel={label}
                accessibilityState={{ expanded }}
                accessibilityHint={
                    expanded ? 'Collapses section' : 'Expands section'
                }>
                <View style={styles.headerContent}>
                    <View style={styles.leadingSlot}>
                        <CircleIcon accentColor={accent} size={24} filled={filled} />
                    </View>
                    <Text
                        fontVariant="medium"
                        weight="600"
                        size={16}
                        lineHeight={24}
                        style={styles.titleText}
                        color={titleColor}>
                        {label}
                    </Text>
                    {expanded && tooltipKey ? (
                        <Pressable
                            style={styles.infoButton}
                            onPress={handleTooltipPress}
                            hitSlop={8}
                            accessibilityRole="button"
                            accessibilityLabel="More information"
                            accessibilityState={{ expanded: tooltipVisible }}>
                            {tooltipVisible ? (
                                <InfoFillIcon size={20} />
                            ) : (
                                <Icon
                                    name="info"
                                    size={20}
                                    color={lightColors.primary}
                                    fill="none"
                                />
                            )}
                        </Pressable>
                    ) : null}
                </View>
            </Pressable>
            </View>
            {expanded ? (
                <View style={styles.bodyWrapper}>
                    {tooltipVisible && tooltipKey ? (
                        <View style={styles.tooltipOverlay} pointerEvents="box-none">
                            <CategoryTooltip tooltipKey={tooltipKey} />
                        </View>
                    ) : null}
                    <View style={styles.body}>{children}</View>
                </View>
            ) : null}
        </View>
    );
};

export default ExpandableAccordion;
