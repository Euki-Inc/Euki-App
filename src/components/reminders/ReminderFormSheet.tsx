/**
 * ReminderFormSheet
 *
 * Bottom-sheet slide-up overlay for creating or editing a Reminder.
 * Fields: Name (50 chars), Date, Time (optional), Repeat (optional), Details (200 chars).
 * Visual style matches AppointmentFormSheet / Figma: purple-bordered inputs,
 * even field gaps, counters outside the border, dual-chevron pickers.
 */
import { UpDownArrowsIcon } from '@/src/assets/images/svg/UpDownArrowsIcon';
import { FormMonthCalendar } from '@/src/components/appointments/FormMonthCalendar';
import { FormSheetOverlay } from '@/src/components/appointments/FormSheetOverlay';
import { TimePicker, formatTimeSlot } from '@/src/components/appointments/TimePicker';
import { Button } from '@/src/components/design-system/Button';
import { useKeyboardHeight } from '@/src/hooks/useKeyboardHeight';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import type { Reminder } from '@/src/types/reminders';
import { REPEAT_OPTIONS } from '@/src/types/reminders';
import { getTodayIsoDate } from '@/src/utils/datesHelper';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
    Animated,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TextStyle,
    View,
    useWindowDimensions,
} from 'react-native';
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
    const [date, setDate] = useState(initial?.date ?? getTodayIsoDate());
    const [time, setTime] = useState<string | undefined>(initial?.time);
    const [repeat, setRepeat] = useState<Reminder['repeat']>(initial?.repeat ?? 'none');
    const [details, setDetails] = useState(initial?.details ?? '');
    const [saving, setSaving] = useState(false);

    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);
    const [showRepeatPicker, setShowRepeatPicker] = useState(false);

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

                        {/* Date */}
                        <View style={styles.fieldGroup}>
                            <Pressable
                                style={[styles.field, showDatePicker && styles.fieldActive]}
                                onPress={() => {
                                    setShowDatePicker((v) => !v);
                                    setShowTimePicker(false);
                                    setShowRepeatPicker(false);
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

                        {/* Time (optional) */}
                        <View style={styles.fieldGroup}>
                            <Pressable
                                style={[styles.field, showTimePicker && styles.fieldActive]}
                                onPress={() => {
                                    setShowTimePicker((v) => !v);
                                    setShowDatePicker(false);
                                    setShowRepeatPicker(false);
                                }}
                            >
                                <View style={styles.pickerRow}>
                                    <Text
                                        style={[
                                            styles.fieldValue,
                                            !time && styles.placeholder,
                                        ]}
                                    >
                                        {time ? formatTimeSlot(time) : 'Time (optional)'}
                                    </Text>
                                    <PickerChevron />
                                </View>
                            </Pressable>
                            {showTimePicker ? (
                                <View style={styles.pickerPanel}>
                                    <TimePicker
                                        selectedDate={date}
                                        selectedTime={time}
                                        filterPastTimes
                                        onSelect={(t) => {
                                            setTime(t);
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
                                }}
                            >
                                <View style={styles.pickerRow}>
                                    <Text
                                        style={[
                                            styles.fieldValue,
                                            repeat === 'none' && styles.placeholder,
                                        ]}
                                    >
                                        {repeat !== 'none' ? repeatLabel : 'Repeat (optional)'}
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
                                            None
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

const styles = StyleSheet.create({
    sheetAvoider: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
    },
    sheet: {
        backgroundColor: lightColors.white,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingTop: 10,
        width: '100%',
        pointerEvents: 'auto',
    },
    handle: {
        alignSelf: 'center',
        width: 36,
        height: 4,
        borderRadius: 2,
        backgroundColor: lightColors.gray,
        marginBottom: 20,
    },
    scroll: {
        flexGrow: 1,
        flexShrink: 1,
    },
    scrollContent: {
        paddingHorizontal: 24,
        paddingBottom: 8,
        gap: 20,
    },
    fieldGroup: {
        position: 'relative',
    },
    field: {
        borderWidth: 1.5,
        borderColor: lightColors.primary,
        borderRadius: 6,
        backgroundColor: lightColors.white,
        minHeight: 48,
        justifyContent: 'center',
        overflow: 'visible',
    },
    fieldActive: {
        borderColor: lightColors.primaryDarker,
    },
    textInput: {
        fontSize: fontSize.md,
        // Avoid explicit lineHeight on TextInput — it clips descenders on iOS.
        fontFamily: fontFamily.regular,
        fontWeight: fontWeight.regular as TextStyle['fontWeight'],
        color: lightColors.black,
        paddingHorizontal: 14,
        paddingTop: 14,
        paddingBottom: 14,
        margin: 0,
        includeFontPadding: false,
    },
    textArea: {
        minHeight: 96,
        paddingTop: 14,
        paddingBottom: 14,
    },
    pickerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 14,
        paddingVertical: 14,
        minHeight: 48,
    },
    fieldValue: {
        flex: 1,
        fontSize: fontSize.md,
        lineHeight: lineHeight.md,
        fontFamily: fontFamily.regular,
        fontWeight: fontWeight.regular as TextStyle['fontWeight'],
        color: lightColors.black,
        paddingRight: 8,
    },
    placeholder: {
        color: lightColors.disabledColor,
    },
    /** Sits in the gap below the field so it doesn't affect field-to-field spacing. */
    counter: {
        position: 'absolute',
        right: 0,
        top: '100%',
        marginTop: 2,
        fontSize: fontSize.xs,
        lineHeight: lineHeight.xs,
        fontFamily: fontFamily.regular,
        color: lightColors.disabledColor,
        textAlign: 'right',
        zIndex: 1,
    },
    pickerPanel: {
        marginTop: 8,
        borderWidth: 1,
        borderColor: lightColors.primaryLighter,
        borderRadius: 6,
        overflow: 'hidden',
    },
    dropdownList: {
        marginTop: 8,
        borderWidth: 1,
        borderColor: lightColors.primary,
        borderRadius: 6,
        overflow: 'hidden',
    },
    dropdownItem: {
        paddingHorizontal: 14,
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
        gap: 12,
        alignItems: 'center',
    },
    btn: {
        // Same fixed width for Save and Cancel so both pills match.
        width: 220,
        margin: 0,
        alignSelf: 'center',
        paddingHorizontal: 24,
    },
});
