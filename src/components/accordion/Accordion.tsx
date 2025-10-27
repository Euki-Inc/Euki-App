import { Text } from '@/src/components/CustomText';
import { Icon } from '@/src/components/Icons';
import { IconPaths } from '@/src/constants/iconPaths';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
// import { LocalizationContext } from '@/components/ui/Translations';
// import { getTranslation } from '@/utils/translations';
// import { AppRootShema } from '@/schemas/appRouterShemas';
import { HtmlRender } from '@/src/components/HtmlReader';
import { isBookmarkInStorage, toggleBookmarkInStorage } from '@/src/utils/bookmarksHelpers';

interface ExpandableItemProps {
    title: string;
    content: string | string[];
    isExpanded: boolean;
    onPress: () => void;
    formatContent: (text: string | string[]) => React.ReactNode;
    onLayout?: (event: any) => void;
    id?: string;
    isFirst?: boolean;
    isLast?: boolean;
    bookmarkData?: {
        title: string;
        description: string;
        route: keyof any;
        params?: Record<string, any>;
        expandedItemId?: string;
    };
}

const ExpandableItem = ({
    title,
    content,
    isExpanded,
    onPress,
    formatContent,
    onLayout,
    id,
    isFirst,
    isLast,
    bookmarkData,
}: ExpandableItemProps) => {
    //   const { translations } = useContext(LocalizationContext);
    const animatedHeight = useRef(new Animated.Value(0)).current;
    const viewRef = useRef<View>(null);
    const contentViewRef = useRef<View>(null);
    const BOOKMARKS_STORAGE_KEY = 'euki-bookmarks';
    const [isBookmarked, setIsBookmarked] = useState(false);

    useEffect(() => {
        Animated.timing(animatedHeight, {
            toValue: isExpanded ? 1 : 0,
            duration: 300,
            useNativeDriver: true,
        }).start();

        if (isExpanded && viewRef.current) {
            setTimeout(() => {
                if (viewRef.current) {
                    viewRef.current.measure((x, y, width, height, pageX, pageY) => {
                        if (onLayout) {
                            onLayout({
                                nativeEvent: {
                                    layout: { pageY },
                                },
                            });
                        }
                    });
                }
            }, 100);
        }
    }, [isExpanded]);

    const getTranslatedContent = () => {
        return content;
        // if (Array.isArray(content)) {
        //   return content.map(key => getTranslation(translations, ke
        //     y)).join('\n\n');
        // }
        // return getTranslation(translations, content);
    };

    useEffect(() => {
        const checkBookmark = async () => {
            if (!bookmarkData?.route) return;

            const exists = await isBookmarkInStorage({
                route: bookmarkData.route,
                params: bookmarkData.params,
                expandedItemId: id,
            });
            setIsBookmarked(exists);
        };
        checkBookmark();
    }, [bookmarkData]);

    const handleBookmarkToggle = async () => {
        if (!bookmarkData) {
            console.error('❌ No se puede guardar bookmark sin datosxxx', {
                title,
                bookmarkData,
            });
            return;
        }
        try {
            const bookmarkDataToSend = {
                title: title,
                description: content as string,
                route: bookmarkData.route,
                params: bookmarkData.params,
                expandedItemId: id,
            };
            const newIsBookmarked = await toggleBookmarkInStorage(bookmarkDataToSend, isBookmarked);
            setIsBookmarked(newIsBookmarked);
        } catch (error) {
            console.error('❌ Error al manejar bookmark:', error);
        }
    };

    return (
        <View ref={viewRef} style={styles.fullWidth}>
            <Pressable
                style={[
                    styles.item,
                    isExpanded && styles.itemExpanded,
                    isFirst && styles.firstItem,
                    isLast && styles.lastItem,
                ]}
                onPress={onPress}
            >
                <View style={styles.itemContent}>
                    <Text style={styles.itemTitle} numberOfLines={3}>
                        {title}
                        {/* {getTranslation(translations, title)} */}
                    </Text>
                </View>
                {isExpanded ? (
                    <Pressable
                        style={styles.bookmarkButton}
                        hitSlop={8}
                        onPress={handleBookmarkToggle}
                    >
                        <Icon
                            path={isBookmarked ? IconPaths.bookmarkFilled : IconPaths.bookmark}
                            size={24}
                            color={isBookmarked ? '#614FC2' : '#614FC2'}
                            fill={isBookmarked ? '#614FC2' : 'none'}
                            strokeWidth={isBookmarked ? 0 : 2}
                        />
                    </Pressable>
                ) : (
                    <Icon path={IconPaths.down} size={20} color="#4A3880" />
                )}
            </Pressable>
            {isExpanded && content && (
                <Animated.View
                    ref={contentViewRef}
                    style={[
                        styles.expandedContent,
                        {
                            opacity: animatedHeight,
                            transform: [
                                {
                                    translateY: animatedHeight.interpolate({
                                        inputRange: [0, 1],
                                        outputRange: [50, 0],
                                    }),
                                },
                            ],
                        },
                    ]}
                >
                    <HtmlRender htmlText={getTranslatedContent() as string} />
                </Animated.View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    fullWidth: {
        width: '100%',
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        minHeight: 72,
        borderTopWidth: 0.4,
        borderTopColor: '#000000',
        borderBottomWidth: 0.4,
        borderBottomColor: '#000000',
        backgroundColor: '#fff',
        width: '100%',
    },
    itemExpanded: {
        borderBottomWidth: 0,
    },
    firstItem: {
        borderTopWidth: 0.4,
        borderTopColor: '#000000',
    },
    lastItem: {
        borderBottomWidth: 0,
    },
    itemContent: {
        flex: 1,
        justifyContent: 'center',
    },
    itemTitle: {
        fontFamily: 'SFProText-Medium',
        fontWeight: '500',
        fontSize: 16,
        lineHeight: 24,
        color: '#45359D',
        marginRight: 16,
    },
    bookmarkButton: {
        padding: 4,
    },
    expandedContent: {
        padding: 16,
        backgroundColor: '#fff',
        borderBottomWidth: 0.4,
        borderBottomColor: '#000000',
        width: '100%',
    },
});

export default ExpandableItem;
