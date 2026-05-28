import CalendarList from '@/src/components/calendar/CalendarList';
import { HeaderLayout } from '@/src/components/layout/HeaderLayout';
import { getTranslation } from '@/src/translations/getTranslation';
import { Paths } from 'expo-file-system';
import { SQLiteProvider } from 'expo-sqlite';
import React from 'react';
 

export default function CalendarScreen() {
  const docPath = Paths.document.uri;

  const coreDataDir = docPath.replace('/Documents/', '/Library/Application Support/');
    return (
        // <SQLiteProvider databaseName={`${Paths.document.uri}calendar.db`}>
        <SQLiteProvider databaseName='Euki.sqlite' directory={coreDataDir}>
            <HeaderLayout title={getTranslation('Global-NavBar_CalendarLabel')} reminderButton={true} appointmentButton={true}>
                <CalendarList />
            </HeaderLayout>
        </SQLiteProvider>
    );
}
