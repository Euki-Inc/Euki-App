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
 *
 * Unlocked-phone presentation uses a notification category with Dismiss /
 * View actions so iOS can show the system alert modal. View (or tapping
 * the notification) opens Appointments or Reminders.
 */
import { getTranslation } from '@/src/translations/getTranslation';
import type { Appointment } from '@/src/types/calendarItemTypes';
import type { Reminder } from '@/src/types/reminders';
import * as Notifications from 'expo-notifications';
import { Alert, Linking, Platform } from 'react-native';

export const EUKI_NOTIFICATION_TITLE = 'Euki' as const;

/** Shown when notification previews are enabled (appointments). */
export const APPOINTMENT_NOTIFICATION_BODY = getTranslation('Global-Appointments-Alert_AlertMessage');

/** Shown when notification previews are enabled (reminders). */
export const REMINDER_NOTIFICATION_BODY = getTranslation('Global-Reminders-Notification_NotificationMessage');

export type EukiNotificationType = 'appointment' | 'reminder';

/** Native category that adds Dismiss / View buttons on the system alert. */
export const EUKI_ALERT_CATEGORY = 'eukiAlert';
export const NOTIFICATION_ACTION_DISMISS = 'dismiss';
export const NOTIFICATION_ACTION_VIEW = 'view';
export const EUKI_ALERT_CHANNEL = 'eukiAlertsV2';

type ForegroundAlertPresenter = (notification: Notifications.Notification) => void;

/** Set from RootLayout so foreground notifications can show a centered alert. */
let foregroundAlertPresenter: ForegroundAlertPresenter | null = null;

export const setForegroundAlertPresenter = (
    presenter: ForegroundAlertPresenter | null,
): void => {
    foregroundAlertPresenter = presenter;
};

// Foreground handling:
// - iOS: suppress the system banner and show a native Alert (Dismiss / View).
// - Android: show the system heads-up banner (Alert.alert is not the Android UX).
// Badge: apply content.badge so the home-screen icon shows an unopened alert.
Notifications.setNotificationHandler({
    handleNotification: async (notification) => {
        if (Platform.OS === 'ios') {
            foregroundAlertPresenter?.(notification);
            return {
                shouldShowAlert: false,
                shouldPlaySound: false,
                shouldSetBadge: true,
                shouldShowBanner: false,
                shouldShowList: false,
            };
        }

        return {
            shouldShowAlert: true,
            shouldPlaySound: true,
            shouldSetBadge: true,
            shouldShowBanner: true,
            shouldShowList: true,
        };
    },
});

let presentationRegistered = false;

/**
 * Register Dismiss / View actions and the Android heads-up channel.
 * Safe to call more than once.
 */
export const registerNotificationPresentation = async (): Promise<void> => {
    if (presentationRegistered) return;

    await Notifications.setNotificationCategoryAsync(
        EUKI_ALERT_CATEGORY,
        [
            {
                identifier: NOTIFICATION_ACTION_DISMISS,
                buttonTitle: 'Dismiss',
                options: { opensAppToForeground: false },
            },
            {
                identifier: NOTIFICATION_ACTION_VIEW,
                buttonTitle: 'View',
                options: { opensAppToForeground: true },
            },
        ],
        { customDismissAction: true },
    );

    if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync(EUKI_ALERT_CHANNEL, {
            name: 'Alerts',
            importance: Notifications.AndroidImportance.MAX,
            vibrationPattern: [0, 250, 250, 250],
            enableVibrate: true,
            sound: 'default',
            lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
            bypassDnd: false,
            showBadge: true,
        });
    }

    presentationRegistered = true;
};

export const getScreenForNotificationType = (
    type: string | undefined,
): '/appointments' | '/reminders' => (type === 'reminder' ? '/reminders' : '/appointments');

/** Path + optional highlightId for opening the matching list row. */
export const getRouteForNotificationData = (
    data: { type?: string; id?: string } | undefined,
): { pathname: '/appointments' | '/reminders'; params?: { highlightId: string } } => {
    const pathname = getScreenForNotificationType(data?.type);
    const id = typeof data?.id === 'string' && data.id.length > 0 ? data.id : undefined;
    return id ? { pathname, params: { highlightId: id } } : { pathname };
};

/** View button or a tap on the notification body should open the list screen. */
export const shouldOpenAppFromNotificationResponse = (
    response: Notifications.NotificationResponse,
): boolean => {
    const action = response.actionIdentifier;
    return (
        action === Notifications.DEFAULT_ACTION_IDENTIFIER || action === NOTIFICATION_ACTION_VIEW
    );
};

const notificationContent = (
    type: EukiNotificationType,
    id: string,
): Notifications.NotificationContentInput => ({
    title: EUKI_NOTIFICATION_TITLE,
    body: type === 'reminder' ? REMINDER_NOTIFICATION_BODY : APPOINTMENT_NOTIFICATION_BODY,
    data: { type, id },
    categoryIdentifier: EUKI_ALERT_CATEGORY,
    sound: true,
    // Absolute badge when delivered (background / killed). Shows that there is
    // at least one unopened alert; cleared when the user opens View / taps it.
    badge: 1,
    interruptionLevel: 'timeSensitive',
    priority: Notifications.AndroidNotificationPriority.HIGH,
});

/**
 * Clears the app-icon badge (user opened / viewed the alert).
 */
export const clearAppBadge = async (): Promise<void> => {
    try {
        await Notifications.setBadgeCountAsync(0);
    } catch {
        // ignore
    }
};

const withAlertChannel = (
    trigger: Notifications.SchedulableNotificationTriggerInput,
): Notifications.SchedulableNotificationTriggerInput => ({
    ...trigger,
    channelId: EUKI_ALERT_CHANNEL,
});

// ── Permissions ───────────────────────────────────────────────────────────

/**
 * Product copy from legacy en.json `no_notifications_enable_error`
 * (not yet in 2026 locale files).
 */
const NOTIFICATIONS_DISABLED_MESSAGE =
    'You must enable notifications on your phone settings to use this functionality';

/** Opens the OS settings page for this app so the user can enable notifications. */
export const openAppNotificationSettings = async (): Promise<void> => {
    await Linking.openSettings();
};

/**
 * When the OS will no longer show the permission dialog, offer a path to Settings.
 */
const promptEnableNotificationsInSettings = (): Promise<void> =>
    new Promise((resolve) => {
        Alert.alert(NOTIFICATIONS_DISABLED_MESSAGE, undefined, [
            {
                text: getTranslation('Global_Cancel'),
                style: 'cancel',
                onPress: () => resolve(),
            },
            {
                text: getTranslation('More-Settings_GroupLabel'),
                onPress: () => {
                    void openAppNotificationSettings().finally(() => resolve());
                },
            },
        ]);
    });

/**
 * Request notification permissions from the user.
 * Returns true if permissions were granted (or already granted).
 *
 * If the user previously denied notifications, the OS will not show its
 * permission dialog again — we show an alert that can open app Settings.
 */
export const requestNotificationPermissions = async (): Promise<boolean> => {
    await registerNotificationPresentation().catch(() => {});

    const existing = await Notifications.getPermissionsAsync();
    if (existing.status === 'granted') return true;

    // First ask / "Don't allow" not locked in yet — show the system prompt.
    if (existing.canAskAgain !== false) {
        const { status } = await Notifications.requestPermissionsAsync(
            Platform.OS === 'ios'
                ? {
                      ios: {
                          allowAlert: true,
                          allowBadge: true,
                          allowSound: true,
                      },
                  }
                : undefined,
        );
        if (status === 'granted') return true;
    }

    // Denied (or still not granted) — guide the user to Settings.
    await promptEnableNotificationsInSettings();
    return false;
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
        content: notificationContent('appointment', appointment.id),
        trigger: withAlertChannel({
            type: Notifications.SchedulableTriggerInputTypes.DATE,
            date: fireAt,
        }),
    });

    return id;
};

/**
 * Schedule a local notification for a reminder.
 * For one-time reminders: fires at the reminder date+time.
 * For recurring reminders: schedules a daily/weekly/monthly/yearly repeat trigger.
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
    } else if (reminder.repeat === 'yearly') {
        trigger = {
            type: Notifications.SchedulableTriggerInputTypes.YEARLY,
            month: month - 1, // JS Date month: 0=Jan … 11=Dec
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
        content: notificationContent('reminder', reminder.id),
        trigger: withAlertChannel(trigger),
    });

    return id;
};

/**
 * Cancel a previously scheduled notification by its identifier.
 */
export const cancelNotification = async (notificationId: string): Promise<void> => {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
};
