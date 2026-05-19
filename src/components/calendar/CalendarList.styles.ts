import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import type { CalendarMarkedDot } from '@/src/types/calendarItemTypes';
import { StyleSheet, TextStyle } from 'react-native';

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
    color: lightColors.blededingColor,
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
    },
});
