/**
 * notificationService.ts
 *
 * Local notification scheduling for Appointments and Reminders.
 * Uses expo-notifications for scheduling and permission management.
 *
 * Copy is discreet (no appointment/reminder details). When the user has
 * notification previews enabled, the OS shows title + body below. When
 * previews are disabled, the OS shows only the Euki icon/title and the
 * generic system label "Notification" instead of our body text.
 */
import * as Notifications from 'expo-notifications';
import type { Appointment } from '@/src/types/calendarItemTypes';
import type { Reminder } from '@/src/types/reminders';

export const EUKI_NOTIFICATION_TITLE = 'Euki' as const;

/** Shown when notification previews are enabled (appointments). */
export const APPOINTMENT_NOTIFICATION_BODY = 'You have an alert from Euki.' as const;

/** Shown when notification previews are enabled (reminders). */
export const REMINDER_NOTIFICATION_BODY = 'You have a reminder from Euki.' as const;

// Configure foreground notification presentation — hide system banner;
// RootLayout shows EukiAlertDialog instead.
Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowAlert: false,
        shouldPlaySound: false,
        shouldSetBadge: false,
        shouldShowBanner: false,
        shouldShowList: false,
    }),
});

// ── Permissions ───────────────────────────────────────────────────────────

/**
 * Request notification permissions from the user.
 * Returns true if permissions were granted (or already granted).
 */
export const requestNotificationPermissions = async (): Promise<boolean> => {
    const { status: existing } = await Notifications.getPermissionsAsync();
    if (existing === 'granted') return true;

    const { status } = await Notifications.requestPermissionsAsync();
    return status === 'granted';
};

// ── Scheduling ────────────────────────────────────────────────────────────

/**
 * Schedule a local notification for an appointment.
 * The notification fires at `date - alertOption` minutes.
 * Returns the notification identifier, or null if not scheduled.
 */
export const scheduleAppointmentNotification = async (
    appointment: Appointment,
): Promise<string | null> => {
    if (!appointment.alertOption || !appointment.date) return null;

    const fireAt = new Date(appointment.date);
    fireAt.setMinutes(fireAt.getMinutes() - appointment.alertOption);

    if (fireAt <= new Date()) return null; // already in the past

    const granted = await requestNotificationPermissions();
    if (!granted) return null;

    const id = await Notifications.scheduleNotificationAsync({
        content: {
            title: EUKI_NOTIFICATION_TITLE,
            body: APPOINTMENT_NOTIFICATION_BODY,
            data: { type: 'appointment' },
        },
        trigger: {
            type: Notifications.SchedulableTriggerInputTypes.DATE,
            date: fireAt,
        },
    });

    return id;
};

/**
 * Schedule a local notification for a reminder.
 * For one-time reminders: fires at the reminder date+time.
 * For recurring reminders: schedules a daily/weekly/monthly repeat trigger.
 * Returns the notification identifier, or null if not scheduled.
 */
export const scheduleReminderNotification = async (
    reminder: Reminder,
): Promise<string | null> => {
    if (!reminder.time) return null; // no time set — nothing to schedule

    const [hours, minutes] = reminder.time.split(':').map(Number);
    const [year, month, day] = reminder.date.split('-').map(Number);

    const granted = await requestNotificationPermissions();
    if (!granted) return null;

    let trigger: Notifications.SchedulableNotificationTriggerInput;

    if (reminder.repeat === 'daily') {
        trigger = {
            type: Notifications.SchedulableTriggerInputTypes.DAILY,
            hour: hours,
            minute: minutes,
        };
    } else if (reminder.repeat === 'weekly') {
        const fireDate = new Date(year, month - 1, day, hours, minutes);
        trigger = {
            type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
            weekday: fireDate.getDay() + 1, // 1=Sun … 7=Sat
            hour: hours,
            minute: minutes,
        };
    } else if (reminder.repeat === 'monthly') {
        trigger = {
            type: Notifications.SchedulableTriggerInputTypes.MONTHLY,
            day,
            hour: hours,
            minute: minutes,
        };
    } else {
        // One-time
        const fireAt = new Date(year, month - 1, day, hours, minutes);
        if (fireAt <= new Date()) return null;
        trigger = {
            type: Notifications.SchedulableTriggerInputTypes.DATE,
            date: fireAt,
        };
    }

    const id = await Notifications.scheduleNotificationAsync({
        content: {
            title: EUKI_NOTIFICATION_TITLE,
            body: REMINDER_NOTIFICATION_BODY,
            data: { type: 'reminder' },
        },
        trigger,
    });

    return id;
};

/**
 * Cancel a previously scheduled notification by its identifier.
 */
export const cancelNotification = async (notificationId: string): Promise<void> => {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
};
