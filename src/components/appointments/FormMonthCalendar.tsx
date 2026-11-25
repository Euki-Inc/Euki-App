/**
 * Month calendar for appointment/reminder date pickers.
 * Custom left/right arrows. Past months/days are blocked unless `allowPastDates`.
 */
import { LeftArrowIcon } from '@/src/assets/images/svg/LeftArrowIcon';
import { RightArrowIcon } from '@/src/assets/images/svg/RightArrowIcon';
import { calendarTheme } from '@/src/components/calendar/CalendarList.styles';
import { lightColors } from '@/src/theme/colors';
import { getTodayIsoDate } from '@/src/utils/datesHelper';
import { useCallback, useState } from 'react';
import { Calendar, type DateData } from 'react-native-calendars';

const toYearMonth = (isoOrYm: string): string => isoOrYm.slice(0, 7);

export type FormMonthCalendarProps = {
    selectedDate: string;
    onSelectDate: (dateString: string) => void;
    /** When true, past months and days can be selected (appointments). */
    allowPastDates?: boolean;
    /** When true, days after today cannot be selected. */
    disableFutureDates?: boolean;
};

export const FormMonthCalendar = ({
    selectedDate,
    onSelectDate,
    allowPastDates = false,
    disableFutureDates = false,
}: FormMonthCalendarProps) => {
    const today = getTodayIsoDate();
    const todayMonth = toYearMonth(today);

    const [visibleYm, setVisibleYm] = useState(() => toYearMonth(selectedDate));
    /** `current` + key only update when clamping a swipe into a blocked month. */
    const [calendarCurrent, setCalendarCurrent] = useState(
        () => `${toYearMonth(selectedDate)}-01`,
    );
    const [clampKey, setClampKey] = useState(0);

    const canGoBack = allowPastDates || visibleYm > todayMonth;
    const canGoForward = !disableFutureDates || visibleYm < todayMonth;

    const handleMonthChange = useCallback(
        (month: DateData) => {
            const ym = `${month.year}-${String(month.month).padStart(2, '0')}`;
            if (!allowPastDates && ym < todayMonth) {
                setVisibleYm(todayMonth);
                setCalendarCurrent(`${todayMonth}-01`);
                setClampKey((k) => k + 1);
                return;
            }
            if (disableFutureDates && ym > todayMonth) {
                setVisibleYm(todayMonth);
                setCalendarCurrent(`${todayMonth}-01`);
                setClampKey((k) => k + 1);
                return;
            }
            setVisibleYm(ym);
        },
        [allowPastDates, disableFutureDates, todayMonth],
    );

    const renderArrow = useCallback(
        (direction: 'left' | 'right') => {
            if (direction === 'left') {
                return (
                    <LeftArrowIcon
                        size={24}
                        color={canGoBack ? lightColors.primaryDarker : lightColors.disabledColor}
                    />
                );
            }
            return (
                <RightArrowIcon
                    size={24}
                    color={canGoForward ? lightColors.primaryDarker : lightColors.disabledColor}
                />
            );
        },
        [canGoBack, canGoForward],
    );

    return (
        <Calendar
            key={clampKey}
            current={calendarCurrent}
            minDate={allowPastDates ? undefined : today}
            maxDate={disableFutureDates ? today : undefined}
            disableArrowLeft={!canGoBack}
            disableArrowRight={!canGoForward}
            enableSwipeMonths
            onMonthChange={handleMonthChange}
            renderArrow={renderArrow}
            onDayPress={(day) => onSelectDate(day.dateString)}
            markedDates={{
                [selectedDate]: { selected: true, selectedColor: lightColors.primary },
            }}
            theme={calendarTheme}
            hideExtraDays
        />
    );
};
