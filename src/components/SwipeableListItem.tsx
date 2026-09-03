/**
 * SwipeableListItem
 *
 * A swipeable list-item card shared by both the Appointments and Reminders
 * screens. Swiping left reveals two action buttons:
 *   • Blue Edit  (pencil icon)
 *   • Red  Delete (trash icon)
 *
 * Card styling matches AppointmentCard (primaryLighter border, rounded corners).
 */
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import React, { useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, TextStyle, View } from 'react-native';

export type SwipeableListItemProps = {
    title: string;
    /** Formatted date/time string, e.g. "Tue, Feb 10  11:30am" or "Daily  9:15am" */
    subtitle: string;
    /** When true a ↻ repeat icon is shown next to the title (used by reminders). */
    showRepeatIcon?: boolean;
    onEdit: () => void;
    onDelete: () => void;
};

const ACTION_WIDTH = 64;

export const SwipeableListItem: React.FC<SwipeableListItemProps> = ({
    title,
    subtitle,
    showRepeatIcon = false,
    onEdit,
    onDelete,
}) => {
    const translateX = useRef(new Animated.Value(0)).current;
    const isOpen = useRef(false);

    const open = () => {
        isOpen.current = true;
        Animated.spring(translateX, {
            toValue: -(ACTION_WIDTH * 2),
            useNativeDriver: true,
            bounciness: 0,
        }).start();
    };

    const close = () => {
        isOpen.current = false;
        Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: true,
            bounciness: 0,
        }).start();
    };

    const handleSwipe = (dx: number) => {
        if (dx < -20 && !isOpen.current) open();
        else if (dx > 20 && isOpen.current) close();
    };

    // Use PanResponder-style via onStartShouldSetResponder + gesture tracking
    const gestureStartX = useRef(0);

    return (
        <View style={styles.container}>
            {/* Action buttons (sit behind the card) */}
            <View style={styles.actions}>
                <Pressable
                    style={[styles.actionBtn, styles.editBtn]}
                    onPress={() => {
                        close();
                        onEdit();
                    }}
                    accessibilityLabel="Edit"
                >
                    <Text style={styles.actionIcon}>✏️</Text>
                </Pressable>
                <Pressable
                    style={[styles.actionBtn, styles.deleteBtn]}
                    onPress={() => {
                        close();
                        onDelete();
                    }}
                    accessibilityLabel="Delete"
                >
                    <Text style={styles.actionIcon}>🗑️</Text>
                </Pressable>
            </View>

            {/* Sliding card */}
            <Animated.View
                style={[styles.card, { transform: [{ translateX }] }]}
                onStartShouldSetResponder={() => true}
                onMoveShouldSetResponder={() => true}
                onResponderGrant={(e) => {
                    gestureStartX.current = e.nativeEvent.pageX;
                }}
                onResponderMove={(e) => {
                    const dx = e.nativeEvent.pageX - gestureStartX.current;
                    const newX = isOpen.current ? -(ACTION_WIDTH * 2) + dx : dx;
                    // Clamp: don't let slide right past 0 or left past full reveal
                    const clamped = Math.max(-(ACTION_WIDTH * 2), Math.min(0, newX));
                    translateX.setValue(clamped);
                }}
                onResponderRelease={(e) => {
                    const dx = e.nativeEvent.pageX - gestureStartX.current;
                    handleSwipe(dx);
                }}
            >
                <Pressable onPress={() => isOpen.current && close()} style={styles.cardInner}>
                    <View style={styles.titleRow}>
                        <Text style={styles.title} numberOfLines={1}>
                            {title}
                        </Text>
                        {showRepeatIcon ? (
                            <Text style={styles.repeatIcon}>↻</Text>
                        ) : null}
                    </View>
                    <Text style={styles.subtitle} numberOfLines={1}>
                        {subtitle}
                    </Text>
                </Pressable>
            </Animated.View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'relative',
        marginBottom: 12,
        marginHorizontal: 16,
    },
    actions: {
        position: 'absolute',
        right: 0,
        top: 0,
        bottom: 0,
        flexDirection: 'row',
        borderRadius: 8,
        overflow: 'hidden',
    },
    actionBtn: {
        width: ACTION_WIDTH,
        justifyContent: 'center',
        alignItems: 'center',
    },
    editBtn: {
        backgroundColor: '#234AB8',
    },
    deleteBtn: {
        backgroundColor: '#D32F2F',
    },
    actionIcon: {
        fontSize: 20,
    },
    card: {
        backgroundColor: lightColors.white,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: lightColors.primaryLighter,
    },
    cardInner: {
        paddingHorizontal: 16,
        paddingVertical: 14,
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
    repeatIcon: {
        fontSize: fontSize.md,
        color: lightColors.primary,
    },
    subtitle: {
        fontSize: fontSize.sm,
        fontFamily: fontFamily.regular,
        fontWeight: fontWeight.regular as TextStyle['fontWeight'],
        lineHeight: lineHeight.sm,
        color: lightColors.gray2,
        marginTop: 2,
    },
});
