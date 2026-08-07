import AppointmentCard from '@/src/components/AppointmentCard';
import { styles } from '@/src/components/calendar/CalendarDayViewModal.styles';
import { Text } from '@/src/components/CustomText';
import { Button } from '@/src/components/design-system/Button';
import { IconList } from '@/src/components/IconList';
import NoteList from '@/src/components/NoteList';
import { NotYetTrackedEmptyState } from '@/src/components/NotYetTrackedEmptyState';
import { lightColors } from '@/src/theme/colors';
import { fontSize, lineHeight } from '@/src/theme/fonts';
import { getTranslation } from '@/src/translations/getTranslation';
import type { CalendarDay } from '@/src/types/calendarItemTypes';
import { isCalendarDayUntracked } from '@/src/utils/calendarDayHelpers';
import { formatDayViewDate, getTodayIsoDate } from '@/src/utils/datesHelper';
import React from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const SHEET_MIN_HEIGHT_PX = 276;

export interface CalendarDayViewModalProps {
  visible: boolean;
  date: string;
  day: CalendarDay | null;
  onClose: () => void;
  onTrackNow: () => void;
}

export const CalendarDayViewModal = ({
  visible,
  date,
  day,
  onClose,
  onTrackNow,
}: CalendarDayViewModalProps) => {
  const insets = useSafeAreaInsets();
  const { height: windowHeight } = useWindowDimensions();
  const sheetMinHeight = Math.max(SHEET_MIN_HEIGHT_PX, windowHeight / 3);
  const isFutureDate = date > getTodayIsoDate();
  const isUntracked = isCalendarDayUntracked(day);
  const futureAppointments = isFutureDate ? (day?.appointments ?? []) : [];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}>
      <Pressable
        style={styles.backdrop}
        onPress={onClose}
        accessibilityLabel={getTranslation('Global_Cancel')}
      />
      <View
        style={[
          styles.sheet,
          {
            minHeight: sheetMinHeight,
            paddingBottom: Math.max(insets.bottom, 16),
          },
        ]}>
        <View style={styles.handle} />

        <Text
          fontVariant="medium"
          weight="600"
          size={fontSize.lg}
          lineHeight={lineHeight.xl}
          color={lightColors.black}
          style={styles.dateText}>
          {formatDayViewDate(date)}
        </Text>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          {isFutureDate ? (
            futureAppointments.length > 0 ? (
              <View style={styles.trackedContent}>
                {futureAppointments.map((appointment) => (
                  <AppointmentCard
                    key={appointment.id ?? appointment.title}
                    title={appointment.title}
                    dateTime={appointment.date}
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
                  {day.appointments.map((appointment) => (
                    <AppointmentCard
                      key={appointment.id ?? appointment.title}
                      title={appointment.title}
                      dateTime={appointment.date}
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
              onPress={onTrackNow}
            />
          </View>
        )}
      </View>
    </Modal>
  );
};
