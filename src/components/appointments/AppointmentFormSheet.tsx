/**
 * AppointmentFormSheet
 *
 * Bottom-sheet slide-up overlay for creating or editing an Appointment.
 * Fields: Name (50 chars), Location, Date (calendar picker), Time (30-min slots),
 *         Details (200 chars), Alert option.
 *
 * Follows the same Animated.timing pattern as CalendarDayViewModal.
 */
import { TimePicker, formatTimeSlot } from '@/src/components/appointments/TimePicker';
import { Button } from '@/src/components/design-system/Button';
import { calendarTheme } from '@/src/components/calendar/CalendarList.styles';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import { ALERT_OPTIONS } from '@/src/types/reminders';
import type { Appointment } from '@/src/types/calendarItemTypes';
import { getTodayIsoDate } from '@/src/utils/datesHelper';
import React, {
    useCallback,
    useEffect,
    useRef,
    useState,
} from 'react';
import {
    Animated,
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TextStyle,
    View,
    useWindowDimensions,
} from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const SLIDE_DURATION_MS = 280;
const NAME_MAX = 50;
const DETAILS_MAX = 200;

/** Format "YYYY-MM-DD" to "Fri, Feb 13" display string. */
const formatDateDisplay = (iso: string): string => {
    const d = new Date(iso + 'T12:00:00');
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
};

export type AppointmentFormSheetProps = {
    visible: boolean;
    /** Pre-populated appointment for edit mode; omit for add mode. */
    initial?: Appointment;
    onClose: () => void;
    onSave: (appointment: Appointment) => Promise<void>;
};

export const AppointmentFormSheet: React.FC<AppointmentFormSheetProps> = ({
    visible,
    initial,
    onClose,
    onSave,
}) => {
    const insets = useSafeAreaInsets();
    const { height: windowHeight } = useWindowDimensions();
    const sheetY = useRef(new Animated.Value(windowHeight)).current;
    const closingRef = useRef(false);
    const [presented, setPresented] = useState(false);

    // Form state
    const [name, setName] = useState(initial?.title ?? '');
    const [location, setLocation] = useState(initial?.location ?? '');
    const [date, setDate] = useState(initial?.date?.slice(0, 10) ?? getTodayIsoDate());
    const [time, setTime] = useState<string | undefined>(
        initial?.date ? initial.date.slice(11, 16) : undefined,
    );
    const [details, setDetails] = useState(initial?.details ?? '');
    const [alertOption, setAlertOption] = useState<number | undefined>(initial?.alertOption);
    const [saving, setSaving] = useState(false);

    // Expander state
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);
    const [showAlertPicker, setShowAlertPicker] = useState(false);

    // Reset form when opened
    useEffect(() => {
        if (visible) {
            setName(initial?.title ?? '');
            setLocation(initial?.location ?? '');
            setDate(initial?.date?.slice(0, 10) ?? getTodayIsoDate());
            setTime(initial?.date ? initial.date.slice(11, 16) : undefined);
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
                if (!finished) { closingRef.current = false; return; }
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
            // Build ISO date-time: combine date + time (or midnight)
            const timePart = time ? `T${time}:00.000Z` : 'T00:00:00.000Z';
            const isoDateTime = `${date}${timePart}`;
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

    const markedDates = {
        [date]: { selected: true, selectedColor: lightColors.primary },
    };

    return (
        <Modal visible={presented} transparent animationType="none" onRequestClose={handleClose}>
            <KeyboardAvoidingView
                style={styles.root}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <Pressable style={styles.backdrop} onPress={handleClose} />
                <Animated.View
                    style={[
                        styles.sheet,
                        {
                            paddingBottom: Math.max(insets.bottom, 16),
                            transform: [{ translateY: sheetY }],
                        },
                    ]}
                >
                    {/* Drag handle */}
                    <View style={styles.handle} />

                    <ScrollView
                        style={styles.scroll}
                        contentContainerStyle={styles.scrollContent}
                        keyboardShouldPersistTaps="handled"
                        showsVerticalScrollIndicator={false}
                    >
                        {/* Name */}
                        <View style={styles.fieldWrap}>
                            <TextInput
                                style={styles.textInput}
                                placeholder="Name"
                                placeholderTextColor={lightColors.gray2}
                                value={name}
                                onChangeText={(t) => setName(t.slice(0, NAME_MAX))}
                                maxLength={NAME_MAX}
                            />
                            <Text style={styles.counter}>{name.length}/{NAME_MAX}</Text>
                        </View>

                        {/* Location */}
                        <View style={styles.fieldWrap}>
                            <TextInput
                                style={styles.textInput}
                                placeholder="Location (optional)"
                                placeholderTextColor={lightColors.gray2}
                                value={location}
                                onChangeText={setLocation}
                            />
                        </View>

                        {/* Date picker */}
                        <Pressable
                            style={[styles.fieldWrap, showDatePicker && styles.fieldWrapActive]}
                            onPress={() => {
                                setShowDatePicker((v) => !v);
                                setShowTimePicker(false);
                                setShowAlertPicker(false);
                            }}
                        >
                            <Text style={styles.fieldText}>{formatDateDisplay(date)}</Text>
                            <Text style={styles.chevron}>⌃⌄</Text>
                        </Pressable>
                        {showDatePicker && (
                            <Calendar
                                minDate={getTodayIsoDate()}
                                onDayPress={(day) => {
                                    setDate(day.dateString);
                                    setShowDatePicker(false);
                                    // Clear time if switching to today (some slots may no longer be valid)
                                    if (day.dateString === getTodayIsoDate()) setTime(undefined);
                                }}
                                markedDates={markedDates}
                                theme={calendarTheme}
                                hideExtraDays
                            />
                        )}

                        {/* Time picker */}
                        <Pressable
                            style={[styles.fieldWrap, showTimePicker && styles.fieldWrapActive]}
                            onPress={() => {
                                setShowTimePicker((v) => !v);
                                setShowDatePicker(false);
                                setShowAlertPicker(false);
                            }}
                        >
                            <Text style={[styles.fieldText, !time && styles.placeholder]}>
                                {time ? formatTimeSlot(time) : 'Time'}
                            </Text>
                            <Text style={styles.chevron}>⌃⌄</Text>
                        </Pressable>
                        {showTimePicker && (
                            <TimePicker
                                selectedDate={date}
                                selectedTime={time}
                                onSelect={(t) => {
                                    setTime(t);
                                    setShowTimePicker(false);
                                }}
                            />
                        )}

                        {/* Details */}
                        <View style={styles.fieldWrap}>
                            <TextInput
                                style={[styles.textInput, styles.textArea]}
                                placeholder="Details (optional)"
                                placeholderTextColor={lightColors.gray2}
                                value={details}
                                onChangeText={(t) => setDetails(t.slice(0, DETAILS_MAX))}
                                maxLength={DETAILS_MAX}
                                multiline
                                numberOfLines={3}
                                textAlignVertical="top"
                            />
                            <Text style={styles.counter}>{details.length}/{DETAILS_MAX}</Text>
                        </View>

                        {/* Alert picker */}
                        <Pressable
                            style={[styles.fieldWrap, showAlertPicker && styles.fieldWrapActive]}
                            onPress={() => {
                                setShowAlertPicker((v) => !v);
                                setShowDatePicker(false);
                                setShowTimePicker(false);
                            }}
                        >
                            <Text style={[styles.fieldText, alertOption == null && styles.placeholder]}>
                                {alertOption != null ? alertLabel : 'Alert (optional & discreet)'}
                            </Text>
                            <Text style={styles.chevron}>⌃⌄</Text>
                        </Pressable>
                        {showAlertPicker && (
                            <View style={styles.dropdownList}>
                                <Pressable
                                    style={styles.dropdownItem}
                                    onPress={() => { setAlertOption(undefined); setShowAlertPicker(false); }}
                                >
                                    <Text style={[styles.dropdownItemText, alertOption == null && styles.dropdownItemSelected]}>None</Text>
                                </Pressable>
                                {ALERT_OPTIONS.map((opt) => (
                                    <Pressable
                                        key={opt.value}
                                        style={styles.dropdownItem}
                                        onPress={() => { setAlertOption(opt.value); setShowAlertPicker(false); }}
                                    >
                                        <Text style={[styles.dropdownItemText, alertOption === opt.value && styles.dropdownItemSelected]}>
                                            {opt.label}
                                        </Text>
                                    </Pressable>
                                ))}
                            </View>
                        )}

                        {/* Buttons */}
                        <View style={styles.buttons}>
                            <Button
                                label="Save"
                                onPress={handleSave}
                                disabled={!name.trim() || saving}
                                style={styles.saveBtn}
                            />
                            <Button
                                label="Cancel"
                                variant="secondary"
                                onPress={handleClose}
                                style={styles.cancelBtn}
                            />
                        </View>
                    </ScrollView>
                </Animated.View>
            </KeyboardAvoidingView>
        </Modal>
    );
};

const styles = StyleSheet.create({
    root: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    backdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.4)',
    },
    sheet: {
        backgroundColor: lightColors.white,
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        maxHeight: '90%',
        paddingTop: 12,
    },
    handle: {
        alignSelf: 'center',
        width: 40,
        height: 4,
        borderRadius: 2,
        backgroundColor: lightColors.gray,
        marginBottom: 16,
    },
    scroll: {
        flexShrink: 1,
    },
    scrollContent: {
        paddingHorizontal: 16,
        paddingBottom: 8,
    },
    fieldWrap: {
        borderWidth: 1,
        borderColor: lightColors.primaryLighter,
        borderRadius: 8,
        marginBottom: 12,
        overflow: 'hidden',
    },
    fieldWrapActive: {
        borderColor: lightColors.primary,
    },
    textInput: {
        fontSize: fontSize.md,
        fontFamily: fontFamily.regular,
        color: lightColors.black,
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    textArea: {
        minHeight: 80,
        paddingTop: 12,
    },
    fieldText: {
        fontSize: fontSize.md,
        fontFamily: fontFamily.regular,
        fontWeight: fontWeight.regular as TextStyle['fontWeight'],
        color: lightColors.black,
        paddingHorizontal: 16,
        paddingVertical: 12,
        flex: 1,
    },
    placeholder: {
        color: lightColors.gray2,
    },
    chevron: {
        position: 'absolute',
        right: 12,
        top: 10,
        fontSize: 14,
        color: lightColors.primary,
    },
    counter: {
        fontSize: fontSize.xs,
        color: lightColors.gray2,
        textAlign: 'right',
        paddingRight: 12,
        paddingBottom: 4,
    },
    dropdownList: {
        borderWidth: 1,
        borderColor: lightColors.primaryLighter,
        borderRadius: 8,
        marginBottom: 12,
        overflow: 'hidden',
    },
    dropdownItem: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: lightColors.primaryLighter,
    },
    dropdownItemText: {
        fontSize: fontSize.md,
        fontFamily: fontFamily.regular,
        color: lightColors.black,
    },
    dropdownItemSelected: {
        color: lightColors.primary,
        fontWeight: fontWeight.semibold as TextStyle['fontWeight'],
        fontFamily: fontFamily.semibold,
    },
    buttons: {
        marginTop: 8,
    },
    saveBtn: {
        width: '100%',
        marginBottom: 8,
    },
    cancelBtn: {
        width: '100%',
    },
});
