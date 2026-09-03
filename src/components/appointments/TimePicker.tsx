/**
 * TimePicker
 *
 * Scrollable list of 30-minute time slots for use inside the form sheets.
 * For today's date, slots before the current time are filtered out.
 * For future dates, all 48 slots are shown.
 */
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import React, { useEffect, useRef } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextStyle, View } from 'react-native';

/** Generate all 30-min slots as "HH:mm" strings. */
const ALL_SLOTS: string[] = [];
for (let h = 0; h < 24; h++) {
    for (const m of [0, 30]) {
        ALL_SLOTS.push(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`);
    }
}

/** Format "HH:mm" to "h:mmam/pm" display string, e.g. "09:30" → "9:30am". */
export const formatTimeSlot = (slot: string): string => {
    const [hStr, mStr] = slot.split(':');
    const h = parseInt(hStr, 10);
    const m = mStr;
    const period = h < 12 ? 'am' : 'pm';
    const displayH = h === 0 ? 12 : h > 12 ? h - 12 : h;
    return `${displayH}:${m}${period}`;
};

/** ISO date string for today, "YYYY-MM-DD". */
const todayIso = () => new Date().toISOString().slice(0, 10);

/** Returns slots to display given the selected date. */
const getSlotsForDate = (selectedDate: string): string[] => {
    if (selectedDate > todayIso()) return ALL_SLOTS;
    // For today — only show slots after the current time (rounded up to next half-hour)
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    return ALL_SLOTS.filter((slot) => {
        const [h, m] = slot.split(':').map(Number);
        return h * 60 + m > currentMinutes;
    });
};

export type TimePickerProps = {
    selectedDate: string; // YYYY-MM-DD
    selectedTime?: string; // HH:mm
    onSelect: (time: string) => void;
};

export const TimePicker: React.FC<TimePickerProps> = ({ selectedDate, selectedTime, onSelect }) => {
    const slots = getSlotsForDate(selectedDate);
    const listRef = useRef<FlatList>(null);

    // Scroll to selected time on mount / when selectedDate changes
    useEffect(() => {
        if (!selectedTime) return;
        const idx = slots.indexOf(selectedTime);
        if (idx >= 0) {
            listRef.current?.scrollToIndex({ index: idx, animated: false });
        }
    }, [selectedDate]); // eslint-disable-line react-hooks/exhaustive-deps

    const renderItem = ({ item }: { item: string }) => {
        const isSelected = item === selectedTime;
        return (
            <Pressable
                style={[styles.slot, isSelected && styles.slotSelected]}
                onPress={() => onSelect(item)}
            >
                <Text style={[styles.slotText, isSelected && styles.slotTextSelected]}>
                    {formatTimeSlot(item)}
                </Text>
            </Pressable>
        );
    };

    if (slots.length === 0) {
        return (
            <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No available times for today.</Text>
            </View>
        );
    }

    return (
        <FlatList
            ref={listRef}
            data={slots}
            keyExtractor={(item) => item}
            renderItem={renderItem}
            style={styles.list}
            showsVerticalScrollIndicator={false}
            onScrollToIndexFailed={() => {}}
        />
    );
};

const styles = StyleSheet.create({
    list: {
        maxHeight: 200,
    },
    slot: {
        paddingVertical: 10,
        paddingHorizontal: 16,
    },
    slotSelected: {
        backgroundColor: lightColors.primaryLightest,
        borderRadius: 6,
    },
    slotText: {
        fontSize: fontSize.md,
        fontFamily: fontFamily.regular,
        fontWeight: fontWeight.regular as TextStyle['fontWeight'],
        lineHeight: lineHeight.md,
        color: lightColors.black,
    },
    slotTextSelected: {
        color: lightColors.primary,
        fontWeight: fontWeight.semibold as TextStyle['fontWeight'],
        fontFamily: fontFamily.semibold,
    },
    emptyContainer: {
        padding: 16,
        alignItems: 'center',
    },
    emptyText: {
        fontSize: fontSize.sm,
        color: lightColors.gray2,
    },
});
