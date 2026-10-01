import AppointmentCard from '@/src/components/AppointmentCard';
import { AppointmentFormSheet } from '@/src/components/appointments/AppointmentFormSheet';
import { Button } from '@/src/components/design-system/Button';
import { IconList } from '@/src/components/IconList';
import { HeaderLayout } from '@/src/components/layout/HeaderLayout';
import NoteList from '@/src/components/NoteList';
import { NotYetTrackedEmptyState } from '@/src/components/NotYetTrackedEmptyState';
import { SwipableTileData, SwipableTiles } from '@/src/components/SwipableTiles';
import { TrackModal } from '@/src/components/track/TrackModal';
import {
  cancelNotification,
  scheduleAppointmentNotification,
} from '@/src/services/notificationService';
import {
  getCalendarDayByDate,
  getLast30DaysWithGapsFilled,
  upsertCalendarDay,
} from '@/src/storage/calendarQueries';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import { getTranslation } from '@/src/translations/getTranslation';
import type { Appointment, CalendarDay } from '@/src/types/calendarItemTypes';
import { isCalendarDayUntracked } from '@/src/utils/calendarDayHelpers';
import { getTodayIsoDate, isoToLocalDateYmd } from '@/src/utils/datesHelper';
import { mapLatest10DaysToSwipableTileData } from '@/src/utils/swipableTilesHelper';
import { useFocusEffect, router } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextStyle, View } from 'react-native';

/** Space reserved above the tab bar for the fixed Track now button (incl. Button margins). */
const TRACK_NOW_FOOTER_HEIGHT = 94;

export default function HomeScreen() {
  const [latest30Days, setLatest30Days] = useState<CalendarDay[]>([]);
  const [centeredIndex, setCenteredIndex] = useState(0);
  const [trackModalVisible, setTrackModalVisible] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [editTarget, setEditTarget] = useState<Appointment | undefined>(undefined);
  const tiles: SwipableTileData[] = useMemo(
    () => mapLatest10DaysToSwipableTileData(latest30Days),
    [latest30Days],
  );

  const centeredDay = useMemo(() => {
    if (tiles.length === 0) {
      return undefined;
    }
    const idx = Math.min(Math.max(0, centeredIndex), tiles.length - 1);
    const dateKey = tiles[idx]?.id;
    return latest30Days.find(d => d.date === dateKey);
  }, [tiles, centeredIndex, latest30Days]);

  const trackDate = centeredDay?.date ?? getTodayIsoDate();
  const centeredDateRef = useRef<string | undefined>(undefined);
  centeredDateRef.current = centeredDay?.date;

  /**
   * Reloads the last 30 days. When `preserveDate` is provided (e.g. after
   * saving from a non-today date), keeps the view centered on that date
   * instead of snapping back to today.
   */
  const loadLatest30Days = useCallback(async (preserveDate?: string) => {
    const days = await getLast30DaysWithGapsFilled();
    setLatest30Days(days);
    if (preserveDate) {
      const idx = days.findIndex(d => d.date === preserveDate);
      setCenteredIndex(idx >= 0 ? idx : Math.max(0, days.length - 1));
    } else {
      setCenteredIndex(Math.max(0, days.length - 1));
    }
  }, []);

  // Reload when Home gains focus (e.g. after tracking from Calendar), keeping
  // the current centered date when one exists.
  useFocusEffect(
    useCallback(() => {
      void loadLatest30Days(centeredDateRef.current);
    }, [loadLatest30Days]),
  );

  useEffect(() => {
    setCenteredIndex(i => Math.min(i, Math.max(0, tiles.length - 1)));
  }, [tiles.length]);

  const handleAppointmentSave = useCallback(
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

      await loadLatest30Days(centeredDateRef.current);
    },
    [editTarget, loadLatest30Days],
  );

  const isUntracked = isCalendarDayUntracked(centeredDay);

  return (
    <HeaderLayout
      title={getTranslation('Global-NavBar_HomeLabel')}
      reminderButton={true}
      appointmentButton={true}
      onAppointmentPress={() => router.push('/appointments')}
      onReminderPress={() => router.push('/reminders')}
    >
      <View style={styles.body}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.scrollContent,
            isUntracked && styles.scrollContentFill,
            { paddingBottom: TRACK_NOW_FOOTER_HEIGHT },
          ]}
          showsVerticalScrollIndicator={false}
        >
          <SwipableTiles
            tiles={tiles}
            onCenteredIndexChange={setCenteredIndex}
          />
          {isUntracked ? (
            <NotYetTrackedEmptyState />
          ) : (
            <View style={styles.trackedLabelContainer}>
              <Text style={styles.trackedLabel}>{getTranslation('Home_YouTracked')}</Text>
              <IconList day={centeredDay!} />
              {centeredDay?.note && <NoteList note={centeredDay.note} />}
              {centeredDay?.appointments?.length ? (
                <View>
                  <View style={styles.separator} />
                  {centeredDay.appointments.map(appointment => (
                    <AppointmentCard
                      key={appointment.id}
                      title={appointment.title}
                      dateTime={appointment.date}
                      onPress={() => {
                        setEditTarget(appointment);
                        setFormVisible(true);
                      }}
                    />
                  ))}
                </View>
              ) : null}
            </View>
          )}
        </ScrollView>
        <View style={styles.buttonBar}>
          <Button
            label={getTranslation('Home_TrackNowButton')}
            onPress={() => setTrackModalVisible(true)}
            style={styles.trackNowButton}
          />
        </View>
      </View>
      {trackModalVisible ? (
        <TrackModal
          visible={trackModalVisible}
          date={trackDate}
          onClose={() => setTrackModalVisible(false)}
          onSaved={() => loadLatest30Days(trackDate)}
        />
      ) : null}
      <AppointmentFormSheet
        visible={formVisible}
        initial={editTarget}
        onClose={() => {
          setFormVisible(false);
          setEditTarget(undefined);
        }}
        onSave={handleAppointmentSave}
      />
    </HeaderLayout>
  );
}


const styles = StyleSheet.create({
  body: {
    flex: 1,
    backgroundColor: lightColors.white,
  },
  scroll: {
    flex: 1,
    backgroundColor: lightColors.white,
  },
  scrollContent: {
    backgroundColor: lightColors.white,
  },
  scrollContentFill: {
    flexGrow: 1,
  },
  trackedLabelContainer: {
    paddingHorizontal: 16,
  },
  separator: {
    alignSelf: 'stretch',
    height: 1,
    backgroundColor: '#DCDCDC',
    marginTop: 16,
  },
  trackedLabel: {
    marginTop: 16,

    marginHorizontal: 24,
    color: lightColors.black,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    fontStyle: 'normal',
    fontWeight: fontWeight.mediumPlus as TextStyle['fontWeight'],
    lineHeight: lineHeight.sm,
    textAlign: 'center',
  },
  buttonBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    paddingBottom: 22,
  },
  trackNowButton: {
    marginBottom: 0,
  },
});
