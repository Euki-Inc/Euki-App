import { CalendarDayViewModal } from '@/src/components/calendar/CalendarDayViewModal';
import CalendarList, {
    type CalendarPeriodPrediction,
} from '@/src/components/calendar/CalendarList';
import { CALENDAR_FUTURE_SCROLL_RANGE } from '@/src/components/calendar/CalendarList.styles';
import { HeaderLayout } from '@/src/components/layout/HeaderLayout';
import { TrackModal } from '@/src/components/track/TrackModal';
import { getCalendarDaysInRange } from '@/src/storage/calendarQueries';
import {
    getIsPeriodPredictionAllowed,
    getIsTrackPeriodAllowed,
} from '@/src/storage/cycleSettingsStorage';
import { getInsightsMetrics } from '@/src/storage/insightsMetricsStorage';
import { getTranslation } from '@/src/translations/getTranslation';
import type { CalendarDay } from '@/src/types/calendarItemTypes';
import {
    CALENDAR_HISTORY_START,
    getFirstDayOfMonthYearsAgo,
    getIsoDateMonthsAhead,
    getTodayIsoDate,
} from '@/src/utils/datesHelper';
import { useFocusEffect, router } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
/** How many years of data to load per chunk. */
const LOAD_CHUNK_YEARS = 2;
/**
 * Trigger the next historical load when the visible month is this many months
 * away from (or past) the oldest loaded boundary.
 */
const PRELOAD_THRESHOLD_MONTHS = 3;

/** Subtract `years` from an ISO date string, clamped to CALENDAR_HISTORY_START. */
function subtractYearsFromIso(isoDate: string, years: number): string {
    const d = new Date(isoDate);
    d.setFullYear(d.getFullYear() - years);
    const result = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-01`;
    return result < CALENDAR_HISTORY_START ? CALENDAR_HISTORY_START : result;
}

export default function CalendarScreen() {
    const [days, setDays] = useState<CalendarDay[]>([]);
    const [selectedDate, setSelectedDate] = useState<string | undefined>();
    const [dayViewVisible, setDayViewVisible] = useState(false);
    const [trackVisible, setTrackVisible] = useState(false);
    const [periodPrediction, setPeriodPrediction] = useState<CalendarPeriodPrediction | null>(
        null,
    );

    /**
     * Oldest ISO date for which we have loaded DB data.
     * Starts at 2 years ago and extends backward in 2-year chunks as the
     * user scrolls up.
     */
    const loadedFromRef = useRef(getFirstDayOfMonthYearsAgo(LOAD_CHUNK_YEARS));
    /** Guard against concurrent loads. */
    const isLoadingMoreRef = useRef(false);

    /** (Re)load all currently-loaded history + future on focus or after a save. */
    const loadDays = useCallback(async () => {
        try {
            const end = getIsoDateMonthsAhead(CALENDAR_FUTURE_SCROLL_RANGE);
            const [result, metrics, trackPeriodAllowed, periodPredictionAllowed] =
                await Promise.all([
                    getCalendarDaysInRange(loadedFromRef.current, end),
                    getInsightsMetrics(),
                    getIsTrackPeriodAllowed(),
                    getIsPeriodPredictionAllowed(),
                ]);
            setDays(result);

            const canPredict =
                trackPeriodAllowed &&
                periodPredictionAllowed &&
                metrics.nextCycleDay != null &&
                metrics.avgCycleLength != null &&
                metrics.avgPeriodLength != null &&
                metrics.avgCycleLength >= 1 &&
                metrics.avgPeriodLength >= 1;

            setPeriodPrediction(
                canPredict
                    ? {
                          nextCycleDay: metrics.nextCycleDay!,
                          avgCycleLength: metrics.avgCycleLength!,
                          avgPeriodLength: metrics.avgPeriodLength!,
                      }
                    : null,
            );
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
        setTrackVisible(true);
    }, []);

    const handleTrackClose = useCallback(() => {
        setTrackVisible(false);
        setDayViewVisible(false);
    }, []);

    const handleTrackSaved = useCallback(() => {
        loadDays();
    }, [loadDays]);

    /**
     * Called every time the visible month changes. When the user scrolls within
     * PRELOAD_THRESHOLD_MONTHS of the oldest loaded data, extend the window
     * backward by LOAD_CHUNK_YEARS and merge the new rows.
     */
    const handleVisibleMonthChange = useCallback(async (visibleMonth: string) => {
        if (isLoadingMoreRef.current) return;
        if (loadedFromRef.current <= CALENDAR_HISTORY_START) return;

        const loadedFrom = new Date(loadedFromRef.current);
        const visible = new Date(visibleMonth);
        // Positive = visible is ahead of loadedFrom (approaching from future side).
        const monthsAheadOfBoundary =
            (visible.getFullYear() - loadedFrom.getFullYear()) * 12 +
            (visible.getMonth() - loadedFrom.getMonth());

        if (monthsAheadOfBoundary > PRELOAD_THRESHOLD_MONTHS) return;

        isLoadingMoreRef.current = true;
        try {
            const newStart = subtractYearsFromIso(loadedFromRef.current, LOAD_CHUNK_YEARS);
            const newEnd = loadedFromRef.current;
            const older = await getCalendarDaysInRange(newStart, newEnd);
            loadedFromRef.current = newStart;
            setDays((prev) => {
                const seen = new Set(prev.map((d) => d.date));
                const fresh = older.filter((d) => !seen.has(d.date));
                return [...fresh, ...prev];
            });
        } catch (err) {
            console.error('[CalendarScreen] Failed to load historical calendar days:', err);
        } finally {
            isLoadingMoreRef.current = false;
        }
    }, []);

    const trackDate = selectedDate ?? getTodayIsoDate();

    return (
        <HeaderLayout
            title={getTranslation('Global-NavBar_CalendarLabel')}
            reminderButton={true}
            appointmentButton={true}
            onAppointmentPress={() =>
                router.push({ pathname: '/appointments', params: { fromTab: 'calendar' } })
            }
            onReminderPress={() =>
                router.push({ pathname: '/reminders', params: { fromTab: 'calendar' } })
            }
        >
            <CalendarList
                calendarDays={days}
                selectedDate={selectedDate}
                onDayPress={handleDayPress}
                onVisibleMonthChange={handleVisibleMonthChange}
                periodPrediction={periodPrediction}
            />

            <CalendarDayViewModal
                visible={dayViewVisible}
                date={trackDate}
                day={selectedDay}
                onClose={handleDayViewClose}
                onTrackNow={handleTrackNow}
                onAppointmentPress={(appointmentId) =>
                    router.push({
                        pathname: '/appointments',
                        params: { highlightId: appointmentId, fromTab: 'calendar' },
                    })
                }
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
