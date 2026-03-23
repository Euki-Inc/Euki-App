import { CalendarComponent } from '@/src/components/calendar/Calendar';
import { Paths } from 'expo-file-system';
import { SQLiteProvider } from 'expo-sqlite';
import React from 'react';
import { View } from 'react-native';

export default function CalendarScreen() {
  const docPath = Paths.document.uri;

  const coreDataDir = docPath.replace('/Documents/', '/Library/Application Support/');
    return (
        // <SQLiteProvider databaseName={`${Paths.document.uri}calendar.db`}>
        <SQLiteProvider databaseName='Euki.sqlite' directory={coreDataDir}>

            <View>
            <CalendarComponent />
            </View>
        </SQLiteProvider>
    );
}
