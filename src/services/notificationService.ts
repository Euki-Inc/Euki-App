/**
 * notificationService.ts
 *
 * Local notification scheduling for Appointments and Reminders.
 * Uses expo-notifications for scheduling and permission management.
 */
import * as Notifications from 'expo-notifications';
import type { Appointment } from '@/src/types/calendarItemTypes';
import type { Reminder } from '@/src/types/reminders';

// Configure foreground notification presentation
Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowAlert: false, // We show our own in-app dialog instead
        shouldPlaySound: false,
        shouldSetBadge: false,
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
            title: appointment.title,
            body: appointment.location
                ? `${appointment.location} — appointment reminder`
                : 'Appointment reminder',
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
            title: reminder.title,
            body: reminder.details ?? 'You have a reminder from Euki.',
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
