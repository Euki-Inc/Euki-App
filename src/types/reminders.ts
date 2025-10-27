export interface ReminderItem {
    id?: string;
    title: string;
    text: string;
    date: Date;
    repeatDays: number;
    lastAlert?: Date;
}

export interface ReminderFormData {
    title: string;
    text: string;
    date: Date;
    repeatDays: number;
}

export interface NativeReminderData {
    id: string;
    title: string;
    text: string;
    date: number; // timestamp
    repeatDays: number;
    lastAlert: number; // timestamp
}

export const REPEAT_OPTIONS = [
    { label: 'No repetir', value: 0 },
    { label: 'Diario', value: 1 },
    { label: 'Semanal', value: 7 },
    { label: 'Mensual', value: 30 },
] as const;
