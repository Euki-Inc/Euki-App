import { CalendarDayViewModal } from '@/src/components/calendar/CalendarDayViewModal';
import CalendarList from '@/src/components/calendar/CalendarList';
import { HeaderLayout } from '@/src/components/layout/HeaderLayout';
import { TrackModal } from '@/src/components/track/TrackModal';
import { getCalendarViewDays } from '@/src/storage/calendarQueries';
import { getTranslation } from '@/src/translations/getTranslation';
import type { CalendarDay } from '@/src/types/calendarItemTypes';
import { getTodayIsoDate } from '@/src/utils/datesHelper';
import { useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';

export default function CalendarScreen() {
    const [days, setDays] = useState<CalendarDay[]>([]);
    const [selectedDate, setSelectedDate] = useState<string | undefined>();
    const [dayViewVisible, setDayViewVisible] = useState(false);
    const [trackVisible, setTrackVisible] = useState(false);

    const loadDays = useCallback(async () => {
        try {
            const result = await getCalendarViewDays();
            setDays(result);
        } catch (err) {
            console.error('[CalendarScreen] Failed to load calendar days:', err);
        }
    }, []);

    useFocusEffect(
        useCallback(() => {
            loadDays();
        }, [loadDays]),
    );

    const selectedDay = days.find((d) => d.date === selectedDate) ?? null;

    const handleDayPress = useCallback((dateString: string) => {
        setSelectedDate(dateString);
        setDayViewVisible(true);
    }, []);

    const handleDayViewClose = useCallback(() => {
        setDayViewVisible(false);
    }, []);

    const handleTrackNow = useCallback(() => {
        setDayViewVisible(false);
        setTrackVisible(true);
    }, []);

    const handleTrackClose = useCallback(() => {
        setTrackVisible(false);
        setDayViewVisible(false);
    }, []);

    const handleTrackSaved = useCallback(() => {
        loadDays();
    }, [loadDays]);

    const trackDate = selectedDate ?? getTodayIsoDate();

    return (
        <HeaderLayout
            title={getTranslation('Global-NavBar_CalendarLabel')}
            reminderButton={true}
            appointmentButton={true}>
            <CalendarList
                calendarDays={days}
                selectedDate={selectedDate}
                onDayPress={handleDayPress}
            />

            <CalendarDayViewModal
                visible={dayViewVisible}
                date={trackDate}
                day={selectedDay}
                onClose={handleDayViewClose}
                onTrackNow={handleTrackNow}
            />

            {trackVisible ? (
                <TrackModal
                    visible={trackVisible}
                    date={trackDate}
                    onClose={handleTrackClose}
                    onSaved={handleTrackSaved}
                />
            ) : null}
        </HeaderLayout>
    );
}
