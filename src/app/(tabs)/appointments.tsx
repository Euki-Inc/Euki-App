/**
 * Appointments list screen — accessible from the Appointment icon on
 * Home and Calendar screens. Future / Past toggle; lists show 4 items
 * initially with "See more" to reveal the rest.
 */
import { AppointmentFormSheet } from '@/src/components/appointments/AppointmentFormSheet';
import { Button } from '@/src/components/design-system/Button';
import { TogglableTabs } from '@/src/components/design-system/TogglableTabs';
import { HeaderLayout } from '@/src/components/layout/HeaderLayout';
import { SwipeableListItem } from '@/src/components/SwipeableListItem';
import { cancelNotification, scheduleAppointmentNotification } from '@/src/services/notificationService';
import { getAllAppointments, getCalendarDayByDate, upsertCalendarDay } from '@/src/storage/calendarQueries';
import { getTranslation } from '@/src/translations/getTranslation';
import type { Appointment } from '@/src/types/calendarItemTypes';
import { formatAppointmentDateTime, isoToLocalDateYmd } from '@/src/utils/datesHelper';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import { styles } from './appointments.styles';

type AppointmentsTab = 'future' | 'past';

const PAGE_SIZE = 4;

const APPOINTMENT_TABS = [
    { value: 'future', label: getTranslation('Global-Appointments_FutureHeading') },
    { value: 'past', label: getTranslation('Global-Appointments_PastHeading') },
] as const;

const appointmentTime = (appt: Appointment): number => {
    const t = new Date(appt.date).getTime();
    return Number.isNaN(t) ? 0 : t;
};

export default function AppointmentsScreen() {
    const { highlightId: highlightIdParam } = useLocalSearchParams<{ highlightId?: string }>();
    const highlightIdRef = useRef(highlightIdParam);
    highlightIdRef.current = highlightIdParam;

    const [allAppointments, setAllAppointments] = useState<Appointment[]>([]);
    const [tab, setTab] = useState<AppointmentsTab>('future');
    const [listExpanded, setListExpanded] = useState(false);
    const [formVisible, setFormVisible] = useState(false);
    const [editTarget, setEditTarget] = useState<Appointment | undefined>(undefined);
    const [highlightedId, setHighlightedId] = useState<string | undefined>(undefined);

    const load = useCallback(async () => {
        const all = (await getAllAppointments()) as Appointment[];
        setAllAppointments(all);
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
                // Clear the route param without re-running this focus effect.
                router.setParams({ highlightId: '' });
            }
            void load();
            return () => {
                setHighlightedId(undefined);
            };
        }, [load]),
    );

    // Also apply when navigating here while the screen is already focused.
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

    useEffect(() => {
        if (!highlightedId || allAppointments.length === 0) return;
        const appt = allAppointments.find((a) => a.id === highlightedId);
        if (!appt) return;
        const isPast = appointmentTime(appt) < Date.now();
        setTab(isPast ? 'past' : 'future');
        setListExpanded(true);
    }, [highlightedId, allAppointments]);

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

    const tabAppointments = tab === 'future' ? futureAppointments : pastAppointments;
    const visibleAppointments = listExpanded
        ? tabAppointments
        : tabAppointments.slice(0, PAGE_SIZE);
    const hasMore = !listExpanded && tabAppointments.length > PAGE_SIZE;

    const selectTab = useCallback((next: AppointmentsTab) => {
        setTab(next);
        setListExpanded(false);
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

            let notificationId: string | undefined;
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
        <HeaderLayout title={getTranslation('Global-Appointments_PageHeader')} backButton={true}>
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
                            highlighted={item.id === highlightedId}
                            location={item.location}
                            details={item.details}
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
                                {getTranslation('Global-Appointments_NoAppointments')}
                            </Text>
                        </View>
                    }
                    ListFooterComponent={
                        hasMore ? (
                            <Pressable
                                style={styles.seeMore}
                                onPress={() => setListExpanded(true)}
                                accessibilityRole="button"
                                accessibilityLabel="See more appointments"
                            >
                                <Text style={styles.seeMoreText}>{getTranslation('Global-Appointments_SeeMoreButton')}</Text>
                            </Pressable>
                        ) : null
                    }
                />

                <View style={styles.footer}>
                    <Button
                        label={getTranslation('Global-Appointments_AddAppointmentButton')}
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
