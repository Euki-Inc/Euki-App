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
import { FormSheetOverlay } from '@/src/components/appointments/FormSheetOverlay';
import { TimePicker, formatTimeSlot } from '@/src/components/appointments/TimePicker';
import { Button } from '@/src/components/design-system/Button';
import { useKeyboardHeight } from '@/src/hooks/useKeyboardHeight';
import { lightColors } from '@/src/theme/colors';
import type { Appointment } from '@/src/types/calendarItemTypes';
import { ALERT_OPTIONS } from '@/src/types/reminders';
import {
    getTodayIsoDate,
    isoToLocalDateYmd,
    isoToLocalTimeHm,
    localDateTimeToIso,
} from '@/src/utils/datesHelper';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
    Animated,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
    useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const SLIDE_DURATION_MS = 280;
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
    const insets = useSafeAreaInsets();
    const { height: windowHeight } = useWindowDimensions();
    const keyboardHeight = useKeyboardHeight();
    const sheetMaxHeight =
        keyboardHeight > 0
            ? Math.max(windowHeight - keyboardHeight - insets.top, 240)
            : windowHeight * 0.92;
    const sheetY = useRef(new Animated.Value(windowHeight)).current;
    const closingRef = useRef(false);
    const [presented, setPresented] = useState(false);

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
        }
    }, [visible, initial]);

    const animateIn = useCallback(() => {
        closingRef.current = false;
        sheetY.setValue(windowHeight);
        Animated.timing(sheetY, {
            toValue: 0,
            duration: SLIDE_DURATION_MS,
            useNativeDriver: true,
        }).start();
    }, [sheetY, windowHeight]);

    const animateOut = useCallback(
        (onFinished?: () => void) => {
            if (closingRef.current) return;
            closingRef.current = true;
            Animated.timing(sheetY, {
                toValue: windowHeight,
                duration: SLIDE_DURATION_MS,
                useNativeDriver: true,
            }).start(({ finished }) => {
                if (!finished) {
                    closingRef.current = false;
                    return;
                }
                onFinished?.();
                setPresented(false);
                closingRef.current = false;
            });
        },
        [sheetY, windowHeight],
    );

    useEffect(() => {
        if (visible) {
            setPresented(true);
            animateIn();
            return;
        }
        if (presented && !closingRef.current) animateOut(onClose);
    }, [visible]); // eslint-disable-line react-hooks/exhaustive-deps

    const handleClose = useCallback(() => animateOut(onClose), [animateOut, onClose]);

    const handleSave = useCallback(async () => {
        if (!name.trim()) return;
        setSaving(true);
        try {
            // Convert local date + wall-clock time → proper ISO UTC (not `T…Z` on raw HH:mm).
            const isoDateTime = localDateTimeToIso(date, time);
            const appointment: Appointment = {
                id: initial?.id ?? Math.random().toString(36).slice(2),
                title: name.trim(),
                location: location.trim() || undefined,
                details: details.trim() || undefined,
                date: isoDateTime,
                alertOption,
                notificationId: initial?.notificationId,
            };
            await onSave(appointment);
            animateOut(onClose);
        } finally {
            setSaving(false);
        }
    }, [name, location, details, date, time, alertOption, initial, onSave, animateOut, onClose]);

    const alertLabel =
        alertOption != null
            ? (ALERT_OPTIONS.find((o) => o.value === alertOption)?.label ?? '')
            : '';

    return (
        <FormSheetOverlay visible={presented} onRequestClose={handleClose}>
            <View
                style={[styles.sheetAvoider, { bottom: keyboardHeight }]}
                pointerEvents="box-none"
            >
                <Animated.View
                    style={[
                        styles.sheet,
                        {
                            maxHeight: sheetMaxHeight,
                            height: keyboardHeight > 0 ? sheetMaxHeight : undefined,
                            paddingBottom:
                                keyboardHeight > 0 ? 16 : Math.max(insets.bottom, 24),
                            transform: [{ translateY: sheetY }],
                        },
                    ]}
                >
                    <View style={styles.handle} />

                    <ScrollView
                        style={styles.scroll}
                        contentContainerStyle={styles.scrollContent}
                        keyboardShouldPersistTaps="handled"
                        keyboardDismissMode="interactive"
                        showsVerticalScrollIndicator={false}
                    >
                        {/* Name */}
                        <View style={styles.fieldGroup}>
                            <View style={styles.field}>
                                <TextInput
                                    style={styles.textInput}
                                    placeholder="Name"
                                    placeholderTextColor={lightColors.disabledColor}
                                    value={name}
                                    onChangeText={(t) => setName(t.slice(0, NAME_MAX))}
                                    maxLength={NAME_MAX}
                                />
                            </View>
                            <Text style={styles.counter}>
                                {name.length}/{NAME_MAX}
                            </Text>
                        </View>

                        {/* Location */}
                        <View style={styles.fieldGroup}>
                            <View style={styles.field}>
                                <TextInput
                                    style={styles.textInput}
                                    placeholder="Location (optional)"
                                    placeholderTextColor={lightColors.disabledColor}
                                    value={location}
                                    onChangeText={setLocation}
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
                                }}
                            >
                                <View style={styles.pickerRow}>
                                    <Text
                                        style={[
                                            styles.fieldValue,
                                            !time && styles.placeholder,
                                        ]}
                                    >
                                        {time ? formatTimeSlot(time) : 'Time'}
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
                            <View style={styles.field}>
                                <TextInput
                                    style={[styles.textInput, styles.textArea]}
                                    placeholder="Details (optional)"
                                    placeholderTextColor={lightColors.disabledColor}
                                    value={details}
                                    onChangeText={(t) => setDetails(t.slice(0, DETAILS_MAX))}
                                    maxLength={DETAILS_MAX}
                                    multiline
                                    textAlignVertical="top"
                                />
                            </View>
                            <Text style={styles.counter}>
                                {details.length}/{DETAILS_MAX}
                            </Text>
                        </View>

                        {/* Alert */}
                        <View style={styles.fieldGroup}>
                            <Pressable
                                style={[styles.field, showAlertPicker && styles.fieldActive]}
                                onPress={() => {
                                    setShowAlertPicker((v) => !v);
                                    setShowDatePicker(false);
                                    setShowTimePicker(false);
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
                                            : 'Alert (optional & discreet)'}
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
                                                alertOption == null && styles.dropdownItemSelected,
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

                        <View style={styles.buttons}>
                            <Button
                                label="Save"
                                onPress={handleSave}
                                disabled={!name.trim() || saving}
                                style={styles.btn}
                            />
                            <Button
                                label="Cancel"
                                variant="secondary"
                                onPress={handleClose}
                                style={styles.btn}
                            />
                        </View>
                    </ScrollView>
                </Animated.View>
            </View>
        </FormSheetOverlay>
    );
};
