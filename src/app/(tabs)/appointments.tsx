/**
 * Appointments list screen — accessible from the Appointment icon on
 * Home and Calendar screens. Shows upcoming (future) appointments sorted
 * by date, with swipe-to-edit and swipe-to-delete per row.
 */
import { AppointmentFormSheet } from '@/src/components/appointments/AppointmentFormSheet';
import { Button } from '@/src/components/design-system/Button';
import { HeaderLayout } from '@/src/components/layout/HeaderLayout';
import { SwipeableListItem } from '@/src/components/SwipeableListItem';
import { cancelNotification, scheduleAppointmentNotification } from '@/src/services/notificationService';
import { getCalendarDayByDate, upsertCalendarDay } from '@/src/storage/calendarQueries';
import { getAllAppointments } from '@/src/storage/calendarQueries';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight } from '@/src/theme/fonts';
import type { Appointment } from '@/src/types/calendarItemTypes';
import { formatAppointmentDateTime, isoToLocalDateYmd } from '@/src/utils/datesHelper';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text, TextStyle, View } from 'react-native';

export default function AppointmentsScreen() {
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [formVisible, setFormVisible] = useState(false);
    const [editTarget, setEditTarget] = useState<Appointment | undefined>(undefined);

    const load = useCallback(async () => {
        const all = await getAllAppointments();
        const now = Date.now();
        const upcoming = (all as Appointment[]).filter((appt) => {
            const t = new Date(appt.date).getTime();
            return !Number.isNaN(t) && t >= now;
        });
        setAppointments(upcoming);
    }, []);

    useFocusEffect(useCallback(() => { void load(); }, [load]));

    /** Save (create or update) an appointment. */
    const handleSave = useCallback(async (appt: Appointment) => {
        // Cancel old notification if editing
        if (editTarget?.notificationId) {
            await cancelNotification(editTarget.notificationId).catch(() => {});
        }

        // Calendar day key uses local date (not UTC slice of the ISO string).
        const dayDate = isoToLocalDateYmd(appt.date);
        const day = await getCalendarDayByDate(dayDate);
        const existing = day?.appointments ?? [];
        const filtered = existing.filter((a) => a.id !== appt.id);

        // Schedule new notification if alert is set
        let notificationId = appt.notificationId;
        if (appt.alertOption) {
            notificationId = (await scheduleAppointmentNotification(appt)) ?? undefined;
        }

        const updated: Appointment = { ...appt, notificationId };

        const base = day ?? {
            date: dayDate,
            isBleeding: false,
            isPredictedBleedingDay: false,
            note: null,
            appointments: [],
        };

        await upsertCalendarDay({
            ...base,
            appointments: [...filtered, updated],
        });

        await load();
    }, [editTarget, load]);

    /** Delete an appointment from its day. */
    const handleDelete = useCallback(async (appt: Appointment) => {
        if (appt.notificationId) {
            await cancelNotification(appt.notificationId).catch(() => {});
        }
        const dayDate = isoToLocalDateYmd(appt.date);
        const day = await getCalendarDayByDate(dayDate);
        if (!day) return;
        await upsertCalendarDay({
            ...day,
            appointments: (day.appointments ?? []).filter((a) => a.id !== appt.id),
        });
        await load();
    }, [load]);

    return (
        <HeaderLayout title="Appointments" backButton>
            <View style={styles.body}>
                <FlatList
                    data={appointments}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.listContent}
                    renderItem={({ item }) => (
                        <SwipeableListItem
                            title={item.title}
                            subtitle={formatAppointmentDateTime(item.date)}
                            onEdit={() => { setEditTarget(item); setFormVisible(true); }}
                            onDelete={() => handleDelete(item)}
                        />
                    )}
                    ListEmptyComponent={
                        <View style={styles.empty}>
                            <Text style={styles.emptyText}>No appointments yet.</Text>
                        </View>
                    }
                />
                <View style={styles.footer}>
                    <Button
                        label="Add Appointment"
                        onPress={() => { setEditTarget(undefined); setFormVisible(true); }}
                        style={styles.addBtn}
                    />
                </View>
            </View>

            <AppointmentFormSheet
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
    empty: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 60,
    },
    emptyText: {
        fontSize: fontSize.md,
        fontFamily: fontFamily.regular,
        fontWeight: fontWeight.regular as TextStyle['fontWeight'],
        color: lightColors.gray2,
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
