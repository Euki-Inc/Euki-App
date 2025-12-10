import { ShapeIcon } from '@/src/assets/images/svg/ShapeIcon';
import { Button } from '@/src/components/button';
import { Icon } from '@/src/components/Icons';
import Colors from '@/src/components/styles/colors';
import { IconPaths } from '@/src/constants/iconPaths';
import * as en from '@/src/lib/lang/en.json';
import * as es from '@/src/lib/lang/es.json';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { I18n } from 'i18n-js';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    Image,
    LayoutAnimation,
    Modal,
    NativeScrollEvent,
    NativeSyntheticEvent,
    PanResponder,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    UIManager,
    View,
} from 'react-native';

const MENU_ITEMS_KEY = 'euky-menu-items';

interface MenuItem {
    id: number;
    title: string;
    imageUrl: any;
    color: string;
    isVisible: boolean;
    order: number;
    position?: Animated.ValueXY;
    route?: string;
    routeParams?: any;
    content?: string;
}

//TODO: Why are these functions here? Should they be in a separate file?
async function loadMenuItemsFromStorage() {
    try {
        const stored = await AsyncStorage.getItem(MENU_ITEMS_KEY);
        if (stored) {
            const parsed = JSON.parse(stored);
            if (Array.isArray(parsed)) {
                return parsed;
            }
        }
    } catch (e) {}
    return null;
}

async function saveMenuItemsToStorage(items: MenuItem[]) {
    try {
        await AsyncStorage.setItem(MENU_ITEMS_KEY, JSON.stringify(items));
    } catch (e) {}
}

//TODO: refactor... needs to be dynamic
function restoreImageUrl(item: MenuItem): MenuItem {
    switch (item.id) {
        case 1:
            return { ...item, imageUrl: require('@/src/assets/images/menstruacionIcon.png') };
        case 2:
            return { ...item, imageUrl: require('@/src/assets/images/abortionIcon.png') };
        case 3:
            return { ...item, imageUrl: require('@/src/assets/images/contraceptionIcon.png') };
        case 4:
            return { ...item, imageUrl: require('@/src/assets/images/stisIcon.png') };
        case 5:
            return { ...item, imageUrl: require('@/src/assets/images/sexualityIcon.png') };
        case 6:
            return { ...item, imageUrl: require('@/src/assets/images/pregnancyIcon.png') };
        case 7:
            return { ...item, imageUrl: require('@/src/assets/images/miscarriageIcon.png') };
        default:
            return item;
    }
}

interface GestureState {
    dx: number;
    dy: number;
}

interface Position {
    x: number;
    y: number;
}

interface Positions {
    [key: number]: Position;
}

//Main Info Screen - shows the list of categories
export default function InfoScreen() {
    //TODO: Implement custom header with only search bar
    //TODO: Replace console logs with actual Expo navigation to pages
    // const navigation = useNavigation<NativeStackNavigationProp<AppRootShema>>();
    // const { translations } = useContext(LocalizationContext);
    const router = useRouter();

    const [isEditMode, setIsEditMode] = useState(false);
    const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [draggingIndex, setDraggingIndex] = useState<number | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [draggedId, setDraggedId] = useState<number | null>(null);
    const [draggedCardLayout, setDraggedCardLayout] = useState<Position | null>(null);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [positions, setPositions] = useState<Positions>({});
    const scrollViewRef = useRef<ScrollView>(null);
    const scrollY = useRef(new Animated.Value(0)).current;
    const itemRefs = useRef<View[]>([]);
    const gridRefs = useRef<View[]>([]);
    const pan = useRef(new Animated.ValueXY()).current;
    const isInitializedRef = useRef(false);
    const menuItemsRef = useRef<MenuItem[]>([]);
    const isLoadingRef = useRef(true);
    const scrollEnabled = useRef(true);
    const [autoScrolling, setAutoScrolling] = useState(false);
    const autoScrollTimer = useRef<NodeJS.Timeout | null>(null);
    const [scrollOffset, setScrollOffset] = useState(0);
    const cardHeight = 205;
    const scrollThreshold = 60;
    const [autoScrollSpeed, setAutoScrollSpeed] = useState(0);
    const [autoScrollDirection, setAutoScrollDirection] = useState<'up' | 'down' | null>(null);
    const autoScrollInterval = useRef<NodeJS.Timeout | null>(null);
    const lastCollisionCheck = useRef<number | null>(null);
    const [accumulatedOffset, setAccumulatedOffset] = useState({ x: 0, y: 0 });
    const [clonedCard, setClonedCard] = useState<{
        index: number;
        position: { x: number; y: number };
        size: { width: number; height: number };
        touchOffset: { x: number; y: number };
    } | null>(null);
    const [isEditNameModalVisible, setIsEditNameModalVisible] = useState(false);
    const [selectedCardForEdit, setSelectedCardForEdit] = useState<MenuItem | null>(null);
    const [newCardName, setNewCardName] = useState('');
    const [gestureStartTime, setGestureStartTime] = useState<number | null>(null);
    const [hasLongPressed, setHasLongPressed] = useState(false);
    const MIN_GESTURE_TIME = 50;
    const i18n = new I18n({ en, es });

    const validateAndCorrectPositions = useCallback(() => {
        setMenuItems((prevItems) => {
            const visibleItems = prevItems.filter((item) => item.isVisible);
            const hiddenItems = prevItems.filter((item) => !item.isVisible);

            const isOrderSequential = visibleItems.every((item, index) => item.order === index + 1);

            if (!isOrderSequential) {
                const correctedVisibleItems = visibleItems.map((item, index) => ({
                    ...item,
                    order: index + 1,
                }));

                const correctedHiddenItems = hiddenItems.map((item, index) => ({
                    ...item,
                    order: correctedVisibleItems.length + index + 1,
                }));

                const result = [...correctedVisibleItems, ...correctedHiddenItems];
                return result;
            } else {
                return prevItems;
            }
        });
    }, []);

    const clearDragState = useCallback(() => {
        setGestureStartTime(null);
        setIsDragging(false);
        setDraggingIndex(null);
        setClonedCard(null);
        setAutoScrollDirection(null);
        setAutoScrollSpeed(0);

        if (autoScrollInterval.current) {
            clearInterval(autoScrollInterval.current);
            autoScrollInterval.current = null;
        }

        if (Platform.OS === 'android') {
            setIsDragging(false);
            setDraggingIndex(null);
            setClonedCard(null);

            setTimeout(() => {
                setMenuItems((prev) => [...prev]);
            }, 100);
        }
    }, []);

    const clearAllDragState = useCallback(() => {
        clearDragState();
        setHasLongPressed(false);
    }, [clearDragState]);

    const layout = useMemo(() => {
        const MARGIN = 12;
        const CARDS_PER_ROW = 2;
        const screenWidth = Dimensions.get('window').width;
        const cardWidth = (screenWidth - MARGIN * (CARDS_PER_ROW + 1)) / CARDS_PER_ROW;
        return { MARGIN, CARDS_PER_ROW, screenWidth, cardWidth };
    }, []);

    useEffect(() => {
        menuItemsRef.current = menuItems;
    }, [menuItems]);

    useEffect(() => {
        isLoadingRef.current = isLoading;
    }, [isLoading]);

    const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        setScrollOffset(event.nativeEvent.contentOffset.y);
    };

    const handleAutoScroll = useCallback(() => {
        if (!scrollViewRef.current || !isDragging || !autoScrollDirection) return;

        const SCROLL_SPEED = 5;
        const newOffset =
            autoScrollDirection === 'up'
                ? Math.max(0, scrollOffset - SCROLL_SPEED)
                : scrollOffset + SCROLL_SPEED;

        scrollViewRef.current.scrollTo({ y: newOffset, animated: false });
        setScrollOffset(newOffset);

        if (clonedCard) {
            setClonedCard((prev) => ({
                ...prev!,
                position: {
                    x: prev!.position.x,
                    y:
                        autoScrollDirection === 'up'
                            ? prev!.position.y - SCROLL_SPEED
                            : prev!.position.y + SCROLL_SPEED,
                },
            }));
        }
    }, [isDragging, autoScrollDirection, scrollOffset, clonedCard]);

    useEffect(() => {
        if (autoScrollDirection) {
            // autoScrollInterval.current = setInterval(handleAutoScroll, 16);
        } else if (autoScrollInterval.current) {
            clearInterval(autoScrollInterval.current);
        }

        return () => {
            if (autoScrollInterval.current) {
                clearInterval(autoScrollInterval.current);
            }
        };
    }, [autoScrollDirection, handleAutoScroll]);

    const handleManualScroll = useCallback(() => {
        if (!scrollViewRef.current || !isDragging || autoScrollSpeed === 0) return;

        const newOffset = Math.max(0, scrollOffset + autoScrollSpeed);
        scrollViewRef.current.scrollTo({ y: newOffset, animated: false });
        setScrollOffset(newOffset);

        if (clonedCard) {
            setClonedCard((prev) => ({
                ...prev!,
                position: {
                    x: prev!.position.x,
                    y: prev!.position.y - autoScrollSpeed,
                },
            }));
        }
    }, [isDragging, autoScrollSpeed, scrollOffset, clonedCard]);

    useEffect(() => {
        if (autoScrollSpeed !== 0) {
            autoScrollInterval.current = setInterval(handleManualScroll, 16);
        } else if (autoScrollInterval.current) {
            clearInterval(autoScrollInterval.current);
        }

        return () => {
            if (autoScrollInterval.current) {
                clearInterval(autoScrollInterval.current);
            }
        };
    }, [autoScrollSpeed, handleManualScroll]);

    const panResponder = useMemo(
        () =>
            PanResponder.create({
                onStartShouldSetPanResponder: () => false,
                onMoveShouldSetPanResponder: (evt, gestureState) => {
                    const { dx, dy } = gestureState;
                    const moveThreshold = Platform.OS === 'android' ? 25 : 5;
                    return Math.abs(dx) > moveThreshold || Math.abs(dy) > moveThreshold;
                },
                onPanResponderTerminationRequest: () => false,
                onPanResponderGrant: (evt, gestureState) => {
                    console.log(
                        '🎯 PanResponder Grant - hasLongPressed:',
                        hasLongPressed,
                        'isDragging:',
                        isDragging
                    );
                    setGestureStartTime(Date.now());
                    if (isLoading || menuItems.length === 0) return;

                    if (!hasLongPressed) {
                        console.log('❌ Drag bloqueado - no se hizo long press');
                        return;
                    }

                    console.log('✅ Drag permitido - long press detectado');

                    const { pageX, pageY } = evt.nativeEvent;

                    gridRefs.current.forEach((ref, index) => {
                        if (!ref) return;

                        const item = menuItems[index];
                        if (!item?.isVisible) return;

                        ref.measureInWindow((x, y, width, height) => {
                            const isInBounds =
                                pageX >= x &&
                                pageX <= x + width &&
                                pageY >= y &&
                                pageY <= y + height;

                            if (isInBounds) {
                                setDraggingIndex(index);
                                setIsDragging(true);

                                const finalY = Platform.OS === 'ios' ? y - 58 : y;

                                const touchOffsetX = pageX - x;
                                const touchOffsetY = pageY - finalY;

                                setClonedCard({
                                    index,
                                    position: {
                                        x,
                                        y: finalY,
                                    },
                                    size: { width, height },
                                    touchOffset: { x: touchOffsetX, y: touchOffsetY },
                                });
                            }
                        });
                    });
                },
                onPanResponderMove: (evt, gestureState) => {
                    if (isDragging && draggingIndex !== null && clonedCard) {
                        const { moveX, moveY } = gestureState;

                        const newPosition = {
                            x: moveX - clonedCard.touchOffset.x,
                            y: moveY - clonedCard.touchOffset.y,
                        };

                        setClonedCard((prev) => ({
                            ...prev!,
                            position: newPosition,
                        }));
                    }

                    if (gestureStartTime && Date.now() - gestureStartTime < MIN_GESTURE_TIME) {
                        return;
                    }

                    if (
                        !isDragging ||
                        draggingIndex === null ||
                        !scrollViewRef.current ||
                        !clonedCard
                    )
                        return;

                    const { moveX, moveY } = gestureState;

                    if (moveY < scrollThreshold) {
                        const newScrollOffset = Math.max(0, scrollOffset - 15);
                        scrollViewRef.current.scrollTo({ y: newScrollOffset, animated: false });
                        setScrollOffset(newScrollOffset);

                        if (clonedCard) {
                            setClonedCard((prev) => ({
                                ...prev!,
                                position: {
                                    x: prev!.position.x,
                                    y: prev!.position.y - 15,
                                },
                            }));
                        }
                    } else if (moveY > Dimensions.get('window').height - scrollThreshold) {
                        const newScrollOffset = scrollOffset + 15;
                        scrollViewRef.current.scrollTo({ y: newScrollOffset, animated: false });
                        setScrollOffset(newScrollOffset);

                        if (clonedCard) {
                            setClonedCard((prev) => ({
                                ...prev!,
                                position: {
                                    x: prev!.position.x,
                                    y: prev!.position.y + 15,
                                },
                            }));
                        }
                    }

                    if (
                        !lastCollisionCheck.current ||
                        Date.now() - lastCollisionCheck.current > 100
                    ) {
                        gridRefs.current.forEach((ref, index) => {
                            if (!ref || index === draggingIndex) return;

                            const item = menuItems[index];
                            if (!item?.isVisible) return;

                            ref.measureInWindow((x, y, width, height) => {
                                const centerX = moveX;
                                const centerY = moveY;

                                const OVERLAP_THRESHOLD = Platform.OS === 'android' ? 0.25 : 0.3;

                                const isOverlapping =
                                    centerX >= x + width * OVERLAP_THRESHOLD &&
                                    centerX <= x + width - width * OVERLAP_THRESHOLD &&
                                    centerY >= y + height * OVERLAP_THRESHOLD &&
                                    centerY <= y + height - height * OVERLAP_THRESHOLD;

                                if (isOverlapping && index !== draggingIndex) {
                                    if (Platform.OS === 'android') {
                                        console.log(
                                            '🎯 inzone - Android:',
                                            draggingIndex,
                                            '->',
                                            index,
                                            'center:',
                                            centerX.toFixed(1),
                                            centerY.toFixed(1),
                                            'card:',
                                            x.toFixed(1),
                                            y.toFixed(1)
                                        );
                                    } else {
                                        console.log(
                                            '🎯 Colisión detectada:',
                                            draggingIndex,
                                            '->',
                                            index
                                        );
                                    }

                                    LayoutAnimation.configureNext({
                                        duration: 300,
                                        update: {
                                            type: LayoutAnimation.Types.easeInEaseOut,
                                            property: LayoutAnimation.Properties.scaleXY,
                                        },
                                    });

                                    setMenuItems((prev) => {
                                        const newItems = [...prev];

                                        const draggingItem = newItems[draggingIndex];

                                        if (draggingItem) {
                                            newItems.splice(draggingIndex, 1);

                                            newItems.splice(index, 0, draggingItem);

                                            newItems.forEach((item, idx) => {
                                                item.order = idx + 1;
                                            });

                                            console.log(
                                                '🔄 Reordenando array:',
                                                draggingIndex,
                                                '->',
                                                index
                                            );
                                        }

                                        return newItems;
                                    });

                                    setDraggingIndex(index);
                                    lastCollisionCheck.current = Date.now();
                                }
                            });
                        });

                        lastCollisionCheck.current = Date.now();
                    }
                },
                onPanResponderRelease: () => {
                    clearAllDragState();

                    setTimeout(() => {
                        validateAndCorrectPositions();
                    }, 100);
                },
                onPanResponderTerminate: () => {
                    clearAllDragState();
                },
            }),
        [isDragging, draggingIndex, menuItems, isLoading, clonedCard]
    );

    useEffect(() => {
        const initializeItems = async () => {
            if (isInitializedRef.current) return;

            try {
                const loaded = await loadMenuItemsFromStorage();

                if (loaded) {
                    const restoredItems = loaded.map(restoreImageUrl);
                    setMenuItems(restoredItems);
                    setIsLoading(false);
                } else {
                    const defaultItems = [
                        {
                            id: 1,
                            title: i18n.t('menstruation'),
                            imageUrl: require('@/src/assets/images/menstruacionIcon.png'),
                            color: '#FF6347',
                            isVisible: true,
                            order: 1,
                        },
                        {
                            id: 2,
                            title: i18n.t('abortion'),
                            imageUrl: require('@/src/assets/images/abortionIcon.png'),
                            color: '#90EE90',
                            isVisible: true,
                            order: 2,
                        },
                        {
                            id: 3,
                            title: i18n.t('contraception'),
                            imageUrl: require('@/src/assets/images/contraceptionIcon.png'),
                            color: '#4682B4',
                            isVisible: true,
                            order: 3,
                        },
                        {
                            id: 4,
                            title: i18n.t('stis'),
                            imageUrl: require('@/src/assets/images/stisIcon.png'),
                            color: '#32CD32',
                            isVisible: true,
                            order: 4,
                        },
                        {
                            id: 5,
                            title: i18n.t('sexuality'),
                            imageUrl: require('@/src/assets/images/sexualityIcon.png'),
                            color: '#FFD700',
                            isVisible: true,
                            order: 5,
                        },
                        {
                            id: 6,
                            title: i18n.t('pregnancy_options'),
                            imageUrl: require('@/src/assets/images/pregnancyIcon.png'),
                            color: '#1E90FF',
                            isVisible: true,
                            order: 6,
                        },
                        {
                            id: 7,
                            title: i18n.t('miscarriage'),
                            imageUrl: require('@/src/assets/images/miscarriageIcon.png'),
                            color: '#32CD32',
                            isVisible: true,
                            order: 7,
                        },
                    ];
                    setMenuItems(defaultItems);
                    setIsLoading(false);
                }

                isInitializedRef.current = true;
            } catch (error) {
                setIsLoading(false);
            }
        };

        initializeItems();
    }, []);

    //TODO: Implement translations
    // useFocusEffect(
    //   React.useCallback(() => {
    //     if (menuItems.length === 0) return;
    //     const defaultTitles = getDefaultTitles(translations);
    //     setMenuItems(prevItems =>
    //       prevItems.map(item => {
    //         if (Object.keys(defaultTitles).includes(item.id.toString())) {
    //           const newTitle = defaultTitles[item.id as keyof typeof defaultTitles];
    //           if (
    //             item.title === undefined ||
    //             Object.values(getDefaultTitles(translations)).includes(item.title)
    //           ) {
    //             return { ...item, title: newTitle };
    //           }
    //         }
    //         return item;
    //       })
    //     );
    //   }, [translations])
    // );

    useEffect(() => {
        if (menuItems.length > 0) {
            const initialPositions: Positions = {};
            menuItems.forEach((_, index) => {
                initialPositions[index] = { x: 0, y: 0 };
            });
            setPositions(initialPositions);
        }
    }, [menuItems]);

    const getIndexFromYPosition = (y: number): number => {
        const itemHeight = 205;
        const scrollOffset = (scrollY as any)._value;
        const touchY = y - scrollOffset;
        const index = Math.floor(touchY / itemHeight);
        return index >= 0 && index < menuItems.length ? index : -1;
    };

    const swapItems = (fromIndex: number, toIndex: number) => {
        const newItems = [...menuItems];
        const item = newItems[fromIndex];
        newItems.splice(fromIndex, 1);
        newItems.splice(toIndex, 0, item);

        newItems.forEach((item, index) => {
            item.order = index + 1;
        });

        setMenuItems(newItems);
    };

    const toggleItemVisibility = (itemId: number) => {
        LayoutAnimation.configureNext({
            duration: 600,
            create: {
                type: LayoutAnimation.Types.easeInEaseOut,
                property: LayoutAnimation.Properties.opacity,
            },
            update: {
                type: LayoutAnimation.Types.easeInEaseOut,
            },
            delete: {
                type: LayoutAnimation.Types.easeInEaseOut,
                property: LayoutAnimation.Properties.opacity,
            },
        });

        setMenuItems((prevItems) => {
            const items = [...prevItems];
            const itemIndex = items.findIndex((item) => item.id === itemId);
            const item = items[itemIndex];

            if (item.isVisible) {
                const maxOrder = Math.max(...items.map((i) => i.order));
                items[itemIndex] = {
                    ...item,
                    isVisible: false,
                    order: maxOrder + 1,
                };
            } else {
                const visibleItems = items.filter((i) => i.isVisible);
                const maxVisibleOrder =
                    visibleItems.length > 0 ? Math.max(...visibleItems.map((i) => i.order)) : 0;

                items[itemIndex] = {
                    ...item,
                    isVisible: true,
                    order: maxVisibleOrder + 1,
                };
            }

            return items.sort((a, b) => a.order - b.order);
        });
    };

    const handleEditButtonPress = () => {
        if (isEditMode) {
            saveMenuItemsToStorage(menuItems);
        }
        setIsEditMode(!isEditMode);
    };

    useEffect(() => {
        if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
            UIManager.setLayoutAnimationEnabledExperimental(true);
        }
    }, []);

    const handleCardPress = (itemId: number) => {
        console.log('🎯 Card Press - Edit Mode:', isEditMode, 'Item ID:', itemId);

        if (isEditMode) {
            const cardToEdit = menuItems.find((item) => item.id === itemId);
            console.log('📝 Card to Edit:', cardToEdit);

            if (cardToEdit) {
                console.log('✨ Setting up modal with:', {
                    title: cardToEdit.title,
                    id: cardToEdit.id,
                });
                setSelectedCardForEdit(cardToEdit);
                setNewCardName(cardToEdit.title);
                setIsEditNameModalVisible(true);
                console.log('🔓 Modal should be visible now');
            }
            return;
        }
        if (itemId === 1) {
            console.log('Navigating to Menstruation');
            router.push('/(tabs)/info/[categories]/menstruation');
        } else if (itemId === 2) {
            console.log('Navigating to Abortion');
            router.push('/(tabs)/info/[categories]/abortion');
        } else if (itemId === 3) {
            console.log('Navigating to Contraception');
            router.push('/(tabs)/info/[categories]/contraception');
        } else if (itemId === 4) {
            console.log('Navigating to STIs');
            router.push('/(tabs)/info/[categories]/stis');
        } else if (itemId === 5) {
            console.log('Navigating to Sexuality');
            router.push('/(tabs)/info/[categories]/sexuality');
        }
    };

    const handleSaveNewName = () => {
        console.log('💾 Saving new name:', {
            cardId: selectedCardForEdit?.id,
            newName: newCardName,
        });

        if (selectedCardForEdit && newCardName.trim()) {
            setMenuItems((prevItems) => {
                const updatedItems = prevItems.map((item) =>
                    item.id === selectedCardForEdit.id
                        ? { ...item, title: newCardName.trim() }
                        : item
                );

                saveMenuItemsToStorage(updatedItems)
                    .then(() => console.log('✅ Cambios guardados en storage'))
                    .catch((error) => console.error('❌ Error guardando en storage:', error));

                return updatedItems;
            });

            setIsEditNameModalVisible(false);
            setSelectedCardForEdit(null);
            setNewCardName('');
            console.log('✅ Name updated successfully');
        }
    };

    const handleFavoritesPress = () => {
        console.log('Navigating to BookMarks screen');
        // navigation.navigate('Bookmarks');
    };

    return (
        <>
            <View style={styles.mainContainer}>
                <View style={Platform.OS === 'ios' ? styles.appBarIOS : styles.appBarAndroid}>
                    <View style={styles.logo}></View>
                    <Pressable
                        onPress={() => console.log('Navigating to Info Section Search Page')}
                        hitSlop={10}
                    >
                        <ShapeIcon />
                    </Pressable>
                </View>
                <ScrollView
                    ref={scrollViewRef}
                    scrollEventThrottle={16}
                    onScroll={handleScroll}
                    scrollEnabled={!isDragging}
                    bounces={false}
                    alwaysBounceVertical={false}
                    overScrollMode="never"
                    bouncesZoom={false}
                    scrollsToTop={false}
                    showsVerticalScrollIndicator={false}
                    nestedScrollEnabled={false}
                >
                    <View style={[styles.gridContainer, { padding: layout.MARGIN }]}>
                        {(() => {
                            const sortedItems = menuItems
                                .filter((item) => isEditMode || item.isVisible)
                                .sort((a, b) => a.order - b.order);

                            return sortedItems.map((item, index) => {
                                const isBeingDragged = index === draggingIndex;

                                return (
                                    <Animated.View
                                        key={item.id}
                                        ref={(ref) => {
                                            gridRefs.current[index] = ref as View;
                                        }}
                                        style={[
                                            styles.gridItem,
                                            {
                                                backgroundColor: 'white',
                                                opacity: isBeingDragged && isDragging ? 0 : 1,
                                                transform: [],
                                                zIndex: isBeingDragged ? 0 : 1,
                                                elevation: isBeingDragged ? 0 : 3,
                                            },
                                        ]}
                                        {...(isEditMode ? panResponder.panHandlers : {})}
                                    >
                                        <Pressable
                                            style={styles.pressableContent}
                                            onPress={() => {
                                                console.log('🔥 Pressable pressed', {
                                                    isEditMode,
                                                    itemId: item.id,
                                                    title: item.title,
                                                });
                                                if (isEditMode) {
                                                    console.log(
                                                        '📝 Edit mode active, showing modal'
                                                    );
                                                    const cardToEdit = menuItems.find(
                                                        (i) => i.id === item.id
                                                    );
                                                    if (cardToEdit) {
                                                        setSelectedCardForEdit(cardToEdit);
                                                        setNewCardName(cardToEdit.title);
                                                        setIsEditNameModalVisible(true);
                                                    }
                                                } else {
                                                    handleCardPress(item.id);
                                                }
                                            }}
                                            onLongPress={(evt) => {
                                                console.log(
                                                    '⏱️ Long press detected - INICIANDO DRAG'
                                                );

                                                setHasLongPressed(true);
                                                setIsEditMode(true);

                                                const { pageX, pageY } = evt.nativeEvent;

                                                setTimeout(() => {
                                                    gridRefs.current.forEach((ref, index) => {
                                                        if (!ref) return;

                                                        const item = menuItems[index];
                                                        if (!item?.isVisible) return;

                                                        ref.measureInWindow(
                                                            (x, y, width, height) => {
                                                                const isInBounds =
                                                                    pageX >= x &&
                                                                    pageX <= x + width &&
                                                                    pageY >= y &&
                                                                    pageY <= y + height;

                                                                if (isInBounds) {
                                                                    console.log(
                                                                        '🎯 Card encontrada para drag:',
                                                                        index
                                                                    );
                                                                    setDraggingIndex(index);
                                                                    setIsDragging(true);

                                                                    const touchOffsetX = pageX - x;
                                                                    const touchOffsetY = pageY - y;

                                                                    setClonedCard({
                                                                        index,
                                                                        position: {
                                                                            x,
                                                                            y:
                                                                                Platform.OS ===
                                                                                'ios'
                                                                                    ? y - 58
                                                                                    : y,
                                                                        },
                                                                        size: { width, height },
                                                                        touchOffset: {
                                                                            x: touchOffsetX,
                                                                            y: touchOffsetY,
                                                                        },
                                                                    });
                                                                }
                                                            }
                                                        );
                                                    });
                                                }, 50);
                                            }}
                                            onTouchEnd={() => {
                                                if (isDragging) {
                                                    clearDragState();
                                                }
                                            }}
                                            delayLongPress={200}
                                        >
                                            {isEditMode && (
                                                <Pressable
                                                    style={[
                                                        styles.visibilityToggle,
                                                        {
                                                            backgroundColor: item.isVisible
                                                                ? '#D6B9FF'
                                                                : '#B5FABC',
                                                        },
                                                    ]}
                                                    onPress={(e) => {
                                                        e.stopPropagation();
                                                        toggleItemVisibility(item.id);
                                                    }}
                                                >
                                                    {item.isVisible ? (
                                                        <Image
                                                            source={require('@/src/assets/images/x.png')}
                                                            style={{ width: 28, height: 28 }}
                                                            resizeMode="contain"
                                                        />
                                                    ) : (
                                                        <Image
                                                            source={require('@/src/assets/images/plus.png')}
                                                            style={{ width: 28, height: 28 }}
                                                            resizeMode="contain"
                                                        />
                                                    )}
                                                </Pressable>
                                            )}
                                            <Image source={item.imageUrl} style={styles.icon} />
                                            <Text style={styles.itemTitle}>{item.title}</Text>
                                        </Pressable>
                                    </Animated.View>
                                );
                            });
                        })()}
                    </View>
                    <Pressable style={styles.favoritesContainer} onPress={handleFavoritesPress}>
                        <Icon
                            path={IconPaths.bookmark}
                            width={28}
                            height={24}
                            color={'#614FC2'}
                            fill={'none'}
                            strokeWidth={2}
                        />
                        <Text style={styles.favoritesText}>Bookmarks</Text>
                    </Pressable>
                    <View style={styles.buttonContainer}>
                        <Button
                            style={styles.button}
                            onPress={handleEditButtonPress}
                            color="primaryInverse"
                        >
                            <Text style={{ color: Colors.light.primary }}>
                                {isEditMode ? 'DONE' : 'EDIT DISPLAY'}
                            </Text>
                        </Button>
                    </View>
                </ScrollView>

                {/* Clon de la tarjeta arrastrada */}
                {clonedCard && draggingIndex !== null && (
                    <Animated.View
                        style={[
                            styles.gridItem,
                            {
                                position: 'absolute',
                                left: clonedCard.position.x,
                                top: clonedCard.position.y,
                                width: clonedCard.size.width,
                                height: clonedCard.size.height,
                                backgroundColor: 'white',
                                zIndex: 1000,
                                elevation: 5,
                                shadowColor: '#000',
                                shadowOffset: { width: 0, height: 2 },
                                shadowOpacity: 0.25,
                                shadowRadius: 3.84,
                                margin: 0,
                                padding: 20,
                            },
                        ]}
                    >
                        <Pressable
                            style={[styles.pressableContent, { width: '100%', height: '100%' }]}
                        >
                            <Image source={menuItems[draggingIndex].imageUrl} style={styles.icon} />
                            <Text style={styles.itemTitle}>{menuItems[draggingIndex].title}</Text>
                        </Pressable>
                    </Animated.View>
                )}
            </View>

            {/* Modal para editar nombre */}
            <Modal
                visible={isEditNameModalVisible}
                transparent
                animationType="fade"
                onRequestClose={() => {
                    setIsEditNameModalVisible(false);
                }}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Change Name</Text>
                        <TextInput
                            style={styles.input}
                            value={newCardName}
                            onChangeText={setNewCardName}
                            autoFocus
                        />
                        <View style={styles.modalButtons}>
                            <Pressable
                                style={[styles.modalButton, styles.cancelButton]}
                                onPress={() => {
                                    setIsEditNameModalVisible(false);
                                    setSelectedCardForEdit(null);
                                    setNewCardName('');
                                }}
                            >
                                <Text style={[styles.buttonText, styles.cancelButtonText]}>
                                    Cancel
                                </Text>
                            </Pressable>
                            <Pressable
                                style={[styles.modalButton, styles.okButton]}
                                onPress={handleSaveNewName}
                            >
                                <Text style={[styles.buttonText, styles.okButtonText]}>OK</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            </Modal>
        </>
    );
}

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: '#f0f6f5',
    },
    appBarIOS: {
        marginTop: 60,
        paddingTop: 5,
        height: 35,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 10,
        backgroundColor: '#f1f7f6',
        elevation: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#000000',
    },
    appBarAndroid: {
        paddingTop: 5,
        height: 50,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 10,
        backgroundColor: '#f1f7f6',
        elevation: 8,
        borderBottomWidth: 0.75,
        borderBottomColor: '#000000',
    },
    logo: {
        width: 80,
        height: 40,
        resizeMode: 'contain',
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    gridItem: {
        width: '48%',
        height: 205,
        marginBottom: 12,
        borderRadius: 5,
        padding: 20,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
    },
    icon: {
        width: 120,
        height: 120,
        resizeMode: 'cover',
        borderRadius: 50,
        marginBottom: 12,
    },
    itemTitle: {
        fontSize: 16,
        fontFamily: 'SFProText-Medium',
        fontWeight: '500',
        lineHeight: 20,
        textAlign: 'center',
        marginTop: 10,
        color: '#45359D',
    },
    favoritesContainer: {
        height: 80,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        backgroundColor: '#ffffff',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        marginHorizontal: 12,
        paddingLeft: 16,
    },
    favoritesIcon: {
        width: 34,
        height: 34,
        marginRight: 8,
    },
    favoritesText: {
        fontFamily: 'SFProText-Medium',
        fontWeight: '500',
        lineHeight: 20,
        fontSize: 16,
        color: '#45359D',
    },
    buttonContainer: {
        width: '100%',
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 200,
    },
    button: {
        width: '50%',
        height: 50,
        backgroundColor: '#f3f5f6',
        flex: 1,
    },
    visibilityToggle: {
        position: 'absolute',
        top: -20,
        left: -20,
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1,
    },
    visibilityToggleTextPlus: {
        fontSize: 32,
        fontWeight: '300',
        textAlign: 'center',
        textAlignVertical: 'center',
        lineHeight: 32,
    },
    visibilityToggleTextX: {
        fontSize: 24,
        fontWeight: '300',
        textAlign: 'center',
        textAlignVertical: 'center',
        lineHeight: 40,
        includeFontPadding: false,
    },
    pressableContent: {
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-start',
        alignItems: 'center',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        paddingTop: 100,
    },
    modalContent: {
        backgroundColor: 'white',
        borderRadius: 8,
        width: '80%',
        maxWidth: 328,
        paddingTop: 24,
        paddingHorizontal: 24,
        paddingBottom: 16,
    },
    modalTitle: {
        fontSize: 20,
        color: '#000000',
        marginBottom: 20,
        textAlign: 'left',
        fontWeight: '400',
    },
    input: {
        borderBottomWidth: 1,
        borderBottomColor: '#4A3880',
        paddingBottom: 8,
        fontSize: 16,
        marginBottom: 24,
        color: '#000000',
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
    },
    modalButton: {
        paddingVertical: 8,
        paddingHorizontal: 0,
    },
    cancelButton: {
        marginRight: 16,
    },
    okButton: {
        marginRight: 0,
    },
    buttonText: {
        fontSize: 14,
        fontWeight: '500',
        textTransform: 'uppercase',
    },
    cancelButtonText: {
        color: '#4A3880',
    },
    okButtonText: {
        color: '#4A3880',
    },
});
