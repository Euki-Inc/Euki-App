import {
    appointmentsDot,
    bleedingDot,
    bodyDot,
    CALENDAR_FUTURE_SCROLL_RANGE,
    CALENDAR_MONTH_HEIGHT,
    CALENDAR_PAST_SCROLL_RANGE,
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
import { CalendarData } from '@/src/data/calendarData';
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
import { getDateFromIsoString, getFirstDayOfCurrentMonthIso } from '@/src/utils/datesHelper';
import { useCallback, useMemo, useRef, useState } from 'react';
import { Dimensions, View } from 'react-native';

const hasEmotionActivity = (emotions?: EmotionCounts): boolean =>
    !!emotions && Object.values(emotions).some(Boolean);

const hasBodyActivity = (body?: BodySymptomCounts): boolean =>
    !!body && Object.values(body).some(Boolean);

const hasSexualActivityLogged = (sa?: SexualActivitySection): boolean => {
    if (!sa) {
        return false;
    }
    const otherLogged = Object.values(sa.other).some((n) => n > 0);
    const pregLogged =
        sa.pregnancyProtection.protected > 0 || sa.pregnancyProtection.unprotected > 0;
    const stiLogged = sa.stiProtection.protected > 0 || sa.stiProtection.unprotected > 0;
    return otherLogged || pregLogged || stiLogged;
};

const hasContraceptionActivity = (c?: ContraceptionSection): boolean =>
    !!c && (c.shot || Object.values(c.dailyOther).some(Boolean));

const hasTestsLogged = (t?: TestsSection): boolean =>
    !!t && (t.ovulation !== undefined || t.pregnancy !== undefined || t.sti !== undefined);

const hasNote = (note: string | null): boolean => !!note && note.trim().length > 0;

/** Stable visual order when multiple dots apply on one day. */
const DOT_DEFS: readonly {
    dot: CalendarMarkedDot;
    include: (day: CalendarDay, bleedingCycle: boolean) => boolean;
}[] = [
        { dot: emotionsDot, include: (day) => hasEmotionActivity(day.emotions) },
        { dot: bleedingDot, include: (_day, bleedingCycle) => bleedingCycle },
        {
            dot: bodyDot,
            include: (day) => hasBodyActivity(day.body),
        },
        { dot: sexualActivityDot, include: (day) => hasSexualActivityLogged(day.sexualActivity) },
        { dot: contraceptionDot, include: (day) => hasContraceptionActivity(day.contraception) },
        { dot: testsDot, include: (day) => hasTestsLogged(day.tests) },
        {
            dot: appointmentsDot,
            include: (day) => !!day.appointments && day.appointments.length > 0,
        },
        { dot: noteDot, include: (day) => hasNote(day.note) },
    ];

function dotsForDay(day: CalendarDay, bleedingCycle: boolean): CalendarMarkedDot[] {
    const seen = new Set<string>();
    const dots: CalendarMarkedDot[] = [];
    for (const { dot, include } of DOT_DEFS) {
        if (!include(day, bleedingCycle) || seen.has(dot.key)) {
            continue;
        }
        seen.add(dot.key);
        dots.push(dot);
    }
    return dots;
}

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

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

/** Isolated period day: keep non-period marks (e.g. dots), remove period strip styling. */
function clearPeriodStreakStyles(
    markedDates: Record<string, CalendarMarkedDay>,
    date: string,
): void {
    const prev = markedDates[date] ?? {};
    const { startingDay: _s, endingDay: _e, color: _c, textColor: _t, ...rest } = prev;
    markedDates[date] = rest;
}

function neighborHasFlagOnConsecutiveDay(
    neighbor: CalendarDay | undefined,
    neighborDate: Date | undefined,
    currentDate: Date,
    hasFlag: (day: CalendarDay) => boolean,
): boolean {
    return (
        !!neighbor &&
        !!neighborDate &&
        hasFlag(neighbor) &&
        Math.abs(neighborDate.getTime() - currentDate.getTime()) === ONE_DAY_MS
    );
}

/** Same streak rules as logged bleeding; `periodColor` distinguishes predicted vs actual. */
function applyPeriodStreakMarks(
    markedDates: Record<string, CalendarMarkedDay>,
    sortedCalendarData: CalendarDay[],
    index: number,
    day: CalendarDay,
    currentDate: Date,
    periodColor: string,
    textColor: string,
    hasFlag: (d: CalendarDay) => boolean,
): void {
    const previousDay = index > 0 ? sortedCalendarData[index - 1] : undefined;
    const previousDayDate = previousDay ? getDateFromIsoString(previousDay.date) : undefined;
    const nextDay = index < sortedCalendarData.length - 1 ? sortedCalendarData[index + 1] : undefined;
    const nextDayDate = nextDay ? getDateFromIsoString(nextDay.date) : undefined;

    const previousIsConsecutive = neighborHasFlagOnConsecutiveDay(
        previousDay,
        previousDayDate,
        currentDate,
        hasFlag,
    );
    const nextIsConsecutive = neighborHasFlagOnConsecutiveDay(
        nextDay,
        nextDayDate,
        currentDate,
        hasFlag,
    );

    const isFirstDayOfStreak = !previousIsConsecutive;
    const isLastDayOfStreak = !nextIsConsecutive;
    const isIsolatedDay = isFirstDayOfStreak && isLastDayOfStreak;

    if (isIsolatedDay) {
        clearPeriodStreakStyles(markedDates, day.date);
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

const mapMarkedDatesFromCalendarData = (calendarData: CalendarDay[]) => {
    const sortedCalendarData = [...calendarData].sort(
        (a, b) => getDateFromIsoString(a.date).getTime() - getDateFromIsoString(b.date).getTime(),
    );

    let bleedingCycle = false;
    let predictedBleedingCycle = false;
    let previousDate: Date | undefined;

    const markedDates = sortedCalendarData.reduce<Record<string, CalendarMarkedDay>>(
        (markedDates, day, index) => {
        const currentDate = getDateFromIsoString(day.date);
        const isConsecutiveWithPrevious =
            !!previousDate &&
            Math.abs(currentDate.getTime() - previousDate.getTime()) === ONE_DAY_MS;

        if (previousDate && !isConsecutiveWithPrevious) {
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
                currentDate,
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
                currentDate,
                lightColors.blededingColor,
                lightColors.white,
                (d) => d.isBleeding,
            );
        }

        const dots = dotsForDay(day, bleedingCycle);
        if (dots.length > 0) {
            mergeMarkedDay(markedDates, day.date, { dots });
        }

        previousDate = currentDate;
        return markedDates;
    },
        {},
    );
    return markedDates;
};

/** Computed once — CalendarData is static for this screen. */
const BLEEDING_MARKED_DATES = mapMarkedDatesFromCalendarData(CalendarData);

type VisibleMonth = { dateString?: string };

function firstDayOfMonthIso(dateString: string): string {
    return `${dateString.slice(0, 7)}-01`;
}

const CalendarList = () => {
    const calendarWidth = useMemo(() => Dimensions.get('window').width, []);
    const calendarListRef = useRef<EukiCalendarListRef>(null);
    const visibleMonthRef = useRef(getFirstDayOfCurrentMonthIso());
    const [selectedDate, setSelectedDate] = useState<string | undefined>();

    /** Stable anchor for list `current` / scroll (month strip for this mount). */
    const currentMonthAnchor = useMemo(() => getFirstDayOfCurrentMonthIso(), []);

    const handleVisibleMonthsChange = useCallback((months: VisibleMonth[]) => {
        const dateString = months[0]?.dateString;
        if (dateString) {
            visibleMonthRef.current = firstDayOfMonthIso(dateString);
        }
    }, []);

    const scrollToCurrentMonth = useCallback(() => {
        const todayMonth = getFirstDayOfCurrentMonthIso();
        if (visibleMonthRef.current === todayMonth) {
            return;
        }
        visibleMonthRef.current = todayMonth;
        calendarListRef.current?.scrollToMonth(todayMonth);
    }, []);

    const markedDates = useMemo(() => {
        if (!selectedDate) {
            return BLEEDING_MARKED_DATES;
        }

        return {
            ...BLEEDING_MARKED_DATES,
            [selectedDate]: {
                ...(BLEEDING_MARKED_DATES[selectedDate] ?? {}),
                selected: true,
            },
        };
    }, [selectedDate]);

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
                    setSelectedDate(day.dateString);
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
