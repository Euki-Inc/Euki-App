import AppointmentCard from '@/src/components/AppointmentCard';
import { Button } from '@/src/components/design-system/Button';
import { IconList } from '@/src/components/IconList';
import { HeaderLayout } from '@/src/components/layout/HeaderLayout';
import NoteList from '@/src/components/NoteList';
import { NotYetTrackedEmptyState } from '@/src/components/NotYetTrackedEmptyState';
import { SwipableTileData, SwipableTiles } from '@/src/components/SwipableTiles';
import { CalendarData } from '@/src/data/calendarData';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import { getTranslation } from '@/src/translations/getTranslation';
import type { CalendarDay } from '@/src/types/calendarItemTypes';
import { isCalendarDayUntracked } from '@/src/utils/calendarDayHelpers';
import { getTodayIsoDate } from '@/src/utils/datesHelper';
import { mapLatest10DaysToSwipableTileData } from '@/src/utils/swipableTilesHelper';
import React, { useEffect, useMemo, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextStyle, View } from 'react-native';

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
    const todayIso = getTodayIsoDate();
    const daysFromTodayBack = [...CalendarData]
      .filter(day => day.date <= todayIso)
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 10);
    setLatest10Days(daysFromTodayBack);
    setCenteredIndex(Math.max(0, daysFromTodayBack.length - 1));
  }, []);

  useEffect(() => {
    setCenteredIndex(i => Math.min(i, Math.max(0, tiles.length - 1)));
  }, [tiles.length]);


  return (
    <HeaderLayout title={getTranslation('Global-NavBar_HomeLabel')} reminderButton={true} appointmentButton={true}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <SwipableTiles
          tiles={tiles}
          onCenteredIndexChange={setCenteredIndex}
        />
        {isCalendarDayUntracked(centeredDay) ? (
          <NotYetTrackedEmptyState />
        ) : (
          <View style={styles.trackedLabelContainer}>
          <Text style={styles.trackedLabel}>{getTranslation('Home_YouTracked')}</Text>
          <IconList day={centeredDay!} />
          {centeredDay?.note && <NoteList note={centeredDay.note} />}
          {centeredDay?.appointments?.length ? (
            <View>
              <View style={styles.separator} />
              {centeredDay.appointments.map(appointment => (
                <AppointmentCard
                  key={appointment.id}
                  title={appointment.title}
                  dateTime={appointment.date}
                />
              ))}
            </View>
          ) : null}
        </View>
        )}
        <View style={[styles.buttonBar, { paddingBottom: 22 }]}>
        <Button label={getTranslation('Home_TrackNowButton')} onPress={() => Alert.alert('Track now')} />
      </View>
      </ScrollView>
    </HeaderLayout>
  );
}


const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: lightColors.white,
  },
  scrollContent: {
    flexGrow: 1,
    backgroundColor: lightColors.white,
  },
  trackedLabelContainer: {
    paddingHorizontal: 16,
  },
  separator: {
    alignSelf: 'stretch',
    height: 1,
    backgroundColor: '#DCDCDC',
    marginTop: 16,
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
  buttonBar: {
    marginTop: 24,
    width: '100%',
    alignItems: 'center',
  },
}); 
