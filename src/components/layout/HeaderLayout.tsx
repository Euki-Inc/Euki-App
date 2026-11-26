import { AppointmentIcon } from '@/src/assets/images/svg/AppointmentIcon';
import { BackButtonIcon } from '@/src/assets/images/svg/BackButtonIcon';
import { ReminderIcon } from '@/src/assets/images/svg/ReminderIcon';
import { Text } from '@/src/components/CustomText';
import { lightColors } from '@/src/theme/colors';
import { fontSize, lineHeight } from '@/src/theme/fonts';
import { spacing } from '@/src/theme/spacing';
import { router } from 'expo-router';
import { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export type HeaderLayoutProps = {
    title: string;
    children: ReactNode;
    backButton?: boolean;
    reminderButton?: boolean;
    appointmentButton?: boolean;
    onBackPress?: () => void;
    onReminderPress?: () => void;
    onAppointmentPress?: () => void;
};

/** Taller than the title line box so Inter glyphs aren’t clipped on small devices. */
const HEADER_BAR_HEIGHT = spacing['4xl'];

/**
 * Screen shell with a top bar: optional back (left), centered title, reminder + appointment (right).
 * Spacing and type scale follow the Track / Home header spec (16px screen padding, 30px title line, 12px between actions).
 */
export const HeaderLayout = ({
    title,
    children,
    backButton = false,
    reminderButton = false,
    appointmentButton = false,
    onBackPress,
    onReminderPress,
    onAppointmentPress,
}: HeaderLayoutProps) => {
    const insets = useSafeAreaInsets();

    const hasRightActions = reminderButton || appointmentButton;

    const handleBack = onBackPress ?? (() => router.back());
    const handleReminder = onReminderPress ?? (() => router.push('/reminders'));
    const handleAppointment = onAppointmentPress ?? (() => router.push('/appointments'));

    return (
        <View style={[styles.root, { paddingTop: insets.top }]}>
            <View style={styles.inner}>
                <View style={styles.headerBar}>
                    <View style={styles.leftAnchor}>
                        {backButton ? (
                            <Pressable onPress={handleBack} hitSlop={8} accessibilityRole="button">
                                <BackButtonIcon size={28} />
                            </Pressable>
                        ) : null}
                    </View>

                    <View style={styles.titleLayer} pointerEvents="none">
                        <Text
                            size={fontSize.xl}
                            lineHeight={lineHeight.xlTight}
                            weight="600"
                            fontVariant="medium"
                            color={lightColors.black}
                            style={styles.title}
                            numberOfLines={1}
                            ellipsizeMode="tail"
                        >
                            {title}
                        </Text>
                    </View>

                    <View style={styles.rightAnchor}>
                        {hasRightActions ? (
                            <View style={styles.rightActions}>
                                {appointmentButton ? (
                                    <Pressable
                                        onPress={handleAppointment}
                                        hitSlop={8}
                                        accessibilityRole="button"
                                    >
                                        <AppointmentIcon size={24} />
                                    </Pressable>
                                ) : null}
                                {reminderButton ? (
                                    <Pressable
                                        onPress={handleReminder}
                                        hitSlop={8}
                                        accessibilityRole="button"
                                    >
                                        <ReminderIcon size={24} />
                                    </Pressable>
                                ) : null}
                            </View>
                        ) : null}
                    </View>
                </View>

                <View style={styles.content}>{children}</View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: lightColors.white,
    },
    inner: {
        flex: 1,
        gap: spacing.md - 2,
    },
    headerBar: {
        position: 'relative',
        height: HEADER_BAR_HEIGHT,
        justifyContent: 'center',
        alignSelf: 'stretch',
        marginBottom: spacing.lg,
        backgroundColor: lightColors.white,
        overflow: 'visible',
    },
    leftAnchor: {
        position: 'absolute',
        left: spacing.lg,
        top: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'flex-start',
        zIndex: 1,
    },
    titleLayer: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: spacing['4xl'] + spacing.lg,
        overflow: 'visible',
    },
    title: {
        textAlign: 'center',
        width: '100%',
        includeFontPadding: false,
        textAlignVertical: 'center',
    },
    rightAnchor: {
        position: 'absolute',
        right: spacing.lg,
        top: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'flex-end',
        zIndex: 1,
    },
    rightActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.lg,
    },
    content: {
        flex: 1,
        backgroundColor: lightColors.white,
    },
});
