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
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { Alert, AppState, Linking, Platform } from 'react-native';

/** Persisted unopened Euki alert count — used when the tray API lags or app is killed. */
const UNOPENED_ALERTS_KEY = 'euki.unopenedAlertCount';

/** Thrown when a notification is required but the user has not granted permission. */
export class NotificationPermissionDeniedError extends Error {
    constructor() {
        super('NotificationPermissionDenied');
        this.name = 'NotificationPermissionDeniedError';
    }
}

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

const isEukiNotificationContent = (content: {
    data?: unknown;
    categoryIdentifier?: string | null;
}): boolean => {
    const data = content.data as { type?: string } | undefined;
    return (
        content.categoryIdentifier === EUKI_ALERT_CATEGORY ||
        data?.type === 'appointment' ||
        data?.type === 'reminder'
    );
};

/** Count of Euki alerts currently in the notification tray (= unopened). */
const countPresentedEukiAlerts = async (): Promise<number> => {
    const presented = await Notifications.getPresentedNotificationsAsync();
    return presented.filter((n) => isEukiNotificationContent(n.request.content)).length;
};

const readStoredUnopened = async (): Promise<number> => {
    try {
        const raw = await AsyncStorage.getItem(UNOPENED_ALERTS_KEY);
        const n = raw == null ? 0 : parseInt(raw, 10);
        return Number.isFinite(n) && n > 0 ? n : 0;
    } catch {
        return 0;
    }
};

/** Persist and apply the icon badge — always the unopened count. */
const writeUnopenedBadge = async (count: number): Promise<void> => {
    const n = Math.max(0, Math.floor(count));
    try {
        await AsyncStorage.setItem(UNOPENED_ALERTS_KEY, String(n));
    } catch {
        // ignore storage failures
    }
    try {
        await Notifications.setBadgeCountAsync(n);
    } catch {
        // ignore badge API failures
    }
};

/**
 * Set badge to the number of Euki alerts still in Notification Center.
 * This is the source of truth whenever the tray is readable (e.g. app active).
 */
export const syncBadgeToUnopenedCount = async (): Promise<void> => {
    try {
        await writeUnopenedBadge(await countPresentedEukiAlerts());
    } catch {
        // ignore
    }
};

/** Avoid double-counting the same delivery from handler + listener. */
let lastDeliveredNotificationId: string | null = null;

/**
 * Record that an alert was delivered. Prefer the tray count; if the OS has not
 * listed it yet, increment the persisted unopened count by one.
 */
export const recordAlertDelivered = async (
    notification?: Notifications.Notification,
): Promise<void> => {
    try {
        const requestId = notification?.request.identifier;
        if (requestId && requestId === lastDeliveredNotificationId) return;
        if (requestId) lastDeliveredNotificationId = requestId;

        await new Promise((r) => setTimeout(r, 250));

        const presented = await countPresentedEukiAlerts();
        if (presented > 0) {
            await writeUnopenedBadge(presented);
            return;
        }
        await writeUnopenedBadge((await readStoredUnopened()) + 1);
    } catch {
        // ignore
    }
};

/**
 * User viewed alerts — remove them from the tray and set badge to 0
 * so unopened count stays accurate.
 */
export const clearAppBadge = async (): Promise<void> => {
    try {
        const presented = await Notifications.getPresentedNotificationsAsync();
        await Promise.all(
            presented
                .filter((n) => isEukiNotificationContent(n.request.content))
                .map((n) =>
                    Notifications.dismissNotificationAsync(n.request.identifier).catch(() => {}),
                ),
        );
    } catch {
        // ignore
    }
    await writeUnopenedBadge(0);
};

/** Dismiss one alert (e.g. foreground Dismiss) and refresh the badge. */
export const dismissAlertAndSyncBadge = async (notificationId: string): Promise<void> => {
    try {
        await Notifications.dismissNotificationAsync(notificationId);
    } catch {
        // ignore
    }
    await syncBadgeToUnopenedCount();
};

/**
 * Badge to stamp on a newly scheduled notification for killed-app delivery.
 * = current unopened + already-scheduled Euki one-shots + 1 (this alert).
 * Recurring schedules are excluded from the pending count to avoid inflation.
 */
const badgeCountForNewSchedule = async (): Promise<number> => {
    try {
        const presented = await countPresentedEukiAlerts();
        const base = presented > 0 ? presented : await readStoredUnopened();
        const scheduled = await Notifications.getAllScheduledNotificationsAsync();
        let pendingOneShots = 0;
        for (const req of scheduled) {
            if (!isEukiNotificationContent(req.content)) continue;
            const trigger = req.trigger as { type?: string; repeats?: boolean } | null;
            if (!trigger) continue;
            if (
                trigger.type === 'daily' ||
                trigger.type === 'weekly' ||
                trigger.type === 'monthly' ||
                trigger.type === 'yearly'
            ) {
                continue;
            }
            if (trigger.repeats) continue;
            pendingOneShots += 1;
        }
        return Math.max(1, base + pendingOneShots + 1);
    } catch {
        return 1;
    }
};

// Foreground handling:
// - iOS: suppress the system banner and show a native Alert (Dismiss / View).
// - Android: show the system heads-up banner (Alert.alert is not the Android UX).
Notifications.setNotificationHandler({
    handleNotification: async (notification) => {
        void recordAlertDelivered(notification);

        if (Platform.OS === 'ios') {
            foregroundAlertPresenter?.(notification);
            return {
                shouldShowAlert: false,
                shouldPlaySound: false,
                shouldSetBadge: true,
                shouldShowBanner: false,
                shouldShowList: true,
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
let receivedBadgeSub: Notifications.EventSubscription | null = null;
let dismissBadgeSub: Notifications.EventSubscription | null = null;
let appStateBadgeSub: { remove: () => void } | null = null;

/**
 * Register Dismiss / View actions, Android heads-up channel, and badge updates
 * when a notification is delivered while the app is running (fg/bg).
 * Safe to call more than once.
 */
export const registerNotificationPresentation = async (): Promise<void> => {
    if (presentationRegistered) return;

    await Notifications.setNotificationCategoryAsync(
        EUKI_ALERT_CATEGORY,
        [
            {
                identifier: NOTIFICATION_ACTION_DISMISS,
                buttonTitle: getTranslation('dismiss'),
                options: { opensAppToForeground: false },
            },
            {
                identifier: NOTIFICATION_ACTION_VIEW,
                buttonTitle: getTranslation('Global-Alert_View'),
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
            // Omit sound — Android treats string values as custom files in the plugin sounds array.
            lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
            bypassDnd: false,
            showBadge: true,
        });
    }

    if (!receivedBadgeSub) {
        receivedBadgeSub = Notifications.addNotificationReceivedListener((notification) => {
            void recordAlertDelivered(notification);
        });
    }

    if (!dismissBadgeSub) {
        dismissBadgeSub = Notifications.addNotificationResponseReceivedListener((response) => {
            if (response.actionIdentifier === NOTIFICATION_ACTION_DISMISS) {
                setTimeout(() => {
                    void syncBadgeToUnopenedCount();
                }, 300);
            }
        });
    }

    if (!appStateBadgeSub) {
        appStateBadgeSub = AppState.addEventListener('change', (state) => {
            if (state === 'active') {
                // Tray is authoritative while the app is open.
                void syncBadgeToUnopenedCount();
            }
        });
    }

    void syncBadgeToUnopenedCount();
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
    badge: number,
): Notifications.NotificationContentInput => ({
    title: EUKI_NOTIFICATION_TITLE,
    body: type === 'reminder' ? REMINDER_NOTIFICATION_BODY : APPOINTMENT_NOTIFICATION_BODY,
    data: { type, id },
    categoryIdentifier: EUKI_ALERT_CATEGORY,
    sound: true,
    // Absolute unopened count at delivery when the app is killed (JS cannot run).
    badge,
    interruptionLevel: 'timeSensitive',
    priority: Notifications.AndroidNotificationPriority.HIGH,
});

const withAlertChannel = (
    trigger: Notifications.SchedulableNotificationTriggerInput,
): Notifications.SchedulableNotificationTriggerInput => ({
    ...trigger,
    channelId: EUKI_ALERT_CHANNEL,
});

// ── Permissions ───────────────────────────────────────────────────────────

/** Opens the OS settings page for this app so the user can enable notifications. */
export const openAppNotificationSettings = async (): Promise<void> => {
    await Linking.openSettings();
};

/** Waits until the app leaves the foreground and returns to active (e.g. after Settings). */
const waitForAppResume = (): Promise<void> =>
    new Promise((resolve) => {
        let leftActive = AppState.currentState !== 'active';
        const sub = AppState.addEventListener('change', (state) => {
            if (state !== 'active') {
                leftActive = true;
                return;
            }
            if (leftActive) {
                sub.remove();
                resolve();
            }
        });
        // If Settings fails to open and we never leave active, don't hang forever.
        setTimeout(() => {
            if (AppState.currentState === 'active' && !leftActive) {
                sub.remove();
                resolve();
            }
        }, 1500);
    });

/**
 * When the OS will no longer show the permission dialog, offer a path to Settings.
 * Resolves true only if the user returns from Settings with permission granted.
 */
const promptEnableNotificationsInSettings = (messageKey: string): Promise<boolean> =>
    new Promise((resolve) => {
        Alert.alert('', getTranslation(messageKey), [
            {
                text: getTranslation('Global_Cancel'),
                style: 'cancel',
                onPress: () => resolve(false),
            },
            {
                text: getTranslation('More-Settings_GroupLabel'),
                onPress: () => {
                    void (async () => {
                        const resume = waitForAppResume();
                        await openAppNotificationSettings().catch(() => {});
                        await resume;
                        const { status } = await Notifications.getPermissionsAsync();
                        resolve(status === 'granted');
                    })();
                },
            },
        ]);
    });

/**
 * Request notification permissions from the user.
 * Returns true if permissions were granted (or already granted).
 *
 * If the user previously denied notifications, the OS will not show its
 * permission dialog again — we show an alert that can open app Settings,
 * then re-check after they return.
 */
export const requestNotificationPermissions = async (
    messageKey = 'Global_AlertSettings',
): Promise<boolean> => {
    await registerNotificationPresentation().catch(() => {});

    const existing = await Notifications.getPermissionsAsync();
    if (existing.status === 'granted') return true;

    // First ask / "Don't allow" not locked in yet — show the system prompt.
    // Always request badge; without it iOS will deliver alerts but never badge the icon.
    if (existing.canAskAgain !== false) {
        const { status } = await Notifications.requestPermissionsAsync({
            ios: {
                allowAlert: true,
                allowBadge: true,
                allowSound: true,
            },
        });
        if (status === 'granted') return true;
    }

    // Denied (or still not granted) — guide the user to Settings and re-check on return.
    return promptEnableNotificationsInSettings(messageKey);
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

    const granted = await requestNotificationPermissions('Global_AlertSettings');
    if (!granted) throw new NotificationPermissionDeniedError();

    const badge = await badgeCountForNewSchedule();
    const id = await Notifications.scheduleNotificationAsync({
        content: notificationContent('appointment', appointment.id, badge),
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

    const granted = await requestNotificationPermissions('Global_ReminderSettings');
    if (!granted) throw new NotificationPermissionDeniedError();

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

    const badge = await badgeCountForNewSchedule();
    const id = await Notifications.scheduleNotificationAsync({
        content: notificationContent('reminder', reminder.id, badge),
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
