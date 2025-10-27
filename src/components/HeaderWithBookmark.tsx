import { Icon } from '@/src/components/Icons';
import Colors from '@/src/components/styles/colors';
import { IconPaths } from '@/src/constants/iconPaths';
import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import { Text } from './CustomText';
// import { getTranslation } from '@/utils/translations';
// import { LocalizationContext } from './Translations';
// import { AppRootShema } from '@/schemas/appRouterShemas';
import { isBookmarkInStorage, toggleBookmarkInStorage } from '@/src/utils/bookmarksHelpers';

const BACKGROUND_COLOR = Platform.OS === 'ios' ? '#ffffff' : 'black';
const BOOKMARKS_STORAGE_KEY = 'euki-bookmarks';

interface HeaderWithBookmarkProps {
    title: string;
    bookmarkData?: {
        title: string;
        description: string;
        route: keyof any;
        params?: Record<string, any>;
        fromBookmark?: boolean;
    };
    onBookmarkPress?: (isBookmarked: boolean) => void;
    hideBackButton?: boolean;
    showDoneInstead?: boolean;
    onDonePress?: () => void;
    hideBookmarkButton?: boolean;
    centerTitle?: string;
    fromSurvey?: boolean;
    fromSearch?: boolean;
}

export const HeaderWithBookmark: React.FC<HeaderWithBookmarkProps> = ({
    title,
    bookmarkData,
    onBookmarkPress,
    hideBackButton = false,
    showDoneInstead = false,
    onDonePress,
    hideBookmarkButton = false,
    centerTitle,
    fromSurvey,
    fromSearch,
}) => {
    const navigation = useNavigation();
    //   const { translations } = useContext(LocalizationContext);
    const [isBookmarked, setIsBookmarked] = useState(false);

    useEffect(() => {
        const checkBookmark = async () => {
            if (!bookmarkData?.route) return;

            const exists = await isBookmarkInStorage({
                route: bookmarkData.route,
                params: bookmarkData.params,
            });
            setIsBookmarked(exists);
        };
        checkBookmark();
    }, [bookmarkData]);

    const handleBookmarkToggle = async () => {
        if (!bookmarkData) {
            console.error('❌ No se puede guardar bookmark sin datos', {
                title,
                bookmarkData,
            });
            return;
        }
        try {
            const newIsBookmarked = await toggleBookmarkInStorage(bookmarkData, isBookmarked, true);
            setIsBookmarked(newIsBookmarked);
            if (onBookmarkPress) {
                onBookmarkPress(newIsBookmarked);
            }
        } catch (error) {
            console.error('❌ Error al manejar bookmark:', error);
        }
    };

    const handleDonePress = () => {
        if (onDonePress) {
            onDonePress();
        } else {
            navigation.goBack();
        }
    };

    return (
        <>
            <View style={Platform.OS === 'ios' ? styles.headerIos : styles.headerAndroid}>
                <View style={[styles.headerLeft, !centerTitle && { flex: 2 }]}>
                    {!hideBackButton && (
                        <Pressable
                            onPress={() => navigation.goBack()}
                            style={styles.backButton}
                            hitSlop={8}
                        >
                            <Icon path={IconPaths.back} size={28} color={Colors.light.primary} />
                        </Pressable>
                    )}
                    <Pressable
                        onPress={hideBackButton ? undefined : () => navigation.goBack()}
                        style={[
                            styles.headerTitle,
                            hideBackButton && styles.headerTitleWithoutBack,
                            !centerTitle && styles.headerTitleFullWidth,
                            !centerTitle && { marginRight: 0 },
                        ]}
                    >
                        <Text style={styles.titleText} numberOfLines={1} ellipsizeMode="tail">
                            {fromSurvey ? 'Quiz' : fromSearch ? 'Back' : title}
                        </Text>
                    </Pressable>
                </View>

                <View style={styles.headerCenter}>
                    {centerTitle && (
                        <Text
                            numberOfLines={1}
                            ellipsizeMode="tail"
                            style={styles.titleTextCentered}
                        >
                            {centerTitle}
                        </Text>
                    )}
                </View>

                <View style={[styles.headerRight, !centerTitle && { flex: 0.5 }]}>
                    {!hideBookmarkButton &&
                        (showDoneInstead ? (
                            <Pressable
                                style={styles.doneButton}
                                hitSlop={8}
                                onPress={handleDonePress}
                            >
                                <Text style={styles.doneText}>DONE</Text>
                            </Pressable>
                        ) : (
                            <Pressable
                                style={styles.bookmarkButton}
                                hitSlop={8}
                                onPress={handleBookmarkToggle}
                            >
                                <Icon
                                    path={
                                        isBookmarked ? IconPaths.bookmarkFilled : IconPaths.bookmark
                                    }
                                    width={28}
                                    height={24}
                                    color={'#614FC2'}
                                    fill={isBookmarked ? '#614FC2' : 'none'}
                                    strokeWidth={isBookmarked ? 0 : 2}
                                />
                            </Pressable>
                        ))}
                </View>
            </View>
        </>
    );
};

const styles = StyleSheet.create({
    headerIos: {
        height: 45,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#f3f6f6',
        borderBottomWidth: 1,
        borderBottomColor: '#000000',
        paddingBottom: 10,
    },
    headerAndroid: {
        height: 60,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#f3f6f6',
        borderBottomWidth: 0.2,
        borderBottomColor: '#000000',
        paddingTop: Platform.OS === 'android' ? 10 : 0,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        gap: 8,
    },
    headerTitle: {
        marginBottom: 5,
        fontSize: 17,
        fontFamily: 'System',
        color: '#000000',
        flex: 1,
        marginRight: 16,
        marginLeft: -10,
        minWidth: 0,
    },
    headerTitleWithoutBack: {
        marginLeft: 16,
    },
    headerTitleFullWidth: {
        flex: 1,
        maxWidth: '100%',
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 5,
    },
    bookmarkButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    doneButton: {
        paddingHorizontal: 16,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    doneText: {
        color: Colors.light.primary,
        fontSize: 14,
        fontWeight: '500',
    },
    titleText: {
        fontFamily: 'SFProText-Regular',
        fontWeight: '500',
        lineHeight: 24,
        fontSize: 16,
        color: '#000000',
        flexShrink: 1,
    },
    headerCenter: {
        flex: 2,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        left: 0,
        right: 0,
        top: Platform.OS === 'android' ? 10 : 0,
        bottom: 0,
        zIndex: -1,
    },
    titleTextCentered: {
        fontFamily: 'SFProText-Regular',
        fontWeight: '500',
        lineHeight: 24,
        fontSize: 16,
        color: '#000000',
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        justifyContent: 'flex-end',
    },
});
