/**
 * CRUD for the Reminder table, stored in the shared calendar.sqlite database.
 *
 * Reminders are not tied to a specific CalendarDay — they live in their own
 * table so they can be queried independently for list display and notification
 * scheduling.
 */
import type { Reminder } from '@/src/types/reminders';
import { openCalendarDb } from './calendarQueries';

// ── Schema ───────────────────────────────────────────────────────────────────

export const initReminderSchema = async (): Promise<void> => {
    const db = await openCalendarDb();
    await db.execAsync(`
    CREATE TABLE IF NOT EXISTS Reminder (
      id           TEXT PRIMARY KEY,
      title        TEXT NOT NULL,
      details      TEXT,
      date         TEXT NOT NULL,
      time         TEXT,
      repeat       TEXT NOT NULL DEFAULT 'none',
      notificationId TEXT
    );
  `);
};

// ── Raw row type ─────────────────────────────────────────────────────────────

interface RawReminderRow {
    id: string;
    title: string;
    details: string | null;
    date: string;
    time: string | null;
    repeat: string;
    notificationId: string | null;
}

// ── Parsing ──────────────────────────────────────────────────────────────────

const parseRow = (row: RawReminderRow): Reminder => ({
    id: row.id,
    title: row.title,
    details: row.details ?? undefined,
    date: row.date,
    time: row.time ?? undefined,
    repeat: (row.repeat as Reminder['repeat']) ?? 'none',
    notificationId: row.notificationId ?? undefined,
});

// ── CRUD ─────────────────────────────────────────────────────────────────────

/** Returns all reminders sorted by date ascending. */
export const getAllReminders = async (): Promise<Reminder[]> => {
    await initReminderSchema();
    const db = await openCalendarDb();
    const rows = await db.getAllAsync<RawReminderRow>(
        'SELECT * FROM Reminder ORDER BY date ASC, time ASC',
    );
    return rows.map(parseRow);
};

/** Returns all reminders whose date is today or in the future. */
export const getUpcomingReminders = async (): Promise<Reminder[]> => {
    await initReminderSchema();
    const db = await openCalendarDb();
    const today = new Date().toISOString().slice(0, 10);
    const rows = await db.getAllAsync<RawReminderRow>(
        'SELECT * FROM Reminder WHERE date >= ? ORDER BY date ASC, time ASC',
        [today],
    );
    return rows.map(parseRow);
};

/** Inserts or replaces a reminder by id. */
export const upsertReminder = async (reminder: Reminder): Promise<void> => {
    await initReminderSchema();
    const db = await openCalendarDb();
    const params = [
        reminder.id,
        reminder.title,
        reminder.details ?? null,
        reminder.date,
        reminder.time ?? null,
        reminder.repeat,
        reminder.notificationId ?? null,
    ];
    console.log('[reminderQueries] upsertReminder saving:', {
        id: reminder.id,
        title: reminder.title,
        details: reminder.details ?? null,
        date: reminder.date,
        time: reminder.time ?? null,
        repeat: reminder.repeat,
        notificationId: reminder.notificationId ?? null,
    });
    await db.runAsync(
        `INSERT OR REPLACE INTO Reminder
       (id, title, details, date, time, repeat, notificationId)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
        params,
    );
    console.log('[reminderQueries] upsertReminder saved id=', reminder.id);
};

/** Deletes a reminder by id. Returns true if a row was deleted. */
export const deleteReminder = async (id: string): Promise<boolean> => {
    await initReminderSchema();
    const db = await openCalendarDb();
    const result = await db.runAsync('DELETE FROM Reminder WHERE id = ?', [id]);
    return result.changes > 0;
};

/** Updates only the notificationId for an existing reminder. */
export const updateReminderNotificationId = async (
    id: string,
    notificationId: string | null,
): Promise<void> => {
    await initReminderSchema();
    const db = await openCalendarDb();
    await db.runAsync('UPDATE Reminder SET notificationId = ? WHERE id = ?', [notificationId, id]);
};
