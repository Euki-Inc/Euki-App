/**
 * Reminders list screen — accessible from the Reminder icon on
 * Home and Calendar screens. Shows all saved reminders sorted by date,
 * with swipe-to-edit and swipe-to-delete per row.
 */
import { getCalendarLocaleConfig } from '@/src/components/calendar/calendarTranslations';
import { Button } from '@/src/components/design-system/Button';
import { HeaderLayout } from '@/src/components/layout/HeaderLayout';
import { ReminderFormSheet } from '@/src/components/reminders/ReminderFormSheet';
import { SwipeableListItem } from '@/src/components/SwipeableListItem';
import { cancelNotification, scheduleReminderNotification } from '@/src/services/notificationService';
import { deleteReminder, getAllReminders, upsertReminder } from '@/src/storage/reminderQueries';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import { getTranslation } from '@/src/translations/getTranslation';
import type { Reminder } from '@/src/types/reminders';
import { formatAmPmTime } from '@/src/utils/datesHelper';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { FlatList, StyleSheet, Text, TextStyle, View } from 'react-native';

/** 1 → "1st", 2 → "2nd", 3 → "3rd", 4 → "4th", … */
const formatOrdinal = (n: number): string => {
    const j = n % 10;
    const k = n % 100;
    if (k >= 11 && k <= 13) return `${n}th`;
    if (j === 1) return `${n}st`;
    if (j === 2) return `${n}nd`;
    if (j === 3) return `${n}rd`;
    return `${n}th`;
};

/** `09:15` → `9:15am`, `14:00` → `2:00pm` */
const formatTime = (slot: string): string => {
    const [hStr, mStr] = slot.split(':');
    const h = parseInt(hStr, 10);
    const m = parseInt(mStr, 10);
    if (Number.isNaN(h) || Number.isNaN(m)) return '';
    return formatAmPmTime(new Date(2000, 0, 1, h, m));
};

/**
 * Reminder subtitle, matching list design:
 * - Daily: "Daily, 9:15am"
 * - Weekly: "Weekly, every Wed 2pm"
 * - Monthly: "Monthly, every 1st 12pm"
 * - Yearly: "Yearly, every Feb 12 10am"
 * - One-time: "Thu, Feb 12 10am"
 */
const formatSubtitle = (reminder: Reminder): string => {
    const timePart = reminder.time ? formatTime(reminder.time) : '';
    const d = new Date(reminder.date + 'T12:00:00');
    const { dayNamesShort, monthNamesShort } = getCalendarLocaleConfig();
    const weekday = dayNamesShort[d.getDay()];
    const monthName = monthNamesShort[d.getMonth()];
    const dayNum = d.getDate();

    if (reminder.repeat === 'daily') {
        return timePart ? `${getTranslation('daily')}, ${timePart}` : getTranslation('daily');
    }
    if (reminder.repeat === 'weekly') {
        const every = `${getTranslation('Global-Reminders_EveryLowercase')} ${weekday}`;
        return timePart ? `${getTranslation('weekly')}, ${every} ${timePart}` : `${getTranslation('weekly')}, ${every}`;
    }
    if (reminder.repeat === 'monthly') {
        const every = `${getTranslation('Global-Reminders_EveryLowercase')} ${formatOrdinal(dayNum)}`;
        return timePart ? `${getTranslation('monthly')}, ${every} ${timePart}` : `${getTranslation('monthly')}, ${every}`;
    }
    if (reminder.repeat === 'yearly') {
        const every = `${getTranslation('Global-Reminders_EveryLowercase')} ${monthName} ${dayNum}`;
        return timePart ? `${getTranslation('yearly')}, ${every} ${timePart}` : `${getTranslation('yearly')}, ${every}`;
    }

    const datePart = `${weekday}, ${monthName} ${dayNum}`;
    return timePart ? `${datePart} ${timePart}` : datePart;
};

export default function RemindersScreen() {
    const { highlightId: highlightIdParam, fromTab: fromTabParam } = useLocalSearchParams<{
        highlightId?: string;
        fromTab?: string;
    }>();
    const highlightIdRef = useRef(highlightIdParam);
    highlightIdRef.current = highlightIdParam;
    const fromTab = Array.isArray(fromTabParam) ? fromTabParam[0] : fromTabParam;

    const [reminders, setReminders] = useState<Reminder[]>([]);
    const [formVisible, setFormVisible] = useState(false);
    const [editTarget, setEditTarget] = useState<Reminder | undefined>(undefined);
    const [highlightedId, setHighlightedId] = useState<string | undefined>(undefined);

    const load = useCallback(async () => {
        const all = await getAllReminders();
        setReminders(all);
    }, []);

    useFocusEffect(
        useCallback(() => {
            const raw = highlightIdRef.current;
            const id = Array.isArray(raw)
                ? raw[0]
                : typeof raw === 'string' && raw.length > 0
                  ? raw
                  : undefined;
            if (id) {
                setHighlightedId(id);
                router.setParams({ highlightId: '' });
            }
            void load();
            return () => {
                setHighlightedId(undefined);
            };
        }, [load]),
    );

    useEffect(() => {
        const raw = highlightIdParam;
        const id = Array.isArray(raw)
            ? raw[0]
            : typeof raw === 'string' && raw.length > 0
              ? raw
              : undefined;
        if (!id) return;
        setHighlightedId(id);
        router.setParams({ highlightId: '' });
    }, [highlightIdParam]);

    /** Save (create or update) a reminder. */
    const handleSave = useCallback(async (reminder: Reminder) => {
        // Schedule first so a permission denial aborts before we mutate storage
        // or cancel an existing notification.
        const notificationId = (await scheduleReminderNotification(reminder)) ?? undefined;

        if (editTarget?.notificationId && editTarget.notificationId !== notificationId) {
            await cancelNotification(editTarget.notificationId).catch(() => {});
        }

        await upsertReminder({ ...reminder, notificationId });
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
        <HeaderLayout
            title={getTranslation('Global-Reminders_PageHeader')}
            backButton
            onBackPress={() =>
                router.navigate(fromTab === 'calendar' ? '/calendar' : '/')
            }
        >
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
                            highlighted={item.id === highlightedId}
                            onEdit={() => { setEditTarget(item); setFormVisible(true); }}
                            onDelete={() => handleDelete(item)}
                        />
                    )}
                    ListEmptyComponent={
                        <View style={styles.empty}>
                            <Text style={styles.emptyText}>
                                {getTranslation('Global-Reminders_NoReminders')}
                            </Text>
                        </View>
                    }
                />
                <View style={styles.footer}>
                    <Button
                        label={getTranslation('Global-Reminders_AddReminderButton')}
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
