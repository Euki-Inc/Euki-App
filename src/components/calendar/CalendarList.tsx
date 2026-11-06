import {
    appointmentsDot,
    bleedingDot,
    bodyDot,
    CALENDAR_FUTURE_SCROLL_RANGE,
    CALENDAR_MONTH_HEIGHT,
    calendarStyle,
    calendarTheme,
    containerStyle,
    contraceptionDot,
    emotionsDot,
    noteDot,
    sexualActivityDot,
    testsDot,
} from '@/src/components/calendar/CalendarList.styles';
import '@/src/components/calendar/calendarTranslations';
import { DayComponent } from '@/src/components/calendar/DayComponent';
import EukiCalendarList, { type EukiCalendarListRef } from '@/src/components/calendar/EukiCalendarList';
import { Button } from '@/src/components/design-system/Button';
import { lightColors } from '@/src/theme/colors';
import { getTranslation } from '@/src/translations/getTranslation';
import type {
    BodySymptomCounts,
    CalendarDay,
    CalendarMarkedDay,
    CalendarMarkedDot,
    ContraceptionSection,
    EmotionCounts,
    SexualActivitySection,
    TestsSection,
} from '@/src/types/calendarItemTypes';
import { hasBleedingActivity } from '@/src/utils/calendarDayHelpers';
import {
    CALENDAR_PAST_SCROLL_RANGE,
    diffIsoDaysLocal,
    getDateFromIsoString,
    getFirstDayOfCurrentMonthIso,
    getIsoDateMonthsAhead,
    getTodayIsoDate,
} from '@/src/utils/datesHelper';
import {
    eachIsoDateInclusive,
    getPredictedPeriodRanges,
} from '@/src/utils/predictedPeriodHelpers';
import { useCallback, useMemo, useRef } from 'react';
import { Dimensions, View } from 'react-native';

const hasEmotionActivity = (emotions?: EmotionCounts): boolean =>
    !!emotions && Object.values(emotions).some(Boolean);

const hasBodyActivity = (body?: BodySymptomCounts): boolean => {
    if (!body) return false;
    if (typeof body.basalTemperature === 'number' && body.basalTemperature > 0) return true;
    if (typeof body.fever === 'number' && body.fever > 0) return true;
    return Object.entries(body).some(
        ([key, val]) => key !== 'basalTemperature' && key !== 'fever' && Boolean(val),
    );
};

const hasSexualActivityLogged = (sa?: SexualActivitySection): boolean => {
    if (!sa) {
        return false;
    }
    const otherLogged = sa.other ? Object.values(sa.other).some((n) => n > 0) : false;
    const pregLogged = sa.pregnancyProtection
        ? sa.pregnancyProtection.protected > 0 || sa.pregnancyProtection.unprotected > 0
        : false;
    const stiLogged = sa.stiProtection
        ? sa.stiProtection.protected > 0 || sa.stiProtection.unprotected > 0
        : false;
    return otherLogged || pregLogged || stiLogged;
};

const hasContraceptionActivity = (c?: ContraceptionSection): boolean =>
    !!c &&
    (c.shot ||
        c.pill !== undefined ||
        c.iud !== undefined ||
        c.implant !== undefined ||
        c.patch !== undefined ||
        c.ring !== undefined ||
        (c.dailyOther ? Object.values(c.dailyOther).some(Boolean) : false));

const hasTestsLogged = (t?: TestsSection): boolean =>
    !!t && (t.ovulation !== undefined || t.pregnancy !== undefined || t.sti !== undefined);

const hasNote = (note: string | null): boolean => !!note && note.trim().length > 0;

/** Stable visual order when multiple dots apply on one day. */
const DOT_DEFS: readonly {
    dot: CalendarMarkedDot;
    include: (day: CalendarDay, bleedingCycle: boolean) => boolean;
}[] = [
        { dot: bleedingDot, include: (day, bleedingCycle) => bleedingCycle || hasBleedingActivity(day) },
        { dot: emotionsDot, include: (day) => hasEmotionActivity(day.emotions) },
        {
            dot: bodyDot,
            include: (day) => hasBodyActivity(day.body),
        },
        { dot: sexualActivityDot, include: (day) => hasSexualActivityLogged(day.sexualActivity) },
        { dot: contraceptionDot, include: (day) => hasContraceptionActivity(day.contraception) },
        { dot: testsDot, include: (day) => hasTestsLogged(day.tests) },
        { dot: noteDot, include: (day) => hasNote(day.note) },
        {
            dot: appointmentsDot,
            include: (day) => !!day.appointments && day.appointments.length > 0,
        },
    ];

function dotsForDay(day: CalendarDay, bleedingCycle: boolean, today: string): CalendarMarkedDot[] {
    const seen = new Set<string>();
    const dots: CalendarMarkedDot[] = [];
    const isFuture = day.date > today;
    for (const { dot, include } of DOT_DEFS) {
        // Future dates: only show the appointments dot
        if (isFuture && dot.key !== appointmentsDot.key) {
            continue;
        }
        if (!include(day, bleedingCycle) || seen.has(dot.key)) {
            continue;
        }
        seen.add(dot.key);
        dots.push(dot);
    }
    return dots;
}

function mergeMarkedDay(
    markedDates: Record<string, CalendarMarkedDay>,
    date: string,
    patch: Partial<CalendarMarkedDay>,
): void {
    markedDates[date] = { ...markedDates[date], ...patch };
}

/** Middle streak days: period color only — never `startingDay` / `endingDay`. */
function mergeMiddlePeriodStreak(
    markedDates: Record<string, CalendarMarkedDay>,
    date: string,
    periodColor: string,
    textColor: string,
): void {
    const prev = markedDates[date] ?? {};
    const { startingDay: _s, endingDay: _e, ...rest } = prev;
    markedDates[date] = {
        ...rest,
        color: periodColor,
        textColor,
    };
}

/** True when neighbor is the previous/next calendar day (DST-safe via ISO day diff). */
function neighborHasFlagOnConsecutiveDay(
    neighbor: CalendarDay | undefined,
    currentIsoDate: string,
    hasFlag: (day: CalendarDay) => boolean,
): boolean {
    return (
        !!neighbor &&
        hasFlag(neighbor) &&
        Math.abs(diffIsoDaysLocal(neighbor.date, currentIsoDate)) === 1
    );
}

/** Same streak rules as logged bleeding; `periodColor` distinguishes predicted vs actual. */
function applyPeriodStreakMarks(
    markedDates: Record<string, CalendarMarkedDay>,
    sortedCalendarData: CalendarDay[],
    index: number,
    day: CalendarDay,
    periodColor: string,
    textColor: string,
    hasFlag: (d: CalendarDay) => boolean,
): void {
    const previousDay = index > 0 ? sortedCalendarData[index - 1] : undefined;
    const nextDay = index < sortedCalendarData.length - 1 ? sortedCalendarData[index + 1] : undefined;

    const previousIsConsecutive = neighborHasFlagOnConsecutiveDay(
        previousDay,
        day.date,
        hasFlag,
    );
    const nextIsConsecutive = neighborHasFlagOnConsecutiveDay(
        nextDay,
        day.date,
        hasFlag,
    );

    const isFirstDayOfStreak = !previousIsConsecutive;
    const isLastDayOfStreak = !nextIsConsecutive;
    const isIsolatedDay = isFirstDayOfStreak && isLastDayOfStreak;

    if (isIsolatedDay) {
      // Single-day period: filled circle (PeriodDay treats start+end as a round day).
      mergeMarkedDay(markedDates, day.date, {
        startingDay: true,
        endingDay: true,
        color: periodColor,
        textColor,
      });
    } else if (isFirstDayOfStreak) {
        mergeMarkedDay(markedDates, day.date, {
            startingDay: true,
            color: periodColor,
            textColor,
        });
    } else if (isLastDayOfStreak) {
        mergeMarkedDay(markedDates, day.date, {
            endingDay: true,
            color: periodColor,
            textColor,
        });
    } else {
        mergeMiddlePeriodStreak(markedDates, day.date, periodColor, textColor);
    }
}

/**
 * Marks a contiguous inclusive date list as a predicted period streak.
 * Skips days already marked as logged (actual) bleeding so red wins.
 */
function applyPredictedDateStreak(
    markedDates: Record<string, CalendarMarkedDay>,
    dates: string[],
): void {
    const n = dates.length;
    if (n === 0) return;

    for (let i = 0; i < n; i++) {
        const date = dates[i];
        if (markedDates[date]?.color === lightColors.bleedingColor) {
            continue;
        }
        const isFirst = i === 0;
        const isLast = i === n - 1;
        if (isFirst && isLast) {
            mergeMarkedDay(markedDates, date, {
                startingDay: true,
                endingDay: true,
                color: lightColors.bleedingPredictedColor,
                textColor: lightColors.black,
            });
        } else if (isFirst) {
            mergeMarkedDay(markedDates, date, {
                startingDay: true,
                color: lightColors.bleedingPredictedColor,
                textColor: lightColors.black,
            });
        } else if (isLast) {
            mergeMarkedDay(markedDates, date, {
                endingDay: true,
                color: lightColors.bleedingPredictedColor,
                textColor: lightColors.black,
            });
        } else {
            mergeMiddlePeriodStreak(
                markedDates,
                date,
                lightColors.bleedingPredictedColor,
                lightColors.black,
            );
        }
    }
}

export type CalendarPeriodPrediction = {
    nextCycleDay: string;
    avgCycleLength: number;
    avgPeriodLength: number;
};

const mapMarkedDatesFromCalendarData = (
    calendarData: CalendarDay[],
    periodPrediction?: CalendarPeriodPrediction | null,
) => {
    const today = getTodayIsoDate();
    const sortedCalendarData = [...calendarData].sort(
        (a, b) => getDateFromIsoString(a.date).getTime() - getDateFromIsoString(b.date).getTime(),
    );

    const markedDates: Record<string, CalendarMarkedDay> = {};

    // Predicted periods first; logged bleeding below overwrites the same days.
    if (periodPrediction) {
        const ranges = getPredictedPeriodRanges({
            nextCycleDay: periodPrediction.nextCycleDay,
            avgCycleLength: periodPrediction.avgCycleLength,
            avgPeriodLength: periodPrediction.avgPeriodLength,
            horizonEnd: getIsoDateMonthsAhead(CALENDAR_FUTURE_SCROLL_RANGE),
        });
        for (const range of ranges) {
            applyPredictedDateStreak(
                markedDates,
                eachIsoDateInclusive(range.startDate, range.endDate),
            );
        }
    }

    let bleedingCycle = false;
    let predictedBleedingCycle = false;
    let previousIsoDate: string | undefined;

    for (let index = 0; index < sortedCalendarData.length; index++) {
        const day = sortedCalendarData[index];
        const isConsecutiveWithPrevious =
            !!previousIsoDate &&
            Math.abs(diffIsoDaysLocal(previousIsoDate, day.date)) === 1;

        if (previousIsoDate && !isConsecutiveWithPrevious) {
            bleedingCycle = false;
            predictedBleedingCycle = false;
        }

        if (day.isBleeding) {
            bleedingCycle = true;
        } else if (isConsecutiveWithPrevious) {
            bleedingCycle = false;
        }

        if (day.isPredictedBleedingDay) {
            predictedBleedingCycle = true;
        } else if (isConsecutiveWithPrevious) {
            predictedBleedingCycle = false;
        }

        if (predictedBleedingCycle && day.isPredictedBleedingDay) {
            applyPeriodStreakMarks(
                markedDates,
                sortedCalendarData,
                index,
                day,
                lightColors.bleedingPredictedColor,
                lightColors.black,
                (d) => d.isPredictedBleedingDay,
            );
        }

        if (bleedingCycle && day.isBleeding) {
            applyPeriodStreakMarks(
                markedDates,
                sortedCalendarData,
                index,
                day,
                lightColors.bleedingColor,
                lightColors.white,
                (d) => d.isBleeding,
            );
        }

        const dots = dotsForDay(day, bleedingCycle, today);
        if (dots.length > 0) {
            mergeMarkedDay(markedDates, day.date, { dots });
        }

        previousIsoDate = day.date;
    }

    return markedDates;
};

type VisibleMonth = { dateString?: string };

function firstDayOfMonthIso(dateString: string): string {
    return `${dateString.slice(0, 7)}-01`;
}

export interface CalendarListProps {
    calendarDays: CalendarDay[];
    selectedDate?: string;
    onDayPress: (dateString: string) => void;
    /** Called whenever the topmost visible month changes (ISO `YYYY-MM-01`). */
    onVisibleMonthChange?: (monthIso: string) => void;
    /**
     * When set (period prediction ON + valid metrics), paints predicted
     * bleeding ranges in `bleedingPredictedColor`.
     */
    periodPrediction?: CalendarPeriodPrediction | null;
}

const CalendarList = ({
    calendarDays,
    selectedDate,
    onDayPress,
    onVisibleMonthChange,
    periodPrediction = null,
}: CalendarListProps) => {
    const calendarWidth = useMemo(() => Dimensions.get('window').width, []);
    const calendarListRef = useRef<EukiCalendarListRef>(null);
    const visibleMonthRef = useRef(getFirstDayOfCurrentMonthIso());

    /** Stable anchor for list `current` / scroll (month strip for this mount). */
    const currentMonthAnchor = useMemo(() => getFirstDayOfCurrentMonthIso(), []);

    const handleVisibleMonthsChange = useCallback((months: VisibleMonth[]) => {
        const dateString = months[0]?.dateString;
        if (dateString) {
            const monthIso = firstDayOfMonthIso(dateString);
            visibleMonthRef.current = monthIso;
            onVisibleMonthChange?.(monthIso);
        }
    }, [onVisibleMonthChange]);

    const scrollToCurrentMonth = useCallback(() => {
        const todayMonth = getFirstDayOfCurrentMonthIso();
        if (visibleMonthRef.current === todayMonth) {
            return;
        }
        visibleMonthRef.current = todayMonth;
        calendarListRef.current?.scrollToMonth(todayMonth);
    }, []);

    const baseMarkedDates = useMemo(
        () => mapMarkedDatesFromCalendarData(calendarDays, periodPrediction),
        [calendarDays, periodPrediction],
    );

    const markedDates = useMemo(() => {
        if (!selectedDate) {
            return baseMarkedDates;
        }

        return {
            ...baseMarkedDates,
            [selectedDate]: {
                ...(baseMarkedDates[selectedDate] ?? {}),
                selected: true,
            },
        };
    }, [baseMarkedDates, selectedDate]);

    return (
        <View style={containerStyle.centered}>
            <EukiCalendarList
                ref={calendarListRef}
                current={currentMonthAnchor}
                markingType="custom"
                dayComponent={DayComponent}
                markedDates={markedDates}
                onVisibleMonthsChange={handleVisibleMonthsChange}
                onDayPress={day => {
                    onDayPress(day.dateString);
                }}
                pastScrollRange={CALENDAR_PAST_SCROLL_RANGE}
                futureScrollRange={CALENDAR_FUTURE_SCROLL_RANGE}
                scrollEnabled={true}
                showScrollIndicator={true}
                animateScroll={false}
                calendarWidth={calendarWidth}
                calendarHeight={CALENDAR_MONTH_HEIGHT}
                monthFormat={'MMM yyyy'}
                hideArrows={true}
                hideExtraDays={true}
                calendarStyle={calendarStyle}
                theme={calendarTheme}
            />
            <View style={containerStyle.trackButtonContainer} pointerEvents="box-none">
                <Button
                    variant="secondary"
                    label={getTranslation('Calendar_TodayButton')}
                    onPress={scrollToCurrentMonth}
                    style={containerStyle.trackButton}
                />
            </View>
        </View>
    );
};

export default CalendarList;
