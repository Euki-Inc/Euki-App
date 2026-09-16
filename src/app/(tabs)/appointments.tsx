/**
 * Appointments list screen — accessible from the Appointment icon on
 * Home and Calendar screens. Future / Past toggle; past list paginates
 * 4 items at a time via "See more".
 */
import { AppointmentFormSheet } from '@/src/components/appointments/AppointmentFormSheet';
import { Button } from '@/src/components/design-system/Button';
import { TogglableTabs } from '@/src/components/design-system/TogglableTabs';
import { HeaderLayout } from '@/src/components/layout/HeaderLayout';
import { SwipeableListItem } from '@/src/components/SwipeableListItem';
import { cancelNotification, scheduleAppointmentNotification } from '@/src/services/notificationService';
import { getAllAppointments, getCalendarDayByDate, upsertCalendarDay } from '@/src/storage/calendarQueries';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import type { Appointment } from '@/src/types/calendarItemTypes';
import { formatAppointmentDateTime, isoToLocalDateYmd } from '@/src/utils/datesHelper';
import { useFocusEffect } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextStyle, View } from 'react-native';

type AppointmentsTab = 'future' | 'past';

const PAST_PAGE_SIZE = 4;

const APPOINTMENT_TABS = [
    { value: 'future', label: 'Future' },
    { value: 'past', label: 'Past' },
] as const;

const appointmentTime = (appt: Appointment): number => {
    const t = new Date(appt.date).getTime();
    return Number.isNaN(t) ? 0 : t;
};

export default function AppointmentsScreen() {
    const [allAppointments, setAllAppointments] = useState<Appointment[]>([]);
    const [tab, setTab] = useState<AppointmentsTab>('future');
    const [pastVisibleCount, setPastVisibleCount] = useState(PAST_PAGE_SIZE);
    const [formVisible, setFormVisible] = useState(false);
    const [editTarget, setEditTarget] = useState<Appointment | undefined>(undefined);

    const load = useCallback(async () => {
        const all = (await getAllAppointments()) as Appointment[];
        setAllAppointments(all);
        setPastVisibleCount(PAST_PAGE_SIZE);
    }, []);

    useFocusEffect(
        useCallback(() => {
            void load();
        }, [load]),
    );

    const { futureAppointments, pastAppointments } = useMemo(() => {
        const now = Date.now();
        const future: Appointment[] = [];
        const past: Appointment[] = [];
        for (const appt of allAppointments) {
            const t = appointmentTime(appt);
            if (t >= now) future.push(appt);
            else past.push(appt);
        }
        future.sort((a, b) => appointmentTime(a) - appointmentTime(b));
        past.sort((a, b) => appointmentTime(b) - appointmentTime(a));
        return { futureAppointments: future, pastAppointments: past };
    }, [allAppointments]);

    const visibleAppointments =
        tab === 'future' ? futureAppointments : pastAppointments.slice(0, pastVisibleCount);
    const hasMorePast = tab === 'past' && pastVisibleCount < pastAppointments.length;

    const selectTab = useCallback((next: AppointmentsTab) => {
        setTab(next);
        if (next === 'past') setPastVisibleCount(PAST_PAGE_SIZE);
    }, []);

    /** Save (create or update) an appointment. */
    const handleSave = useCallback(
        async (appt: Appointment) => {
            if (editTarget?.notificationId) {
                await cancelNotification(editTarget.notificationId).catch(() => {});
            }

            const dayDate = isoToLocalDateYmd(appt.date);
            const day = await getCalendarDayByDate(dayDate);
            const existing = day?.appointments ?? [];
            const filtered = existing.filter((a) => a.id !== appt.id);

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
        },
        [editTarget, load],
    );

    /** Delete an appointment from its day. */
    const handleDelete = useCallback(
        async (appt: Appointment) => {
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
        },
        [load],
    );

    return (
        <HeaderLayout title="Appointments" backButton>
            <View style={styles.body}>
                <TogglableTabs
                    options={APPOINTMENT_TABS}
                    value={tab}
                    onChange={selectTab}
                />

                <FlatList
                    data={visibleAppointments}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={[
                        styles.listContent,
                        visibleAppointments.length === 0 && styles.listContentEmpty,
                    ]}
                    renderItem={({ item }) => (
                        <SwipeableListItem
                            title={item.title}
                            subtitle={formatAppointmentDateTime(item.date)}
                            onEdit={() => {
                                setEditTarget(item);
                                setFormVisible(true);
                            }}
                            onDelete={() => handleDelete(item)}
                        />
                    )}
                    ListEmptyComponent={
                        <View style={styles.empty}>
                            <Text style={styles.emptyText}>
                                You have no appointments at{'\n'}this time.
                            </Text>
                        </View>
                    }
                    ListFooterComponent={
                        hasMorePast ? (
                            <Pressable
                                style={styles.seeMore}
                                onPress={() =>
                                    setPastVisibleCount((count) => count + PAST_PAGE_SIZE)
                                }
                                accessibilityRole="button"
                                accessibilityLabel="See more past appointments"
                            >
                                <Text style={styles.seeMoreText}>See more</Text>
                            </Pressable>
                        ) : null
                    }
                />

                <View style={styles.footer}>
                    <Button
                        label="Add Appointment"
                        onPress={() => {
                            setEditTarget(undefined);
                            setFormVisible(true);
                        }}
                        style={styles.addBtn}
                    />
                </View>
            </View>

            <AppointmentFormSheet
                visible={formVisible}
                initial={editTarget}
                onClose={() => {
                    setFormVisible(false);
                    setEditTarget(undefined);
                }}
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
    seeMore: {
        alignItems: 'center',
        paddingVertical: 8,
        marginBottom: 8,
    },
    seeMoreText: {
        fontSize: fontSize.md,
        lineHeight: lineHeight.md,
        fontFamily: fontFamily.regular,
        fontWeight: fontWeight.regular as TextStyle['fontWeight'],
        color: lightColors.primary,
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
