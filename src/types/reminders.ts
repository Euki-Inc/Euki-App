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
    { label: 'Daily', value: 'daily' },
    { label: 'Weekly', value: 'weekly' },
    { label: 'Monthly', value: 'monthly' },
    { label: 'Yearly', value: 'yearly' },
];

export const ALERT_OPTIONS: { label: string; value: number }[] = [
    { label: '10 minutes before', value: 10 },
    { label: '30 minutes before', value: 30 },
    { label: '1 hour before', value: 60 },
];
