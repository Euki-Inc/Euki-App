import { IconList } from '@/src/components/IconList';
import { HeaderLayout } from '@/src/components/layout/HeaderLayout';
import { NotYetTrackedEmptyState } from '@/src/components/NotYetTrackedEmptyState';
import { SwipableTileData, SwipableTiles } from '@/src/components/SwipableTiles';
import { CalendarData } from '@/src/data/calendarData';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import type { CalendarDay } from '@/src/types/calendarItemTypes';
import { isCalendarDayUntracked } from '@/src/utils/calendarDayHelpers';
import { mapLatest10DaysToSwipableTileData } from '@/src/utils/swipableTilesHelper';
import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextStyle, View } from 'react-native';

export default function HomeScreen() {
  const [latest10Days, setLatest10Days] = useState<CalendarDay[]>([]);
  const [centeredIndex, setCenteredIndex] = useState(0);
  const tiles: SwipableTileData[] = useMemo(
    () => mapLatest10DaysToSwipableTileData(latest10Days),
    [latest10Days],
  );

  const centeredDay = useMemo(() => {
    if (tiles.length === 0) {
      return undefined;
    }
    const idx = Math.min(Math.max(0, centeredIndex), tiles.length - 1);
    const dateKey = tiles[idx]?.id;
    return latest10Days.find(d => d.date === dateKey);
  }, [tiles, centeredIndex, latest10Days]);

  useEffect(() => {
    setLatest10Days(CalendarData);
  }, []);

  useEffect(() => {
    setCenteredIndex(i => Math.min(i, Math.max(0, tiles.length - 1)));
  }, [tiles.length]);

  return (
    <HeaderLayout title="Home" reminderButton={true} appointmentButton={true}>
      <SwipableTiles
        tiles={tiles}
        onCenteredIndexChange={setCenteredIndex}
      />

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        {isCalendarDayUntracked(centeredDay) ? (
          <NotYetTrackedEmptyState />
        ) : (
          <View style={styles.trackedLabelContainer}>
          <Text style={styles.trackedLabel}>You tracked:</Text>
          <IconList day={centeredDay!} />
        </View>
        )}
      </ScrollView>
    </HeaderLayout>
  );
}

// 1. import latest 10 days of calendar data, if at the oldest day, import prev 10 days     from current day.
// 2. predict next cycle date & today's cycle day, format date to "Sun, Oct 26"
// 3.           

//save each icon DONE
//map data to icon
// display icons based on calendar data

//display notes?
//eisplay reminders/appointments

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  trackedLabelContainer: {
    paddingHorizontal: 16,
  },
  trackedLabel: {
    marginTop: 16,

    marginHorizontal: 24,
    color: lightColors.black,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    fontStyle: 'normal',
    fontWeight: fontWeight.mediumPlus as TextStyle['fontWeight'],
    lineHeight: lineHeight.sm,
    textAlign: 'center',
  },
});

