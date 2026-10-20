/**
 * ReminderFormSheet
 *
 * Bottom-sheet slide-up overlay for creating or editing a Reminder.
 * Fields: Name (50 chars), Date, Time, Repeat (optional), Details (200 chars).
 * Visual style matches AppointmentFormSheet / Figma: purple-bordered inputs,
 * even field gaps, counters outside the border, dual-chevron pickers.
 */
import { UpDownArrowsIcon } from '@/src/assets/images/svg/UpDownArrowsIcon';
import { FormMonthCalendar } from '@/src/components/appointments/FormMonthCalendar';
import { TimePicker, formatTimeSlot } from '@/src/components/appointments/TimePicker';
import { getCalendarLocaleConfig } from '@/src/components/calendar/calendarTranslations';
import { Button } from '@/src/components/design-system/Button';
import { VerticalAnimatedOverlay } from '@/src/components/Overlay/VerticalAnimatedOverlay';
import { styles } from '@/src/components/reminders/ReminderFormSheet.styles';
import { NotificationPermissionDeniedError } from '@/src/services/notificationService';
import { lightColors } from '@/src/theme/colors';
import { getTranslation } from '@/src/translations/getTranslation';
import type { Reminder } from '@/src/types/reminders';
import { REPEAT_OPTIONS } from '@/src/types/reminders';
import { formatDayViewDate, getTodayIsoDate } from '@/src/utils/datesHelper';
import { useEffect, useState } from 'react';
import {
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
} from 'react-native';

const NAME_MAX = 50;
const DETAILS_MAX = 200;

/** Format "YYYY-MM-DD" using calendar locale strings; today → "Today, Feb 13" / "Hoy, Feb 13". */
const formatDateDisplay = (iso: string): string => {
    if (iso === getTodayIsoDate()) {
        const { today, monthNamesShort } = getCalendarLocaleConfig();
        const [, month, day] = iso.split('-').map(Number);
        return `${today}, ${monthNamesShort[month - 1]} ${day}`;
    }
    return formatDayViewDate(iso);
};

const PickerChevron = () => <UpDownArrowsIcon size={22} color={lightColors.primary} />;

export type ReminderFormSheetProps = {
    visible: boolean;
    /** Pre-populated reminder for edit mode; omit for add mode. */
    initial?: Reminder;
    onClose: () => void;
    onSave: (reminder: Reminder) => Promise<void>;
};

export const ReminderFormSheet = ({
    visible,
    initial,
    onClose,
    onSave,
}: ReminderFormSheetProps) => {
    const [name, setName] = useState(initial?.title ?? '');
    const [date, setDate] = useState(initial?.date ?? getTodayIsoDate());
    const [time, setTime] = useState<string | undefined>(initial?.time);
    const [repeat, setRepeat] = useState<Reminder['repeat']>(initial?.repeat ?? 'none');
    const [details, setDetails] = useState(initial?.details ?? '');
    const [saving, setSaving] = useState(false);

    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);
    const [showRepeatPicker, setShowRepeatPicker] = useState(false);
    const [focusedField, setFocusedField] = useState<'name' | 'details' | null>(null);
    const [timeError, setTimeError] = useState(false);

    useEffect(() => {
        if (visible) {
            setName(initial?.title ?? '');
            setDate(initial?.date ?? getTodayIsoDate());
            setTime(initial?.time);
            setRepeat(initial?.repeat ?? 'none');
            setDetails(initial?.details ?? '');
            setShowDatePicker(false);
            setShowTimePicker(false);
            setShowRepeatPicker(false);
            setFocusedField(null);
            setTimeError(false);
        }
    }, [visible, initial]);

    const repeatLabel =
        repeat !== 'none'
            ? (REPEAT_OPTIONS.find((o) => o.value === repeat)?.label ?? '')
            : '';

    return (
        <VerticalAnimatedOverlay visible={visible} onClose={onClose}>
            {({ close }) => {
                const handleSave = async () => {
                    if (!name.trim()) return;
                    if (!time) {
                        setTimeError(true);
                        return;
                    }
                    setTimeError(false);
                    setSaving(true);
                    try {
                        const reminder: Reminder = {
                            id: initial?.id ?? Math.random().toString(36).slice(2),
                            title: name.trim(),
                            details: details.trim() || undefined,
                            date,
                            time,
                            repeat,
                            notificationId: initial?.notificationId,
                        };
                        await onSave(reminder);
                        close();
                    } catch (error) {
                        // Keep the sheet open so the user can try again after enabling notifications.
                        if (
                            error instanceof NotificationPermissionDeniedError ||
                            (error instanceof Error &&
                                error.name === 'NotificationPermissionDeniedError')
                        ) {
                            return;
                        }
                        throw error;
                    } finally {
                        setSaving(false);
                    }
                };

                return (
                    <ScrollView
                        style={styles.scroll}
                        contentContainerStyle={styles.scrollContent}
                        keyboardShouldPersistTaps="handled"
                        keyboardDismissMode="interactive"
                        showsVerticalScrollIndicator={false}
                    >
                        {/* Name */}
                        <View style={styles.fieldGroup}>
                            <View
                                style={[
                                    styles.field,
                                    focusedField === 'name' && styles.fieldActive,
                                ]}
                            >
                                <TextInput
                                    style={styles.textInput}
                                    placeholder={getTranslation('Global-Appointments-Inputs_Name')}
                                    placeholderTextColor={lightColors.disabledColor}
                                    value={name}
                                    onChangeText={(t) => setName(t.slice(0, NAME_MAX))}
                                    maxLength={NAME_MAX}
                                    onFocus={() => {
                                        setFocusedField('name');
                                        setShowDatePicker(false);
                                        setShowTimePicker(false);
                                        setShowRepeatPicker(false);
                                    }}
                                    onBlur={() => setFocusedField(null)}
                                />
                            </View>
                            <Text style={styles.counter}>
                                {name.length}/{NAME_MAX}
                            </Text>
                        </View>

                        {/* Date */}
                        <View style={styles.fieldGroup}>
                            <Pressable
                                style={[styles.field, showDatePicker && styles.fieldActive]}
                                onPress={() => {
                                    setShowDatePicker((v) => !v);
                                    setShowTimePicker(false);
                                    setShowRepeatPicker(false);
                                    setFocusedField(null);
                                }}
                            >
                                <View style={styles.pickerRow}>
                                    <Text style={styles.fieldValue}>{formatDateDisplay(date)}</Text>
                                    <PickerChevron />
                                </View>
                            </Pressable>
                            {showDatePicker ? (
                                <View style={styles.pickerPanel}>
                                    <FormMonthCalendar
                                        selectedDate={date}
                                        onSelectDate={(dateString) => {
                                            setDate(dateString);
                                            setShowDatePicker(false);
                                            if (dateString === getTodayIsoDate()) {
                                                setTime(undefined);
                                            }
                                        }}
                                    />
                                </View>
                            ) : null}
                        </View>

                        {/* Time */}
                        <View style={styles.fieldGroup}>
                            <Pressable
                                style={[
                                    styles.field,
                                    timeError && styles.fieldError,
                                    showTimePicker && styles.fieldActive,
                                ]}
                                onPress={() => {
                                    setShowTimePicker((v) => !v);
                                    setShowDatePicker(false);
                                    setShowRepeatPicker(false);
                                    setFocusedField(null);
                                }}
                            >
                                <View style={styles.pickerRow}>
                                    <Text
                                        style={[
                                            styles.fieldValue,
                                            !time && styles.placeholder,
                                        ]}
                                    >
                                        {time ? formatTimeSlot(time) : getTranslation('Global-Appointments-Inputs_Time')}
                                    </Text>
                                    <PickerChevron />
                                </View>
                            </Pressable>
                            {timeError ? (
                                <Text style={styles.errorText}>
                                    {getTranslation('Global_InputError')}
                                </Text>
                            ) : null}
                            {showTimePicker ? (
                                <View style={styles.pickerPanel}>
                                    <TimePicker
                                        selectedDate={date}
                                        selectedTime={time}
                                        filterPastTimes
                                        onSelect={(t) => {
                                            setTime(t);
                                            setTimeError(false);
                                            setShowTimePicker(false);
                                        }}
                                    />
                                </View>
                            ) : null}
                        </View>

                        {/* Repeat (optional) */}
                        <View style={styles.fieldGroup}>
                            <Pressable
                                style={[styles.field, showRepeatPicker && styles.fieldActive]}
                                onPress={() => {
                                    setShowRepeatPicker((v) => !v);
                                    setShowDatePicker(false);
                                    setShowTimePicker(false);
                                    setFocusedField(null);
                                }}
                            >
                                <View style={styles.pickerRow}>
                                    <Text
                                        style={[
                                            styles.fieldValue,
                                            repeat === 'none' && styles.placeholder,
                                        ]}
                                    >
                                        {repeat !== 'none' ? repeatLabel : getTranslation('Global-Reminders-Inputs_Repeat.2')}
                                    </Text>
                                    <PickerChevron />
                                </View>
                            </Pressable>
                            {showRepeatPicker ? (
                                <View style={styles.dropdownList}>
                                    <Pressable
                                        style={styles.dropdownItem}
                                        onPress={() => {
                                            setRepeat('none');
                                            setShowRepeatPicker(false);
                                        }}
                                    >
                                        <Text
                                            style={[
                                                styles.dropdownItemText,
                                                repeat === 'none' && styles.dropdownItemSelected,
                                            ]}
                                        >
                                            {getTranslation('Global-Appointments-Inputs_AlertOptionsNone')}
                                        </Text>
                                    </Pressable>
                                    {REPEAT_OPTIONS.map((opt) => (
                                        <Pressable
                                            key={opt.value}
                                            style={styles.dropdownItem}
                                            onPress={() => {
                                                setRepeat(opt.value);
                                                setShowRepeatPicker(false);
                                            }}
                                        >
                                            <Text
                                                style={[
                                                    styles.dropdownItemText,
                                                    repeat === opt.value &&
                                                        styles.dropdownItemSelected,
                                                ]}
                                            >
                                                {opt.label}
                                            </Text>
                                        </Pressable>
                                    ))}
                                </View>
                            ) : null}
                        </View>

                        {/* Details */}
                        <View style={styles.fieldGroup}>
                            <View
                                style={[
                                    styles.field,
                                    focusedField === 'details' && styles.fieldActive,
                                ]}
                            >
                                <TextInput
                                    style={[styles.textInput, styles.textArea]}
                                    placeholder={getTranslation('Global-Appointments-Inputs_Details.96')}
                                    placeholderTextColor={lightColors.disabledColor}
                                    value={details}
                                    onChangeText={(t) => setDetails(t.slice(0, DETAILS_MAX))}
                                    maxLength={DETAILS_MAX}
                                    multiline
                                    textAlignVertical="top"
                                    onFocus={() => {
                                        setFocusedField('details');
                                        setShowDatePicker(false);
                                        setShowTimePicker(false);
                                        setShowRepeatPicker(false);
                                    }}
                                    onBlur={() => setFocusedField(null)}
                                />
                            </View>
                            <Text style={styles.counter}>
                                {details.length}/{DETAILS_MAX}
                            </Text>
                        </View>

                        <View style={styles.buttons}>
                            <Button
                                label={getTranslation('Home_SaveButton')}
                                onPress={handleSave}
                                disabled={!name.trim() || saving}
                                style={styles.btn}
                            />
                            <Button
                                label={getTranslation('Global_Cancel.86')}
                                variant="secondary"
                                onPress={close}
                                style={styles.btn}
                            />
                        </View>
                    </ScrollView>
                );
            }}
        </VerticalAnimatedOverlay>
    );
};
