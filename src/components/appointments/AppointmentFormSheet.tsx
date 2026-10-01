/**
 * AppointmentFormSheet
 *
 * Bottom-sheet slide-up overlay for creating or editing an Appointment.
 * Fields: Name (50 chars), Location, Date, Time, Details (200 chars), Alert.
 * Visual style matches Figma: purple-bordered inputs, counters outside the
 * border, dual-chevron pickers, pill Save / Cancel buttons.
 */
import { UpDownArrowsIcon } from '@/src/assets/images/svg/UpDownArrowsIcon';
import { styles } from '@/src/components/appointments/AppointmentFormSheet.styles';
import { FormMonthCalendar } from '@/src/components/appointments/FormMonthCalendar';
import { TimePicker, formatTimeSlot } from '@/src/components/appointments/TimePicker';
import { Button } from '@/src/components/design-system/Button';
import { VerticalAnimatedOverlay } from '@/src/components/Overlay/VerticalAnimatedOverlay';
import { lightColors } from '@/src/theme/colors';
import { getTranslation } from '@/src/translations/getTranslation';
import type { Appointment } from '@/src/types/calendarItemTypes';
import { ALERT_OPTIONS } from '@/src/types/reminders';
import {
    getTodayIsoDate,
    isoToLocalDateYmd,
    isoToLocalTimeHm,
    localDateTimeToIso,
} from '@/src/utils/datesHelper';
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

/** Format "YYYY-MM-DD" to "Fri, Feb 13" display string. */
const formatDateDisplay = (iso: string): string => {
    const d = new Date(iso + 'T12:00:00');
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
};

const PickerChevron = () => <UpDownArrowsIcon size={22} color={lightColors.primary} />;

export type AppointmentFormSheetProps = {
    visible: boolean;
    /** Pre-populated appointment for edit mode; omit for add mode. */
    initial?: Appointment;
    onClose: () => void;
    onSave: (appointment: Appointment) => Promise<void>;
};

export const AppointmentFormSheet = ({
    visible,
    initial,
    onClose,
    onSave,
}: AppointmentFormSheetProps) => {
    const [name, setName] = useState(initial?.title ?? '');
    const [location, setLocation] = useState(initial?.location ?? '');
    const [date, setDate] = useState(
        initial?.date ? isoToLocalDateYmd(initial.date) : getTodayIsoDate(),
    );
    const [time, setTime] = useState<string | undefined>(
        initial?.date ? isoToLocalTimeHm(initial.date) : undefined,
    );
    const [details, setDetails] = useState(initial?.details ?? '');
    const [alertOption, setAlertOption] = useState<number | undefined>(initial?.alertOption);
    const [saving, setSaving] = useState(false);

    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);
    const [showAlertPicker, setShowAlertPicker] = useState(false);
    const [focusedField, setFocusedField] = useState<'name' | 'location' | 'details' | null>(null);

    useEffect(() => {
        if (visible) {
            setName(initial?.title ?? '');
            setLocation(initial?.location ?? '');
            setDate(initial?.date ? isoToLocalDateYmd(initial.date) : getTodayIsoDate());
            setTime(initial?.date ? isoToLocalTimeHm(initial.date) : undefined);
            setDetails(initial?.details ?? '');
            setAlertOption(initial?.alertOption);
            setShowDatePicker(false);
            setShowTimePicker(false);
            setShowAlertPicker(false);
            setFocusedField(null);
        }
    }, [visible, initial]);

    const alertLabel =
        alertOption != null
            ? (ALERT_OPTIONS.find((o) => o.value === alertOption)?.label ?? '')
            : '';

    // Alerts only make sense for upcoming appointments — hide when date/time is past.
    const appointmentIsPast = (() => {
        const iso = localDateTimeToIso(date, time);
        const t = new Date(iso).getTime();
        return Number.isNaN(t) || t < Date.now();
    })();

    return (
        <VerticalAnimatedOverlay visible={visible} onClose={onClose}>
            {({ close }) => {
                const handleSave = async () => {
                    if (!name.trim() || !time) return;
                    setSaving(true);
                    try {
                        // Convert local date + wall-clock time → proper ISO UTC (not `T…Z` on raw HH:mm).
                        const isoDateTime = localDateTimeToIso(date, time);
                        const isPast = new Date(isoDateTime).getTime() < Date.now();
                        const appointment: Appointment = {
                            id: initial?.id ?? Math.random().toString(36).slice(2),
                            title: name.trim(),
                            location: location.trim() || undefined,
                            details: details.trim() || undefined,
                            date: isoDateTime,
                            alertOption: isPast ? undefined : alertOption,
                            notificationId: initial?.notificationId,
                        };
                        await onSave(appointment);
                        close();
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
                                        setShowAlertPicker(false);
                                    }}
                                    onBlur={() => setFocusedField(null)}
                                />
                            </View>
                            <Text style={styles.counter}>
                                {name.length}/{NAME_MAX}
                            </Text>
                        </View>

                        {/* Location */}
                        <View style={styles.fieldGroup}>
                            <View
                                style={[
                                    styles.field,
                                    focusedField === 'location' && styles.fieldActive,
                                ]}
                            >
                                <TextInput
                                    style={styles.textInput}
                                    placeholder="Location (optional)"
                                    placeholderTextColor={lightColors.disabledColor}
                                    value={location}
                                    onChangeText={setLocation}
                                    onFocus={() => {
                                        setFocusedField('location');
                                        setShowDatePicker(false);
                                        setShowTimePicker(false);
                                        setShowAlertPicker(false);
                                    }}
                                    onBlur={() => setFocusedField(null)}
                                />
                            </View>
                        </View>

                        {/* Date */}
                        <View style={styles.fieldGroup}>
                            <Pressable
                                style={[styles.field, showDatePicker && styles.fieldActive]}
                                onPress={() => {
                                    setShowDatePicker((v) => !v);
                                    setShowTimePicker(false);
                                    setShowAlertPicker(false);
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
                                        allowPastDates
                                        onSelectDate={(dateString) => {
                                            setDate(dateString);
                                            setShowDatePicker(false);
                                        }}
                                    />
                                </View>
                            ) : null}
                        </View>

                        {/* Time */}
                        <View style={styles.fieldGroup}>
                            <Pressable
                                style={[styles.field, showTimePicker && styles.fieldActive]}
                                onPress={() => {
                                    setShowTimePicker((v) => !v);
                                    setShowDatePicker(false);
                                    setShowAlertPicker(false);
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
                                        {time ? formatTimeSlot(time) : getTranslation('Global-Reminders-Inputs_Time.2')}
                                    </Text>
                                    <PickerChevron />
                                </View>
                            </Pressable>
                            {showTimePicker ? (
                                <View style={styles.pickerPanel}>
                                    <TimePicker
                                        selectedDate={date}
                                        selectedTime={time}
                                        onSelect={(t) => {
                                            setTime(t);
                                            setShowTimePicker(false);
                                        }}
                                    />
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
                                    placeholder={getTranslation('Global-Appointments-Inputs_Details')}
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
                                        setShowAlertPicker(false);
                                    }}
                                    onBlur={() => setFocusedField(null)}
                                />
                            </View>
                            <Text style={styles.counter}>
                                {details.length}/{DETAILS_MAX}
                            </Text>
                        </View>

                        {/* Alert — only for upcoming appointments */}
                        {!appointmentIsPast ? (
                            <View style={styles.fieldGroup}>
                                <Pressable
                                    style={[styles.field, showAlertPicker && styles.fieldActive]}
                                    onPress={() => {
                                        setShowAlertPicker((v) => !v);
                                        setShowDatePicker(false);
                                        setShowTimePicker(false);
                                        setFocusedField(null);
                                    }}
                                >
                                    <View style={styles.pickerRow}>
                                        <Text
                                            style={[
                                                styles.fieldValue,
                                                alertOption == null && styles.placeholder,
                                            ]}
                                        >
                                            {alertOption != null
                                                ? alertLabel
                                                : getTranslation('Global-Appointments-Inputs_Alert.19')}
                                        </Text>
                                        <PickerChevron />
                                    </View>
                                </Pressable>
                                {showAlertPicker ? (
                                    <View style={styles.dropdownList}>
                                        <Pressable
                                            style={styles.dropdownItem}
                                            onPress={() => {
                                                setAlertOption(undefined);
                                                setShowAlertPicker(false);
                                            }}
                                        >
                                            <Text
                                                style={[
                                                    styles.dropdownItemText,
                                                    alertOption == null &&
                                                        styles.dropdownItemSelected,
                                                ]}
                                            >
                                                None
                                            </Text>
                                        </Pressable>
                                        {ALERT_OPTIONS.map((opt) => (
                                            <Pressable
                                                key={opt.value}
                                                style={styles.dropdownItem}
                                                onPress={() => {
                                                    setAlertOption(opt.value);
                                                    setShowAlertPicker(false);
                                                }}
                                            >
                                                <Text
                                                    style={[
                                                        styles.dropdownItemText,
                                                        alertOption === opt.value &&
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
                        ) : null}

                        <View style={styles.buttons}>
                            <Button
                                label="Save"
                                onPress={handleSave}
                                disabled={!name.trim() || !time || saving}
                                style={styles.btn}
                            />
                            <Button
                                label="Cancel"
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
