/**
 * ReminderFormSheet
 *
 * Bottom-sheet slide-up overlay for creating or editing a Reminder.
 * Fields: Name (50 chars), Date (calendar picker), Time (optional),
 *         Repeat (optional), Details (200 chars).
 *
 * Follows the same Animated.timing pattern as CalendarDayViewModal.
 */
import { TimePicker, formatTimeSlot } from '@/src/components/appointments/TimePicker';
import { Button } from '@/src/components/design-system/Button';
import { calendarTheme } from '@/src/components/calendar/CalendarList.styles';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import type { Reminder } from '@/src/types/reminders';
import { REPEAT_OPTIONS } from '@/src/types/reminders';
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

/** Format "YYYY-MM-DD" to display string, showing "Today, Feb 13" when today. */
const formatDateDisplay = (iso: string): string => {
    const today = getTodayIsoDate();
    const d = new Date(iso + 'T12:00:00');
    const formatted = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    if (iso === today) return `Today, ${formatted}`;
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
};

export type ReminderFormSheetProps = {
    visible: boolean;
    /** Pre-populated reminder for edit mode; omit for add mode. */
    initial?: Reminder;
    onClose: () => void;
    onSave: (reminder: Reminder) => Promise<void>;
};

export const ReminderFormSheet: React.FC<ReminderFormSheetProps> = ({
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
    const [date, setDate] = useState(initial?.date ?? getTodayIsoDate());
    const [time, setTime] = useState<string | undefined>(initial?.time);
    const [repeat, setRepeat] = useState<Reminder['repeat']>(initial?.repeat ?? 'none');
    const [details, setDetails] = useState(initial?.details ?? '');
    const [saving, setSaving] = useState(false);

    // Expander state
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);
    const [showRepeatPicker, setShowRepeatPicker] = useState(false);

    // Reset form when opened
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
            animateOut(onClose);
        } finally {
            setSaving(false);
        }
    }, [name, details, date, time, repeat, initial, onSave, animateOut, onClose]);

    const repeatLabel =
        repeat !== 'none'
            ? (REPEAT_OPTIONS.find((o) => o.value === repeat)?.label ?? '')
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

                        {/* Date picker */}
                        <Pressable
                            style={[styles.fieldWrap, showDatePicker && styles.fieldWrapActive]}
                            onPress={() => {
                                setShowDatePicker((v) => !v);
                                setShowTimePicker(false);
                                setShowRepeatPicker(false);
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
                                    if (day.dateString === getTodayIsoDate()) setTime(undefined);
                                }}
                                markedDates={markedDates}
                                theme={calendarTheme}
                                hideExtraDays
                            />
                        )}

                        {/* Time picker (optional) */}
                        <Pressable
                            style={[styles.fieldWrap, showTimePicker && styles.fieldWrapActive]}
                            onPress={() => {
                                setShowTimePicker((v) => !v);
                                setShowDatePicker(false);
                                setShowRepeatPicker(false);
                            }}
                        >
                            <Text style={[styles.fieldText, !time && styles.placeholder]}>
                                {time ? formatTimeSlot(time) : 'Time (optional)'}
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

                        {/* Repeat picker (optional) */}
                        <Pressable
                            style={[styles.fieldWrap, showRepeatPicker && styles.fieldWrapActive]}
                            onPress={() => {
                                setShowRepeatPicker((v) => !v);
                                setShowDatePicker(false);
                                setShowTimePicker(false);
                            }}
                        >
                            <Text style={[styles.fieldText, repeat === 'none' && styles.placeholder]}>
                                {repeat !== 'none' ? repeatLabel : 'Repeat (optional)'}
                            </Text>
                            <Text style={styles.chevron}>⌃⌄</Text>
                        </Pressable>
                        {showRepeatPicker && (
                            <View style={styles.dropdownList}>
                                <Pressable
                                    style={styles.dropdownItem}
                                    onPress={() => { setRepeat('none'); setShowRepeatPicker(false); }}
                                >
                                    <Text style={[styles.dropdownItemText, repeat === 'none' && styles.dropdownItemSelected]}>None</Text>
                                </Pressable>
                                {REPEAT_OPTIONS.map((opt) => (
                                    <Pressable
                                        key={opt.value}
                                        style={styles.dropdownItem}
                                        onPress={() => { setRepeat(opt.value); setShowRepeatPicker(false); }}
                                    >
                                        <Text style={[styles.dropdownItemText, repeat === opt.value && styles.dropdownItemSelected]}>
                                            {opt.label}
                                        </Text>
                                    </Pressable>
                                ))}
                            </View>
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
                                numberOfLines={4}
                                textAlignVertical="top"
                            />
                            <Text style={styles.counter}>{details.length}/{DETAILS_MAX}</Text>
                        </View>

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
        minHeight: 96,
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
