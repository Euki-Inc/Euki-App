import {
    CUSTOM_DEFAULT,
    CUSTOM_SELECTED,
    CUSTOM_TODAY,
    customBleedingDay,
    DOT_GRID_COLUMNS,
    DOT_GRID_MAX_DOTS,
    DOT_GRID_MAX_ROWS,
    DOT_GRID_ROW_GAP,
    dayComponentStyles,
} from '@/src/components/calendar/DayComponent.styles';
import { lightColors } from '@/src/theme/colors';
import React, { memo } from 'react';
import { View } from 'react-native';
import BasicDay, { type BasicDayProps } from 'react-native-calendars/src/calendar/day/basic';
import PeriodDay from 'react-native-calendars/src/calendar/day/period';

type DateLike = string | { dateString?: string };

export type DayComponentProps = Omit<BasicDayProps, 'date'> & {
    date?: DateLike;
    dayComponent?: unknown;
};

/** PeriodDay always mounts a Dot; collapse it so day digits stay centered (we draw dots below). */
const PERIOD_HIDDEN_DOT_THEME = {
    'stylesheet.dot': {
        dot: {
            width: 0,
            height: 0,
            marginTop: 0,
            marginHorizontal: 0,
            opacity: 0,
        },
    },
};

function dateToString(date: DateLike | undefined): string | undefined {
    if (!date) {
        return undefined;
    }
    if (typeof date === 'string') {
        return date;
    }
    return date.dateString;
}

/** Period strip from `mapMarkedDatesFromCalendarData` (bleeding span); BasicDay ignores these. */
function usesBleedingPeriodMarking(marking: object | undefined): boolean {
    if (!marking || typeof marking !== 'object') {
        return false;
    }
    const m = marking as {
        startingDay?: boolean;
        endingDay?: boolean;
        color?: string;
    };
    return Boolean(
        m.startingDay ||
            m.endingDay ||
            m.color === lightColors.bleedingColor ||
            m.color === lightColors.bleedingPredictedColor,
    );
}

function dotsMarkingEqual(
    a?: { key?: string; color?: string }[],
    b?: { key?: string; color?: string }[],
): boolean {
    const lenA = a?.length ?? 0;
    const lenB = b?.length ?? 0;
    if (lenA === 0 && lenB === 0) {
        return true;
    }
    if (!a || !b || lenA !== lenB) {
        return false;
    }
    return a.every((d, i) => d.key === b[i].key && d.color === b[i].color);
}

function areDayPropsEqual(prev: DayComponentProps, next: DayComponentProps): boolean {
    if (dateToString(prev.date) !== dateToString(next.date)) {
        return false;
    }
    if (prev.state !== next.state || prev.theme !== next.theme) {
        return false;
    }
    const pm = prev.marking;
    const nm = next.marking;
    if (pm === nm) {
        return true;
    }
    return (
        !!pm?.selected === !!nm?.selected &&
        !!pm?.today === !!nm?.today &&
        !!pm?.disabled === !!nm?.disabled &&
        !!pm?.inactive === !!nm?.inactive &&
        !!pm?.marked === !!nm?.marked &&
        pm?.dotColor === nm?.dotColor &&
        dotsMarkingEqual(pm?.dots, nm?.dots) &&
        !!pm?.startingDay === !!nm?.startingDay &&
        !!pm?.endingDay === !!nm?.endingDay &&
        pm?.color === nm?.color &&
        pm?.textColor === nm?.textColor
    );
}

function DayComponentInner(props: DayComponentProps) {
    const { marking, state, date, dayComponent: _omit, ...rest } = props;
    const m = marking ?? {};
    const isSelected = Boolean(m.selected || state === 'selected');
    const isToday = typeof m.today !== 'undefined' ? m.today : state === 'today';
    const isDisabled = typeof m.disabled !== 'undefined' ? m.disabled : state === 'disabled';
    const isInactive = typeof m.inactive !== 'undefined' ? m.inactive : state === 'inactive';
    const usesBleedingPeriod = usesBleedingPeriodMarking(marking);
    /** Single-day period: start+end — render like selected day (BasicDay), not PeriodDay. */
    const isIsolatedPeriodDay =
        usesBleedingPeriod && Boolean(m.startingDay && m.endingDay);
    const usesPeriodStreak = usesBleedingPeriod && !isIsolatedPeriodDay;
    const suppressSelectedOnPeriod = usesBleedingPeriod && isSelected;
    const showDefaultRing =
        !usesBleedingPeriod &&
        !isSelected &&
        !isToday &&
        !isDisabled &&
        !isInactive;

    const bleedingFill =
        typeof m.color === 'string' ? m.color : lightColors.bleedingColor;
    const designCustom = isIsolatedPeriodDay
        ? customBleedingDay(bleedingFill)
        : !usesBleedingPeriod && isSelected
          ? CUSTOM_SELECTED
          : !usesBleedingPeriod && isToday
            ? CUSTOM_TODAY
            : showDefaultRing
              ? CUSTOM_DEFAULT
              : undefined;

    const mergedMarking = designCustom
        ? {
              ...marking,
              // Drop period flags so BasicDay stays on the custom circle path.
              startingDay: undefined,
              endingDay: undefined,
              color: undefined,
              customStyles: {
                  container: { ...marking?.customStyles?.container, ...designCustom.container },
                  text: { ...marking?.customStyles?.text, ...designCustom.text },
              },
          }
        : usesPeriodStreak
          ? {
                ...marking,
                customContainerStyle: {
                    ...(typeof m.customContainerStyle === 'object'
                        ? m.customContainerStyle
                        : null),
                    paddingTop: 0,
                    alignItems: 'center' as const,
                    justifyContent: 'center' as const,
                },
            }
          : { ...marking };

    const dotsFromMarking = Array.isArray(m.dots)
        ? m.dots.filter((d): d is { key: string; color: string } => !!d?.color)
        : [];
    const legacyDots =
        m.marked && m.dotColor ? [{ key: 'marked', color: m.dotColor as string }] : [];
    const dotsToShow = dotsFromMarking.length > 0 ? dotsFromMarking : legacyDots;

    const cappedDots = dotsToShow.slice(0, DOT_GRID_MAX_DOTS);
    const dotRows: { key: string; color: string }[][] = [];
    for (let r = 0; r < DOT_GRID_MAX_ROWS; r++) {
        const start = r * DOT_GRID_COLUMNS;
        if (start >= cappedDots.length) {
            break;
        }
        dotRows.push(cappedDots.slice(start, start + DOT_GRID_COLUMNS));
    }

    const innerMarking =
        dotsToShow.length > 0
            ? { ...mergedMarking, marked: false, dotColor: undefined, dots: undefined }
            : mergedMarking;
    const markingForInnerDay = suppressSelectedOnPeriod
        ? { ...innerMarking, selected: false }
        : innerMarking;

    const DayInner = usesPeriodStreak ? PeriodDay : BasicDay;
    const dayString = dateToString(date);
    const periodTheme = usesPeriodStreak
        ? { ...rest.theme, ...PERIOD_HIDDEN_DOT_THEME }
        : rest.theme;

    return (
        <View
            style={[dayComponentStyles.cell, usesPeriodStreak ? dayComponentStyles.periodCell : null]}
        >
            {showDefaultRing ? <View style={dayComponentStyles.ring} pointerEvents="none" /> : null}
            <DayInner
                {...rest}
                theme={periodTheme}
                marking={markingForInnerDay}
                state={suppressSelectedOnPeriod ? undefined : state}
                date={dayString}
            />
            {dotRows.length > 0 ? (
                <View style={dayComponentStyles.dotsGrid} pointerEvents="none">
                    {dotRows.map((row, rowIndex) => (
                        <View
                            key={`dot-row-${rowIndex}`}
                            style={[
                                dayComponentStyles.dotsGridRow,
                                rowIndex > 0 ? { marginTop: DOT_GRID_ROW_GAP } : null,
                            ]}
                        >
                            {row.map((dot, colIndex) => (
                                <View
                                    key={`dot-${rowIndex}-${colIndex}`}
                                    style={[dayComponentStyles.dotBelow, { backgroundColor: dot.color }]}
                                />
                            ))}
                        </View>
                    ))}
                </View>
            ) : null}
        </View>
    );
}

export const DayComponent = memo(DayComponentInner, areDayPropsEqual);
