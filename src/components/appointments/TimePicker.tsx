/**
 * TimePicker
 *
 * Scrollable list of 30-minute time slots (12:00am–11:30pm).
 * By default shows every slot. Pass `filterPastTimes` to hide times that have
 * already passed when the selected date is today (reminders).
 */
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import { getTodayIsoDate } from '@/src/utils/datesHelper';
import { useEffect, useMemo, useRef } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextStyle, View } from 'react-native';

/** All 48 half-hour slots as "HH:mm". */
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

export type TimePickerProps = {
    selectedDate: string; // YYYY-MM-DD
    selectedTime?: string; // HH:mm
    onSelect: (time: string) => void;
    /**
     * When true and selectedDate is today, hide slots at or before the current
     * time. Default false — always show 12:00am through 11:30pm.
     */
    filterPastTimes?: boolean;
};

export const TimePicker = ({
    selectedDate,
    selectedTime,
    onSelect,
    filterPastTimes = false,
}: TimePickerProps) => {
    const slots = useMemo(() => {
        if (!filterPastTimes || selectedDate !== getTodayIsoDate()) {
            return ALL_SLOTS;
        }
        const now = new Date();
        const currentMinutes = now.getHours() * 60 + now.getMinutes();
        return ALL_SLOTS.filter((slot) => {
            const [h, m] = slot.split(':').map(Number);
            return h * 60 + m > currentMinutes;
        });
    }, [filterPastTimes, selectedDate]);

    const listRef = useRef<FlatList>(null);

    useEffect(() => {
        if (!selectedTime) return;
        const idx = slots.indexOf(selectedTime);
        if (idx >= 0) {
            listRef.current?.scrollToIndex({ index: idx, animated: false });
        }
    }, [selectedDate, selectedTime, slots]);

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
