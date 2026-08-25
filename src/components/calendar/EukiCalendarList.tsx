/**
 * Fork of react-native-calendars CalendarList (v1.1314) with faster programmatic scroll:
 * - scrollToOffset for Today / scrollToMonth (avoids scrollToIndex retry lag)
 * - renders only the target month during programmatic jumps (neighbors stay as placeholders)
 * - per-month markedDates slices (avoids passing the full map to every visible month)
 * - skips accessibility announcement on programmatic month changes
 * - avoids duplicate scroll on mount (initialScrollIndex already positions the list)
 */
import type { CalendarMarkedDay } from '@/src/types/calendarItemTypes';
import {
    CALENDAR_WEEK_ROW_HEIGHT,
    getCalendarMonthHeight,
} from '@/src/components/calendar/CalendarList.styles';
import React, {
    forwardRef,
    useCallback,
    useEffect,
    useImperativeHandle,
    useMemo,
    useRef,
    useState,
} from 'react';
import { AccessibilityInfo, FlatList, View } from 'react-native';
import type { CalendarListProps } from 'react-native-calendars/src/calendar-list';
import CalendarListItem from 'react-native-calendars/src/calendar-list/item';
import styleConstructor from 'react-native-calendars/src/calendar-list/style';
import CalendarHeader from 'react-native-calendars/src/calendar/header/index';
import constants from 'react-native-calendars/src/commons/constants';
import { extractCalendarProps, extractHeaderProps } from 'react-native-calendars/src/componentUpdater';
import { page, sameDate, sameMonth } from 'react-native-calendars/src/dateutils';
import { useDidUpdate } from 'react-native-calendars/src/hooks';
import { parseDate, toMarkingFormat, xdateToData } from 'react-native-calendars/src/interface';

const CALENDAR_WIDTH = constants.screenWidth;
const CALENDAR_HEIGHT = 360;
type ParsedDate = NonNullable<ReturnType<typeof parseDate>>;
type CalendarDateInput = Parameters<typeof parseDate>[0];

function hasSameDateIdentity(a?: ParsedDate, b?: ParsedDate): boolean {
    if (!a || !b) {
        return false;
    }
    return a.toString() === b.toString();
}

export type EukiCalendarListRef = {
    scrollToDay: (date: CalendarDateInput, offset: number, animated: boolean) => void;
    scrollToMonth: (date: CalendarDateInput) => void;
};

const EukiCalendarList = forwardRef<EukiCalendarListRef, CalendarListProps>((props, ref) => {
    const {
        theme,
        current,
        firstDay,
        markedDates,
        headerStyle,
        onMonthChange,
        onVisibleMonthsChange,
        pastScrollRange = 24,
        futureScrollRange = 12,
        calendarHeight = CALENDAR_HEIGHT,
        calendarWidth = CALENDAR_WIDTH,
        calendarStyle,
        animateScroll = false,
        showScrollIndicator = false,
        staticHeader,
        testID,
        style: propsStyle,
        onLayout,
        removeClippedSubviews,
        horizontal = false,
        pagingEnabled,
        scrollEnabled = true,
        nestedScrollEnabled = true,
        scrollsToTop = false,
        keyExtractor = (_, index) => String(index),
        keyboardShouldPersistTaps,
        onScrollBeginDrag,
        onScrollEndDrag,
        onMomentumScrollBegin,
        onMomentumScrollEnd,
        contentContainerStyle,
        onEndReachedThreshold,
        onEndReached,
        onHeaderLayout,
        accessibilityElementsHidden,
        importantForAccessibility,
    } = props;

    const calendarProps = extractCalendarProps(props);
    const headerProps = extractHeaderProps(props);
    const useVariableMonthHeights = !horizontal;
    const calendarSize = horizontal ? calendarWidth : calendarHeight;
    const shouldUseStaticHeader = staticHeader && horizontal;
    const [currentMonth, setCurrentMonth] = useState(() => parseDate(current));
    const [visibleRenderRange, setVisibleRenderRange] = useState(horizontal ? 1 : 3);
    const shouldFixRTL = useMemo(
        () => !constants.isRN73() && constants.isAndroidRTL && horizontal,
        [horizontal],
    );
    const shouldMeasureHeader = useRef(true);
    const style = useRef(styleConstructor(theme));
    const list = useRef<FlatList<ParsedDate>>(null);
    const initialDate = useRef<ParsedDate>(parseDate(current) || parseDate(new Date())!);
    const visibleMonth = useRef(currentMonth);
    const programmaticScrollRef = useRef(false);
    const suppressViewabilityRef = useRef(false);
    const mountedCurrentRef = useRef(current);

    const markedDatesByMonth = useMemo(() => {
        if (!markedDates) {
            return {} as Record<string, Record<string, CalendarMarkedDay>>;
        }
        const byMonth: Record<string, Record<string, CalendarMarkedDay>> = {};
        for (const [date, marking] of Object.entries(markedDates)) {
            const monthKey = date.slice(0, 7);
            if (!byMonth[monthKey]) {
                byMonth[monthKey] = {};
            }
            byMonth[monthKey][date] = marking as CalendarMarkedDay;
        }
        return byMonth;
    }, [markedDates]);

    const items = useMemo(() => {
        const months: ParsedDate[] = [];
        for (let i = 0; i <= pastScrollRange + futureScrollRange; i++) {
            const rangeDate = initialDate.current?.clone().addMonths(i - pastScrollRange, true);
            if (rangeDate) {
                months.push(rangeDate);
            }
        }
        return months;
    }, [pastScrollRange, futureScrollRange]);

    const itemHeights = useMemo(() => {
        if (!useVariableMonthHeights) {
            return items.map(() => calendarSize);
        }
        const weekStart = firstDay ?? 0;
        return items.map((item) => {
            const weekCount = page(item, weekStart, false).length / 7;
            return getCalendarMonthHeight(weekCount);
        });
    }, [calendarSize, firstDay, items, useVariableMonthHeights]);

    const itemOffsets = useMemo(() => {
        const offsets: number[] = [];
        let runningOffset = 0;
        for (const height of itemHeights) {
            offsets.push(runningOffset);
            runningOffset += height;
        }
        return offsets;
    }, [itemHeights]);

    const getOffsetForIndex = useCallback(
        (index: number) => itemOffsets[index] ?? 0,
        [itemOffsets],
    );

    const staticHeaderStyle = useMemo(() => [style.current.staticHeader, headerStyle], [headerStyle]);
    const listStyle = useMemo(() => [style.current.container, propsStyle], [propsStyle]);

    const initialDateIndex = useMemo(
        () => items.findIndex((item) => item.toString() === initialDate.current?.toString()),
        [items],
    );

    const getDateIndex = useCallback(
        (date: ParsedDate) => items.findIndex((item) => item.toString() === date.toString()),
        [items],
    );

    const getItemLayout = useCallback(
        (_: unknown, index: number) => ({
            length: itemHeights[index] ?? calendarSize,
            offset: getOffsetForIndex(index),
            index,
        }),
        [calendarSize, getOffsetForIndex, itemHeights],
    );

    const restoreRenderRange = useCallback(() => {
        suppressViewabilityRef.current = false;
        setVisibleRenderRange(horizontal ? 1 : 3);
    }, [horizontal]);

    const scrollToMonth = useCallback(
        (date: CalendarDateInput) => {
            const scrollTo = parseDate(date);
            if (!scrollTo) {
                return;
            }

            const diffMonths = Math.round(
                initialDate.current
                    ?.clone()
                    .setDate(1)
                    .diffMonths(scrollTo.clone().setDate(1)) ?? 0,
            );
            const index = shouldFixRTL ? pastScrollRange - diffMonths : pastScrollRange + diffMonths;

            if (index < 0 || index >= items.length) {
                return;
            }

            programmaticScrollRef.current = true;
            suppressViewabilityRef.current = true;
            visibleMonth.current = scrollTo;
            setCurrentMonth(scrollTo);
            setVisibleRenderRange(0);

            list.current?.scrollToOffset({
                offset: getOffsetForIndex(index),
                animated: animateScroll,
            });

            if (!animateScroll) {
                requestAnimationFrame(() => {
                    restoreRenderRange();
                });
            }
        },
        [animateScroll, getOffsetForIndex, items.length, pastScrollRange, restoreRenderRange, shouldFixRTL],
    );

    const scrollToDay = useCallback(
        (date: CalendarDateInput, offset: number, animated: boolean) => {
            const scrollTo = parseDate(date);
            if (!scrollTo) {
                return;
            }

            const diffMonths = Math.round(
                initialDate.current
                    ?.clone()
                    .setDate(1)
                    .diffMonths(scrollTo.clone().setDate(1)) ?? 0,
            );
            const monthIndex = pastScrollRange + diffMonths;
            let scrollAmount = getOffsetForIndex(monthIndex) + (offset || 0);

            if (!horizontal) {
                let week = 0;
                const days = page(scrollTo, firstDay);
                for (let i = 0; i < days.length; i++) {
                    week = Math.floor(i / 7);
                    if (sameDate(days[i], scrollTo)) {
                        scrollAmount += CALENDAR_WEEK_ROW_HEIGHT * week;
                        break;
                    }
                }
            }

            if (scrollAmount !== 0) {
                programmaticScrollRef.current = true;
                list.current?.scrollToOffset({ offset: scrollAmount, animated });
            }
        },
        [firstDay, getOffsetForIndex, horizontal, pastScrollRange],
    );

    useImperativeHandle(ref, () => ({
        scrollToDay,
        scrollToMonth,
    }));

    useEffect(() => {
        if (!current || current === mountedCurrentRef.current) {
            return;
        }
        mountedCurrentRef.current = current;
        scrollToMonth(current);
    }, [current, scrollToMonth]);

    useDidUpdate(() => {
        const currMont = currentMonth?.clone();
        if (!currMont) {
            return;
        }
        const data = xdateToData(currMont);
        onMonthChange?.(data);
        onVisibleMonthsChange?.([data]);
        if (!programmaticScrollRef.current) {
            AccessibilityInfo.announceForAccessibility(currMont.toString('MMMM yyyy'));
        }
        programmaticScrollRef.current = false;
    }, [currentMonth, onMonthChange, onVisibleMonthsChange]);

    const addMonth = useCallback(
        (count: number) => {
            const day = currentMonth?.clone().addMonths(count, true);
            if (!day || sameMonth(day, currentMonth) || getDateIndex(day) === -1) {
                return;
            }
            scrollToMonth(day);
            setCurrentMonth(day);
        },
        [currentMonth, getDateIndex, scrollToMonth],
    );

    const getMarkedDatesForItem = useCallback(
        (item: ParsedDate) => markedDatesByMonth[toMarkingFormat(item).slice(0, 7)],
        [markedDatesByMonth],
    );

    const isDateInRange = useCallback(
        (date: ParsedDate) => {
            for (let i = -visibleRenderRange; i <= visibleRenderRange; i++) {
                const newMonth = currentMonth?.clone().addMonths(i, true);
                if (sameMonth(date, newMonth)) {
                    return true;
                }
            }
            return false;
        },
        [currentMonth, visibleRenderRange],
    );

    const renderItem = useCallback(
        ({ item, index }: { item: ParsedDate; index: number }) => {
            const dateString = toMarkingFormat(item);
            const [year, month] = dateString.split('-');
            const testId = `${testID}.item_${year}-${month}`;
            const onHeaderLayoutToPass = shouldMeasureHeader.current ? onHeaderLayout : undefined;
            shouldMeasureHeader.current = false;
            const monthHeight = itemHeights[index] ?? calendarHeight;
            return (
                <CalendarListItem
                    {...calendarProps}
                    testID={testId}
                    markedDates={getMarkedDatesForItem(item)}
                    item={item}
                    style={[
                        calendarStyle,
                        useVariableMonthHeights
                            ? { height: monthHeight, minHeight: monthHeight }
                            : null,
                    ]}
                    horizontal={horizontal ?? false}
                    calendarWidth={calendarWidth}
                    calendarHeight={monthHeight}
                    scrollToMonth={scrollToMonth}
                    visible={isDateInRange(item)}
                    onHeaderLayout={onHeaderLayoutToPass}
                />
            );
        },
        [
            calendarHeight,
            calendarProps,
            calendarStyle,
            calendarWidth,
            getMarkedDatesForItem,
            horizontal,
            isDateInRange,
            itemHeights,
            onHeaderLayout,
            scrollToMonth,
            testID,
            useVariableMonthHeights,
        ],
    );

    const renderStaticHeader = () => {
        if (!shouldUseStaticHeader) {
            return null;
        }
        const onHeaderLayoutToPass = shouldMeasureHeader.current ? onHeaderLayout : undefined;
        shouldMeasureHeader.current = false;
        return (
            <CalendarHeader
                {...headerProps}
                testID={`${testID}.staticHeader`}
                style={staticHeaderStyle}
                month={currentMonth}
                addMonth={addMonth}
                onHeaderLayout={onHeaderLayoutToPass}
                accessibilityElementsHidden={accessibilityElementsHidden}
                importantForAccessibility={importantForAccessibility}
            />
        );
    };

    const viewabilityConfig = useRef({ viewAreaCoveragePercentThreshold: 20 });

    const handleMomentumScrollEnd = useCallback(
        (event: Parameters<NonNullable<typeof onMomentumScrollEnd>>[0]) => {
            if (suppressViewabilityRef.current) {
                restoreRenderRange();
            }
            onMomentumScrollEnd?.(event);
        },
        [onMomentumScrollEnd, restoreRenderRange],
    );

    const onViewableItemsChanged = useCallback(
        ({ viewableItems }: { viewableItems: { item?: ParsedDate }[] }) => {
            if (suppressViewabilityRef.current) {
                return;
            }
            const newVisibleMonth = parseDate(viewableItems[0]?.item);
            if (!newVisibleMonth) {
                return;
            }
            if (shouldFixRTL) {
                const centerCurrent = parseDate(current);
                const centerIndex = items.findIndex((item) =>
                    hasSameDateIdentity(centerCurrent ?? undefined, item),
                );
                const adjustedOffset =
                    centerIndex -
                    items.findIndex((item) => hasSameDateIdentity(newVisibleMonth, item));
                visibleMonth.current = items[centerIndex + adjustedOffset];
                setCurrentMonth(visibleMonth.current);
                return;
            }
            if (!sameDate(visibleMonth.current, newVisibleMonth)) {
                visibleMonth.current = newVisibleMonth;
                setCurrentMonth(visibleMonth.current);
            }
        },
        [current, items, shouldFixRTL],
    );

    const viewabilityConfigCallbackPairs = useRef([
        {
            viewabilityConfig: viewabilityConfig.current,
            onViewableItemsChanged,
        },
    ]);

    return (
        <View style={style.current.flatListContainer} testID={testID}>
            <FlatList
                ref={list}
                windowSize={shouldFixRTL ? pastScrollRange + futureScrollRange + 1 : 5}
                style={listStyle}
                showsVerticalScrollIndicator={showScrollIndicator}
                showsHorizontalScrollIndicator={showScrollIndicator}
                data={items}
                renderItem={renderItem}
                getItemLayout={getItemLayout}
                initialNumToRender={horizontal ? 1 : 3}
                initialScrollIndex={initialDateIndex}
                viewabilityConfigCallbackPairs={viewabilityConfigCallbackPairs.current}
                testID={`${testID}.list`}
                onLayout={onLayout}
                removeClippedSubviews={removeClippedSubviews}
                pagingEnabled={pagingEnabled}
                scrollEnabled={scrollEnabled}
                scrollsToTop={scrollsToTop}
                horizontal={horizontal}
                keyboardShouldPersistTaps={keyboardShouldPersistTaps}
                keyExtractor={keyExtractor}
                extraData={markedDatesByMonth}
                onEndReachedThreshold={onEndReachedThreshold}
                onEndReached={onEndReached}
                nestedScrollEnabled={nestedScrollEnabled}
                onMomentumScrollBegin={onMomentumScrollBegin}
                onMomentumScrollEnd={handleMomentumScrollEnd}
                onScrollBeginDrag={onScrollBeginDrag}
                onScrollEndDrag={onScrollEndDrag}
                contentContainerStyle={contentContainerStyle}
                maxToRenderPerBatch={2}
                updateCellsBatchingPeriod={16}
            />
            {renderStaticHeader()}
        </View>
    );
});

EukiCalendarList.displayName = 'EukiCalendarList';

export default EukiCalendarList;
