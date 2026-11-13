import { getTranslation } from '@/src/translations/getTranslation';

export type RepeatOption = 'none' | 'daily' | 'weekly' | 'monthly' | 'yearly';

export interface Reminder {
    id: string;
    title: string;
    details?: string;
    /** ISO date string (YYYY-MM-DD) — the base day of the reminder. */
    date: string;
    /** HH:mm — optional; if omitted, no time-based notification is scheduled. */
    time?: string;
    repeat: RepeatOption;
    notificationId?: string;
}

export interface ReminderFormData {
    title: string;
    details?: string;
    date: string;
    time?: string;
    repeat: RepeatOption;
}

export const REPEAT_OPTIONS: { label: string; value: RepeatOption }[] = [
    { label: getTranslation('Global-Appointments-Inputs_AlertOptionsNone'), value: 'none' },
    { label: getTranslation('daily'), value: 'daily' },
    { label: getTranslation('weekly'), value: 'weekly' },
    { label: getTranslation('monthly'), value: 'monthly' },
    { label: getTranslation('yearly'), value: 'yearly' },
];

export const ALERT_OPTIONS: { label: string; value: number | null }[] = [
    { label: getTranslation('Global-Appointments-Inputs_AlertOptionsNone'), value: null },
    { label: getTranslation('Global-Appointments-Inputs_AlertOptions10minutes'), value: 10 },
    { label: getTranslation('Global-Appointments-Inputs_AlertOptions30minutes'), value: 30 },
    { label: getTranslation('Global-Appointments-Inputs_AlertOptions1hour'), value: 60 },
];
