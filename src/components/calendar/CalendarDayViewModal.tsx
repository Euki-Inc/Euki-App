import AppointmentCard from '@/src/components/AppointmentCard';
import { styles } from '@/src/components/calendar/CalendarDayViewModal.styles';
import { Text } from '@/src/components/CustomText';
import { Button } from '@/src/components/design-system/Button';
import { IconList } from '@/src/components/IconList';
import NoteList from '@/src/components/NoteList';
import { NotYetTrackedEmptyState } from '@/src/components/NotYetTrackedEmptyState';
import { getAllCycleData } from '@/src/storage/calendarQueries';
import {
  getIsPeriodPredictionAllowed,
  getIsTrackPeriodAllowed,
} from '@/src/storage/cycleSettingsStorage';
import { getInsightsMetrics } from '@/src/storage/insightsMetricsStorage';
import { getTranslation } from '@/src/translations/getTranslation';
import type { CalendarDay } from '@/src/types/calendarItemTypes';
import { isCalendarDayUntracked } from '@/src/utils/calendarDayHelpers';
import { getCycleDayNumberForCalendarDate } from '@/src/utils/cycleDayHelpers';
import { formatDayViewDate, getTodayIsoDate } from '@/src/utils/datesHelper';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Animated,
  Modal,
  Pressable,
  ScrollView,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const SHEET_MIN_HEIGHT_PX = 276;
const SHEET_SLIDE_DURATION_MS = 280;

export interface CalendarDayViewModalProps {
  visible: boolean;
  date: string;
  day: CalendarDay | null;
  onClose: () => void;
  onTrackNow: () => void;
  /** Called after the sheet closes when an appointment card is pressed. */
  onAppointmentPress?: (appointmentId: string) => void;
}

export const CalendarDayViewModal = ({
  visible,
  date,
  day,
  onClose,
  onTrackNow,
  onAppointmentPress,
}: CalendarDayViewModalProps) => {
  const insets = useSafeAreaInsets();
  const { height: windowHeight } = useWindowDimensions();
  const sheetMinHeight = Math.max(SHEET_MIN_HEIGHT_PX, windowHeight / 3);
  const isFutureDate = date > getTodayIsoDate();
  const isUntracked = isCalendarDayUntracked(day);
  const futureAppointments = isFutureDate ? (day?.appointments ?? []) : [];

  /** Keep Modal mounted while the close animation runs. */
  const [presented, setPresented] = useState(false);
  const [cycleDayLabel, setCycleDayLabel] = useState('');
  const sheetTranslateY = useRef(new Animated.Value(windowHeight)).current;
  const closingRef = useRef(false);

  useEffect(() => {
    if (!visible || !date) {
      setCycleDayLabel('');
      return;
    }
    let cancelled = false;
    setCycleDayLabel('');
    const loadCycleDay = async () => {
      try {
        const [trackPeriodAllowed, periodPredictionAllowed, cycles, metrics] =
          await Promise.all([
            getIsTrackPeriodAllowed(),
            getIsPeriodPredictionAllowed(),
            getAllCycleData(),
            getInsightsMetrics(),
          ]);
        if (cancelled) return;
        if (!trackPeriodAllowed) {
          setCycleDayLabel('');
          return;
        }

        const prediction =
          periodPredictionAllowed &&
          metrics.nextCycleDay != null &&
          metrics.avgCycleLength != null &&
          metrics.avgPeriodLength != null &&
          metrics.avgCycleLength >= 1 &&
          metrics.avgPeriodLength >= 1
            ? {
                nextCycleDay: metrics.nextCycleDay,
                avgCycleLength: metrics.avgCycleLength,
                avgPeriodLength: metrics.avgPeriodLength,
              }
            : null;

        // Cap at the 4th predicted cycle — no label beyond that horizon.
        const dayNumber = getCycleDayNumberForCalendarDate(
          cycles,
          date,
          prediction,
        );
        if (cancelled) return;
        setCycleDayLabel(
          dayNumber != null
            ? `${getTranslation('Global_CycleDayFormat')} ${dayNumber}`
            : '',
        );
      } catch {
        if (!cancelled) setCycleDayLabel('');
      }
    };
    void loadCycleDay();
    return () => {
      cancelled = true;
    };
  }, [visible, date]);

  const animateIn = useCallback(() => {
    closingRef.current = false;
    sheetTranslateY.setValue(windowHeight);
    Animated.timing(sheetTranslateY, {
      toValue: 0,
      duration: SHEET_SLIDE_DURATION_MS,
      useNativeDriver: true,
    }).start();
  }, [sheetTranslateY, windowHeight]);

  const animateOut = useCallback(
    (onFinished?: () => void) => {
      if (closingRef.current) {
        return;
      }
      closingRef.current = true;
      Animated.timing(sheetTranslateY, {
        toValue: windowHeight,
        duration: SHEET_SLIDE_DURATION_MS,
        useNativeDriver: true,
      }).start(({ finished }) => {
        if (!finished) {
          closingRef.current = false;
          return;
        }
        onFinished?.();
        setPresented(false);
        closingRef.current = false;
      });
    },
    [sheetTranslateY, windowHeight],
  );

  useEffect(() => {
    if (visible) {
      setPresented(true);
      animateIn();
      return;
    }
    if (presented && !closingRef.current) {
      animateOut(onClose);
    }
  }, [visible]); // eslint-disable-line react-hooks/exhaustive-deps -- only react to `visible`

  const handleClose = useCallback(() => {
    animateOut(onClose);
  }, [animateOut, onClose]);

  const handleTrackNow = useCallback(() => {
    animateOut(() => {
      onClose();
      onTrackNow();
    });
  }, [animateOut, onClose, onTrackNow]);

  const handleAppointmentPress = useCallback(
    (appointmentId: string) => {
      animateOut(() => {
        onClose();
        onAppointmentPress?.(appointmentId);
      });
    },
    [animateOut, onClose, onAppointmentPress],
  );

  return (
    <Modal
      visible={presented}
      transparent
      animationType="none"
      presentationStyle="overFullScreen"
      statusBarTranslucent
      onRequestClose={handleClose}>
      <View style={styles.root}>
        <Pressable
          style={styles.dismissArea}
          onPress={handleClose}
          accessibilityRole="button"
          accessibilityLabel={getTranslation('Global_Cancel')}
        />
        <Animated.View
          style={[
            styles.sheet,
            { transform: [{ translateY: sheetTranslateY }] },
          ]}
          pointerEvents="box-none">
          <View
            style={[
              styles.sheetInner,
              {
                minHeight: sheetMinHeight,
                paddingBottom: Math.max(insets.bottom, 16),
              },
            ]}
            pointerEvents="auto">
            <Text style={styles.dateText}>{formatDayViewDate(date)}</Text>
            {cycleDayLabel ? (
              <Text style={styles.cycleDayText}>{cycleDayLabel}</Text>
            ) : null}

            <ScrollView
              style={styles.scroll}
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}>
              {isFutureDate ? (
                futureAppointments.length > 0 ? (
                  <View style={styles.trackedContent}>
                    {futureAppointments.map((appointment, index) => (
                      <AppointmentCard
                        key={appointment.id ?? appointment.title}
                        title={appointment.title}
                        dateTime={appointment.date}
                        showSectionTitle={index === 0}
                        onPress={() => handleAppointmentPress(appointment.id)}
                      />
                    ))}
                  </View>
                ) : null
              ) : isUntracked ? (
                <NotYetTrackedEmptyState />
              ) : (
                <View style={styles.trackedContent}>
                  <Text style={styles.trackedLabel}>
                    {getTranslation('Home_YouTracked')}
                  </Text>
                  <IconList day={day!} />
                  {day?.note ? <NoteList note={day.note} /> : null}
                  {day?.appointments?.length ? (
                    <View style={styles.appointmentList}>
                      <View style={styles.separator} />
                      {day.appointments.map((appointment, index) => (
                        <AppointmentCard
                          key={appointment.id ?? appointment.title}
                          title={appointment.title}
                          dateTime={appointment.date}
                          showSectionTitle={index === 0}
                          onPress={() => handleAppointmentPress(appointment.id)}
                        />
                      ))}
                    </View>
                  ) : null}
                </View>
              )}
            </ScrollView>

            {!isFutureDate && (
              <View style={styles.footer}>
                <Button
                  label={getTranslation('Home_TrackNowButton')}
                  onPress={handleTrackNow}
                />
              </View>
            )}
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};
