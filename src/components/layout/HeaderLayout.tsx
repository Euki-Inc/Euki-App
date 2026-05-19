import { Text } from '@/src/components/CustomText';
import { AppointmentIcon } from '@/src/components/icons/AppointmentIcon';
import { BackButtonIcon } from '@/src/components/icons/BackButtonIcon';
import { ReminderIcon } from '@/src/components/icons/ReminderIcon';
import Colors from '@/src/components/styles/colors';
import { lightColors } from '@/src/theme/colors';
import { router } from 'expo-router';
import React, { ReactNode } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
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

/**
 * Screen shell with a top bar: optional back (left), centered title, reminder + appointment (right).
 * Spacing and type scale follow the Track / Home header spec (16px screen padding, 30px title line, 12px between actions).
 */
export const HeaderLayout: React.FC<HeaderLayoutProps> = ({
    title,
    children,
    backButton = false,
    reminderButton = false,
    appointmentButton = false,
    onBackPress,
    onReminderPress,
    onAppointmentPress,
}) => {
    const insets = useSafeAreaInsets();

    const hasRightActions = reminderButton || appointmentButton;

    const handleBack = onBackPress ?? (() => router.back());

    return (
        <View style={[styles.root, { paddingTop: Platform.OS === 'android' ? 10 : 0 }]}>
            <View style={styles.inner}>
                <View style={[styles.headerBar]}>
                    <View style={styles.leftAnchor}>
                        {backButton ? (
                            <Pressable onPress={handleBack} hitSlop={8} accessibilityRole="button">
                                <BackButtonIcon size={24} />
                            </Pressable>
                        ) : null}
                    </View>

                    <View style={styles.titleLayer} pointerEvents="none">
                        <Text
                            size={24}
                            lineHeight={30}
                            weight="600"
                            fontVariant="medium"
                            color={Colors.black}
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
                                {reminderButton ? (
                                    <Pressable
                                        onPress={onAppointmentPress}
                                        hitSlop={8}
                                        accessibilityRole="button"
                                    >
                                        <AppointmentIcon size={24} />
                                    </Pressable>
                                ) : null}
                                {appointmentButton ? (
                                    <Pressable
                                        onPress={onReminderPress}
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

const HEADER_MIN_HEIGHT = 30;

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: lightColors.white,
    },
    inner: {
        flex: 1,
        // paddingHorizontal: 16,
        gap: 10,
    },
    headerBar: {
        position: 'relative',
        minHeight: HEADER_MIN_HEIGHT,
        justifyContent: 'center',
        alignSelf: 'stretch',
        paddingTop: 0,
        paddingBottom: 12,
        backgroundColor: lightColors.white,
    },
    leftAnchor: {
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'flex-start',
        zIndex: 1,
        paddingLeft: 4,
        paddingRight: 4,
    },
    titleLayer: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 120,
        marginBottom: 0,
        backgroundColor: lightColors.white,
    },
    title: {
        textAlign: 'center',
        width: '100%',
    },
    rightAnchor: {
        position: 'absolute',
        right: 0,
        top: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'flex-end',
        zIndex: 1,
        paddingLeft: 4,
        paddingRight: 4,
    },
    rightActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingRight: 16,
    },
    content: {
        flex: 1,
        backgroundColor: lightColors.white,
    },
});
