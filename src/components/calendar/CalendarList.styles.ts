import { DAY_SIZE, DOT_ROW_HEIGHT } from '@/src/components/calendar/DayComponent.styles';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import { spacing } from '@/src/theme/spacing';
import type { CalendarMarkedDot } from '@/src/types/calendarItemTypes';
import { StyleSheet, TextStyle } from 'react-native';

/** Must match `calendarTheme['stylesheet.calendar.main'].week.marginVertical`. */
const WEEK_VERTICAL_MARGIN = 7;
const MAX_WEEKS_IN_MONTH = 6;
/** Month title + weekday header row. */
const MONTH_HEADER_AREA_HEIGHT = 72;
const MONTH_SECTION_PADDING_TOP = 28;
const MONTH_SECTION_PADDING_BOTTOM = 16;

/** One rendered week row: day cell + dot grid + vertical margins. */
export const CALENDAR_WEEK_ROW_HEIGHT = DAY_SIZE + DOT_ROW_HEIGHT + WEEK_VERTICAL_MARGIN * 2;

/** Total list-item height for a month with `weekCount` grid rows. */
export function getCalendarMonthHeight(weekCount: number): number {
    return (
        MONTH_SECTION_PADDING_TOP +
        MONTH_HEADER_AREA_HEIGHT +
        weekCount * CALENDAR_WEEK_ROW_HEIGHT +
        MONTH_SECTION_PADDING_BOTTOM +
        1
    );
}

/**
 * Fixed height for CalendarList scroll math (`getItemLayout`) on the tallest month.
 * Per-month heights use `getCalendarMonthHeight` with the actual week count.
 */
export const CALENDAR_MONTH_HEIGHT = getCalendarMonthHeight(MAX_WEEKS_IN_MONTH);

export const CALENDAR_FUTURE_SCROLL_RANGE = 12;

export const calendarTheme = {
    monthTextColor: lightColors.black,
    textDayFontWeight: fontWeight.regular as TextStyle['fontWeight'],
    textMonthFontWeight: fontWeight.mediumPlus as TextStyle['fontWeight'],
    textMonthFontFamily: fontFamily.regular,
    textMonthFontLineHeight: lineHeight.sm,
    textMonthFontSize: fontSize.lg,
    textDayHeaderFontWeight: fontWeight.regular as TextStyle['fontWeight'],
    textSectionTitleColor: lightColors.black,
    selectedDayTextColor: lightColors.white,
    'stylesheet.calendar.main': {
        week: {
            marginVertical: 7,
            flexDirection: 'row' as const,
            justifyContent: 'space-around' as const,
            columnGap: 4,
        },
    },
};

export const emotionsDot: CalendarMarkedDot = {
    key: 'emotions',
    color: lightColors.emotionsColor,
};
export const bleedingDot: CalendarMarkedDot = {
    key: 'bleeding',
    color: lightColors.bleedingColor,
};
export const bodyDot: CalendarMarkedDot = { key: 'body', color: lightColors.bodyColor };
export const sexualActivityDot: CalendarMarkedDot = {
    key: 'sexualActivity',
    color: lightColors.sexualActivity,
};
export const contraceptionDot: CalendarMarkedDot = {
    key: 'contraception',
    color: lightColors.contraception,
};
export const testsDot: CalendarMarkedDot = { key: 'tests', color: lightColors.testColor };
export const appointmentsDot: CalendarMarkedDot = {
    key: 'appointments',
    color: lightColors.appointmentColor,
};
export const noteDot: CalendarMarkedDot = { key: 'note', color: lightColors.notesColor };

export const calendarStyle = {
    paddingTop: MONTH_SECTION_PADDING_TOP,
    paddingBottom: MONTH_SECTION_PADDING_BOTTOM,
    borderBottomWidth: 1,
    borderBottomColor: '#DCDCDC',
};

export const containerStyle = StyleSheet.create({
    centered: {
        flex: 1,
        alignItems: 'center',
        marginTop: -10,
    },
    trackButtonContainer: {
        position: 'absolute',
        left: 30,
        bottom: 30,
    },
    trackButton: {
        margin: 0,
        alignSelf: 'flex-start',
        paddingHorizontal:  spacing['2xl'],
    },
});
