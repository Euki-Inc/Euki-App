/**
 * Reminders list screen — accessible from the Reminder icon on
 * Home and Calendar screens. Shows all saved reminders sorted by date,
 * with swipe-to-edit and swipe-to-delete per row.
 */
import { Button } from '@/src/components/design-system/Button';
import { HeaderLayout } from '@/src/components/layout/HeaderLayout';
import { ReminderFormSheet } from '@/src/components/reminders/ReminderFormSheet';
import { SwipeableListItem } from '@/src/components/SwipeableListItem';
import { cancelNotification, scheduleReminderNotification } from '@/src/services/notificationService';
import { deleteReminder, getAllReminders, upsertReminder, updateReminderNotificationId } from '@/src/storage/reminderQueries';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import type { Reminder } from '@/src/types/reminders';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text, TextStyle, View } from 'react-native';

/** Format reminder to subtitle string, e.g. "Daily  9:15am" or "Thu, Feb 12  10am". */
const formatSubtitle = (reminder: Reminder): string => {
    const timePart = reminder.time ? formatTime(reminder.time) : '';
    if (reminder.repeat !== 'none') {
        const label = reminder.repeat.charAt(0).toUpperCase() + reminder.repeat.slice(1);
        return timePart ? `${label}  ${timePart}` : label;
    }
    const d = new Date(reminder.date + 'T12:00:00');
    const datePart = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    return timePart ? `${datePart}  ${timePart}` : datePart;
};

const formatTime = (slot: string): string => {
    const [hStr, mStr] = slot.split(':');
    const h = parseInt(hStr, 10);
    const period = h < 12 ? 'am' : 'pm';
    const displayH = h === 0 ? 12 : h > 12 ? h - 12 : h;
    return `${displayH}:${mStr}${period}`;
};

export default function RemindersScreen() {
    const [reminders, setReminders] = useState<Reminder[]>([]);
    const [formVisible, setFormVisible] = useState(false);
    const [editTarget, setEditTarget] = useState<Reminder | undefined>(undefined);

    const load = useCallback(async () => {
        const all = await getAllReminders();
        setReminders(all);
    }, []);

    useFocusEffect(useCallback(() => { void load(); }, [load]));

    /** Save (create or update) a reminder. */
    const handleSave = useCallback(async (reminder: Reminder) => {
        // Cancel old notification if editing
        if (editTarget?.notificationId) {
            await cancelNotification(editTarget.notificationId).catch(() => {});
        }

        // Schedule new notification
        const notificationId = await scheduleReminderNotification(reminder).catch(() => null);
        const updated: Reminder = { ...reminder, notificationId: notificationId ?? undefined };

        await upsertReminder(updated);
        await load();
    }, [editTarget, load]);

    /** Delete a reminder. */
    const handleDelete = useCallback(async (reminder: Reminder) => {
        if (reminder.notificationId) {
            await cancelNotification(reminder.notificationId).catch(() => {});
        }
        await deleteReminder(reminder.id);
        await load();
    }, [load]);

    return (
        <HeaderLayout title="Reminders" backButton>
            <View style={styles.body}>
                <FlatList
                    data={reminders}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={[
                        styles.listContent,
                        reminders.length === 0 && styles.listContentEmpty,
                    ]}
                    renderItem={({ item }) => (
                        <SwipeableListItem
                            title={item.title}
                            subtitle={formatSubtitle(item)}
                            showRepeatIcon={item.repeat !== 'none'}
                            onEdit={() => { setEditTarget(item); setFormVisible(true); }}
                            onDelete={() => handleDelete(item)}
                        />
                    )}
                    ListEmptyComponent={
                        <View style={styles.empty}>
                            <Text style={styles.emptyText}>
                                You have no reminders at{'\n'}this time.
                            </Text>
                        </View>
                    }
                />
                <View style={styles.footer}>
                    <Button
                        label="Add Reminder"
                        onPress={() => { setEditTarget(undefined); setFormVisible(true); }}
                        style={styles.addBtn}
                    />
                </View>
            </View>

            <ReminderFormSheet
                visible={formVisible}
                initial={editTarget}
                onClose={() => { setFormVisible(false); setEditTarget(undefined); }}
                onSave={handleSave}
            />
        </HeaderLayout>
    );
}

const styles = StyleSheet.create({
    body: {
        flex: 1,
        backgroundColor: lightColors.white,
    },
    listContent: {
        paddingTop: 16,
        paddingBottom: 100,
    },
    listContentEmpty: {
        flexGrow: 1,
        justifyContent: 'center',
    },
    empty: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 32,
    },
    emptyText: {
        fontSize: fontSize.md,
        lineHeight: lineHeight.md,
        fontFamily: fontFamily.regular,
        fontWeight: fontWeight.regular as TextStyle['fontWeight'],
        color: lightColors.black,
        textAlign: 'center',
    },
    footer: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        paddingBottom: 22,
        alignItems: 'center',
        backgroundColor: lightColors.white,
    },
    addBtn: {
        marginBottom: 0,
    },
});
