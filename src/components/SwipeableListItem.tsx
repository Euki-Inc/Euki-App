/**
 * SwipeableListItem
 *
 * A swipeable list-item card shared by both the Appointments and Reminders
 * screens. Swiping left reveals two action buttons:
 *   • Blue Edit  (white pencil outline)
 *   • Red  Delete (white trash outline)
 *
 * Uses ReanimatedSwipeable (legacy Swipeable default export is deprecated).
 * Only one row can be open at a time — opening another closes the previous.
 */
import { DeleteIcon } from '@/src/assets/images/svg/DeleteIcon';
import { EditIcon } from '@/src/assets/images/svg/EditIcon';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import { getTranslation } from '@/src/translations/getTranslation';
import { Ionicons } from '@expo/vector-icons';
import { useCallback, useEffect, useRef } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextStyle, View } from 'react-native';
import Swipeable, {
    type SwipeableMethods,
} from 'react-native-gesture-handler/ReanimatedSwipeable';

/** Shared across all list items so only one swipe row stays open. */
let openSwipeable: SwipeableMethods | null = null;

export type SwipeableListItemProps = {
    title: string;
    /** Formatted date/time string, e.g. "Tue, Feb 10  11:30am" or "Daily  9:15am" */
    subtitle: string;
    /** When true a ↻ repeat icon is shown next to the title (used by reminders). */
    showRepeatIcon?: boolean;
    /** Emphasize this row (e.g. opened from a notification). */
    highlighted?: boolean;
    /** Appointment location — shown only when highlighted. */
    location?: string;
    /** Appointment / reminder details — shown only when highlighted. */
    details?: string;
    onEdit: () => void;
    onDelete: () => void;
};

const ACTION_WIDTH = 56;
const ACTION_GAP = 8;

export const SwipeableListItem = ({
    title,
    subtitle,
    showRepeatIcon = false,
    highlighted = false,
    location,
    details,
    onEdit,
    onDelete,
}: SwipeableListItemProps) => {
    const swipeableRef = useRef<SwipeableMethods>(null);
    const showExpandedMeta =
        highlighted && (!!location?.trim() || !!details?.trim());

    useEffect(() => {
        return () => {
            if (openSwipeable === swipeableRef.current) {
                openSwipeable = null;
            }
        };
    }, []);

    const claimOpen = useCallback(() => {
        const current = swipeableRef.current;
        if (!current) return;
        if (openSwipeable && openSwipeable !== current) {
            openSwipeable.close();
        }
        openSwipeable = current;
    }, []);

    const releaseOpen = useCallback(() => {
        if (openSwipeable === swipeableRef.current) {
            openSwipeable = null;
        }
    }, []);

    const handleEdit = useCallback(() => {
        swipeableRef.current?.close();
        onEdit();
    }, [onEdit]);

    const handleDelete = useCallback(() => {
        swipeableRef.current?.close();
        Alert.alert(
            getTranslation('Global_DeleteConfirmation'),
            undefined,
            [
                {
                    text: getTranslation('Global_Cancel'),
                    style: 'cancel',
                },
                {
                    text: getTranslation('Global_Ok'),
                    onPress: onDelete,
                },
            ],
        );
    }, [onDelete]);

    const renderRightActions = useCallback(
        () => (
            <View style={styles.actions}>
                <Pressable
                    style={[styles.actionBtn, styles.editBtn]}
                    onPress={handleEdit}
                    accessibilityRole="button"
                    accessibilityLabel="Edit"
                >
                    <EditIcon size={24} color={lightColors.white} />
                </Pressable>
                <Pressable
                    style={[styles.actionBtn, styles.deleteBtn]}
                    onPress={handleDelete}
                    accessibilityRole="button"
                    accessibilityLabel="Delete"
                >
                    <DeleteIcon size={24} color={lightColors.white} />
                </Pressable>
            </View>
        ),
        [handleEdit, handleDelete],
    );

    return (
        <View style={styles.container}>
            <Swipeable
                ref={swipeableRef}
                renderRightActions={renderRightActions}
                overshootRight={false}
                friction={2}
                rightThreshold={40}
                childrenContainerStyle={StyleSheet.flatten([
                    styles.card,
                    highlighted ? styles.cardHighlighted : null,
                ])}
                onSwipeableOpenStartDrag={claimOpen}
                onSwipeableWillOpen={claimOpen}
                onSwipeableClose={releaseOpen}
            >
                <Pressable
                    style={styles.cardInner}
                    onPress={handleEdit}
                    accessibilityRole="button"
                    accessibilityLabel={`Edit ${title}`}
                >
                    <View style={styles.titleRow}>
                        <Text style={styles.title} numberOfLines={1}>
                            {title}
                        </Text>
                        {showRepeatIcon ? (
                            <Ionicons
                                name="sync-outline"
                                size={18}
                                color={lightColors.primary}
                            />
                        ) : null}
                    </View>
                    <Text style={styles.subtitle} numberOfLines={1}>
                        {subtitle}
                    </Text>
                    {showExpandedMeta ? (
                        <View style={styles.expandedMeta}>
                            {location?.trim() ? (
                                <Text style={styles.metaText}>{location.trim()}</Text>
                            ) : null}
                            {details?.trim() ? (
                                <Text style={styles.metaText}>{details.trim()}</Text>
                            ) : null}
                        </View>
                    ) : null}
                </Pressable>
            </Swipeable>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 12,
        marginHorizontal: 16,
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'stretch',
        paddingLeft: ACTION_GAP,
        gap: ACTION_GAP,
    },
    actionBtn: {
        width: ACTION_WIDTH,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
    },
    editBtn: {
        backgroundColor: lightColors.primary,
    },
    deleteBtn: {
        backgroundColor: lightColors.bleedingColor,
    },
    card: {
        backgroundColor: lightColors.white,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: lightColors.primaryLighter,
        overflow: 'hidden',
    },
    cardHighlighted: {
        borderWidth: 2,
        borderColor: lightColors.primary,
    },
    cardInner: {
        paddingHorizontal: 16,
        paddingVertical: 14,
        backgroundColor: lightColors.white,
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    title: {
        fontSize: fontSize.md,
        fontFamily: fontFamily.semibold,
        fontWeight: fontWeight.semibold as TextStyle['fontWeight'],
        lineHeight: lineHeight.lg,
        color: lightColors.black,
        flexShrink: 1,
    },
    subtitle: {
        fontSize: fontSize.sm,
        fontFamily: fontFamily.regular,
        fontWeight: fontWeight.regular as TextStyle['fontWeight'],
        lineHeight: lineHeight.sm,
        color: lightColors.gray2,
        marginTop: 2,
    },
    expandedMeta: {
        marginTop: 8,
        gap: 4,
    },
    metaText: {
        fontSize: fontSize.sm,
        fontFamily: fontFamily.regular,
        fontWeight: fontWeight.regular as TextStyle['fontWeight'],
        lineHeight: lineHeight.sm,
        color: lightColors.black,
    },
});
