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
            // navigation.navigate('SectionDetail', {
            //   headerTitle: 'stis',
            //   backTitle: 'i_had_unprotected_sex',
            //   mainImage: '@/assets/images/stisIcon.png',
            //   description: 'stis_description',
            //   items: [
            //     {
            //       id: 1,
            //       title: 'sti_short_info',
            //       isExpandable: false,
            //       route: 'STIGrid' as keyof AppRootShema,
            //       routeParams: undefined
            //     },
            //     {
            //       id: 2,
            //       title: 'preventing_sti',
            //       isExpandable: false,
            //       route: 'ScreenInfo' as keyof AppRootShema,
            //       routeParams: {
            //         headerTitle: 'preventing_sti',
            //         backTitle: 'back_button',
            //         mainImage: '@/assets/images/stisIcon.png',
            //         description: 'preventing_sti_content',
            //         source: 'Centers for Disease Control',
            //       }
            //     },

            //     {
            //       id: 3,
            //       title: 'getting_tested',
            //       isExpandable: false,
            //       route: 'ScreenInfo' as keyof AppRootShema,
            //       routeParams: {
            //         headerTitle: 'getting_tested',
            //         backTitle: 'back_button',
            //         mainImage: '@/assets/images/stisIcon.png',
            //         description: 'getting_tested_content',
            //         links: [
            //           {
            //             text: 'el sitio web de CDC',
            //             url: 'https://www.cdc.gov/std/healthcomm/fact_sheets.htm'
            //           },
            //           {
            //             text: 'Completa este simple test de Planned Parenthood',
            //             url: 'https://tools.plannedparenthood.org/std/intro'
            //           },
            //           {
            //             text: 'the CDC website',
            //             url: 'https://www.cdc.gov/std/healthcomm/fact_sheets.htm'
            //           },
            //           {
            //             text: 'Take this simple quiz from Planned Parenthood',
            //             url: 'https://www.aafp.org/afp/2004/0201/p1099.html'
            //           },

            //         ]
            //       }
            //     },
            //     {
            //       id: 4,
            //       title: 'talking_to_partner',
            //       isExpandable: false,
            //       route: 'ScreenInfo' as keyof AppRootShema,
            //       routeParams: {
            //         headerTitle: 'talking_to_partner',
            //         backTitle: 'back_button',
            //         mainImage: '@/assets/images/stisIcon.png',
            //         description: 'talking_to_partner_content',
            //         source: 'Get Yourself Tested Campaign'
            //       }
            //     },
            //     {
            //       id: 5,
            //       title: 'stis_faqs',
            //       isExpandable: false,
            //       route: 'ScreenInfo' as keyof AppRootShema,
            //       routeParams: {
            //         headerTitle: 'stis_faqs',
            //         backTitle: 'back_button',
            //         mainImage: '@/assets/images/stisIcon.png',
            //         description: 'stis_faqs_content',
            //         items: [
            //           {
            //             id: 1,
            //             title: 'stis_faq_question_1',
            //             content: 'stis_faq_answer_1',
            //             isExpandable: true
            //           },
            //           {
            //             id: 2,
            //             title: 'stis_faq_question_2',
            //             content: 'stis_faq_answer_2',
            //             isExpandable: true
            //           },
            //           {
            //             id: 3,
            //             title: 'stis_faq_question_3',
            //             content: 'stis_faq_answer_3',
            //             isExpandable: true
            //           },
            //           {
            //             id: 4,
            //             title: 'stis_faq_question_4',
            //             content: 'stis_faq_answer_4',
            //             isExpandable: true
            //           }
            //         ]
            //       }
            //     },
            //     {
            //       id: 6,
            //       title: 'sexuality_resources',
            //       isExpandable: false,
            //       route: 'ScreenInfo' as keyof AppRootShema,
            //       routeParams: {
            //         headerTitle: 'sexuality_resources',
            //         backTitle: 'back_button',
            //         mainImage: '@/assets/images/stisIcon.png',
            //         description: 'resources_content',
            //         links: [
            //           {
            //             text: 'Center for Disease Control',
            //             url: 'https://www.cdc.gov/std/healthcomm/fact_sheets.htm'
            //           },
            //           {
            //             text: 'Planned Parenthood',
            //             url: 'https://www.plannedparenthood.org/learn/stds-hiv-safer-sex'
            //           },
            //           {
            //             text: 'Before Play',
            //             url: 'https://vermilion.com/work/'
            //           }
            //         ]
            //       }
            //     }
            //   ]
            // });
        } else if (itemId === 5) {
            console.log('Navigating to Sexuality');
            // navigation.navigate('ScreenInfo', {
            //   headerTitle: 'sexuality',
            //   backTitle: 'nav_info',
            //   mainImage: '@/assets/images/sexualityIcon.png',
            //   description: 'sexuality_content',
            //   items: [
            //     {
            //       id: 1,
            //       title: 'sexuality_101',
            //       content: 'sexuality_101_content',
            //       isExpandable: false,
            //       route: 'ScreenInfo',
            //       routeParams: {
            //         headerTitle: 'sexuality_101',
            //         backTitle: 'sexuality',
            //         mainImage: '@/assets/images/sexualityIcon.png',
            //         description: 'sexuality_101_content',
            //         links: [
            //           {
            //             text: 'recursos',
            //             internalRoute: {
            //               route: 'ScreenInfo',
            //               params: {
            //                 headerTitle: 'sexuality_resources',
            //                 backTitle: 'back_button',
            //                 mainImage: '@/assets/images/sexualityIcon.png',
            //                 links: [
            //                   {
            //                     text: 'Pregúntale a Alicia',
            //                     url: 'https://goaskalice.columbia.edu/'
            //                   },
            //                   {
            //                     text: 'Go Ask Alice',
            //                     url: 'https://goaskalice.columbia.edu/'
            //                   },
            //                   {
            //                     text: 'Scarleteen',
            //                     url: 'https://www.scarleteen.com'
            //                   },
            //                   {
            //                     text: 'Sex, etc.',
            //                     url: 'https://sexetc.org/'
            //                   },
            //                   {
            //                     text: 'TeenSource',
            //                     url: 'https://www.teensource.org/'
            //                   },
            //                   {
            //                     text: 'Gender Spectrum',
            //                     url: 'https://www.genderspectrum.org/'
            //                   },
            //                   {
            //                     text: 'YouTube',
            //                     url: 'https://www.youtube.com/channel/UCNJcf6GSphlzT8xIcNUqcwg'
            //                   },
            //                   {
            //                     text: 'Ibis Reproductive Health',
            //                     url: 'https://www.inclusivesrh.org/'
            //                   },
            //                   {
            //                     text: 'Conoce Tus Derechos',
            //                     url: 'https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf'
            //                   },
            //                   {
            //                     text: 'Know Your Rights',
            //                     url: 'https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf'
            //                   },
            //                   {
            //                     text: 'Sylvia Rivera Law',
            //                     url: 'https://srlp.org/'
            //                   },
            //                   {
            //                     text: 'Transgender Law Center',
            //                     url: 'https://transgenderlawcenter.org/'
            //                   },
            //                   {
            //                     text: 'Centro Nacional para la Igualdad Transgénero',
            //                     url: 'https://transequality.org/about-us'
            //                   },
            //                   {
            //                     text: 'National Center for Transgender Equality',
            //                     url: 'https://transequality.org/about-us'
            //                   },
            //                   {
            //                     text: 'Transgender Legal Defense & Education Fund',
            //                     url: 'https://transequality.org/about-us'
            //                   },
            //                   {
            //                     text: 'Trans Life Line',
            //                     url: 'https://translifeline.org/'
            //                   },
            //                   {
            //                     text: 'Trans Student Educational Resources',
            //                     url: 'https://transstudent.org/'
            //                   },
            //                   {
            //                     text: 'Trans Women of Color Collective',
            //                     url: 'https://www.twocc.us/'
            //                   },
            //                   {
            //                     text: 'the Taskforce',
            //                     url: 'https://www.thetaskforce.org/'
            //                   },
            //                 ],
            //                 items: [
            //                   {
            //                     id: 1,
            //                     title: 'sexuality_resources_heading_1',
            //                     content: 'sexuality_resources_content_1',
            //                     isExpandable: true,
            //                   },
            //                   {
            //                     id: 2,
            //                     title: 'sexuality_resources_heading_2',
            //                     content: 'sexuality_resources_content_2',
            //                     isExpandable: true,
            //                   },
            //                   {
            //                     id: 3,
            //                     title: 'sexuality_resources_heading_3',
            //                     content: 'sexuality_resources_content_3',
            //                     isExpandable: true,
            //                   },
            //                 ]
            //               }
            //             }
            //           },
            //           {
            //             text: 'resources',
            //             internalRoute: {
            //               route: 'ScreenInfo',
            //               params: {
            //                 headerTitle: 'sexuality_resources',
            //                 backTitle: 'back_button',
            //                 mainImage: '@/assets/images/sexualityIcon.png',
            //                 links: [
            //                   {
            //                     text: 'Pregúntale a Alicia',
            //                     url: 'https://goaskalice.columbia.edu/'
            //                   },
            //                   {
            //                     text: 'Go Ask Alice',
            //                     url: 'https://goaskalice.columbia.edu/'
            //                   },
            //                   {
            //                     text: 'Scarleteen',
            //                     url: 'https://www.scarleteen.com'
            //                   },
            //                   {
            //                     text: 'Sex, etc.',
            //                     url: 'https://sexetc.org/'
            //                   },
            //                   {
            //                     text: 'TeenSource',
            //                     url: 'https://www.teensource.org/'
            //                   },
            //                   {
            //                     text: 'Gender Spectrum',
            //                     url: 'https://www.genderspectrum.org/'
            //                   },
            //                   {
            //                     text: 'YouTube',
            //                     url: 'https://www.youtube.com/channel/UCNJcf6GSphlzT8xIcNUqcwg'
            //                   },
            //                   {
            //                     text: 'Ibis Reproductive Health',
            //                     url: 'https://www.inclusivesrh.org/'
            //                   },
            //                   {
            //                     text: 'Conoce Tus Derechos',
            //                     url: 'https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf'
            //                   },
            //                   {
            //                     text: 'Know Your Rights',
            //                     url: 'https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf'
            //                   },
            //                   {
            //                     text: 'Sylvia Rivera Law',
            //                     url: 'https://srlp.org/'
            //                   },
            //                   {
            //                     text: 'Transgender Law Center',
            //                     url: 'https://transgenderlawcenter.org/'
            //                   },
            //                   {
            //                     text: 'Centro Nacional para la Igualdad Transgénero',
            //                     url: 'https://transequality.org/about-us'
            //                   },
            //                   {
            //                     text: 'National Center for Transgender Equality',
            //                     url: 'https://transequality.org/about-us'
            //                   },
            //                   {
            //                     text: 'Transgender Legal Defense & Education Fund',
            //                     url: 'https://transequality.org/about-us'
            //                   },
            //                   {
            //                     text: 'Trans Life Line',
            //                     url: 'https://translifeline.org/'
            //                   },
            //                   {
            //                     text: 'Trans Student Educational Resources',
            //                     url: 'https://transstudent.org/'
            //                   },
            //                   {
            //                     text: 'Trans Women of Color Collective',
            //                     url: 'https://www.twocc.us/'
            //                   },
            //                   {
            //                     text: 'the Taskforce',
            //                     url: 'https://www.thetaskforce.org/'
            //                   },
            //                 ],
            //                 items: [
            //                   {
            //                     id: 1,
            //                     title: 'sexuality_resources_heading_1',
            //                     content: 'sexuality_resources_content_1',
            //                     isExpandable: true,
            //                   },
            //                   {
            //                     id: 2,
            //                     title: 'sexuality_resources_heading_2',
            //                     content: 'sexuality_resources_content_2',
            //                     isExpandable: true,
            //                   },
            //                   {
            //                     id: 3,
            //                     title: 'sexuality_resources_heading_3',
            //                     content: 'sexuality_resources_content_3',
            //                     isExpandable: true,
            //                   },
            //                 ]
            //               }
            //             }
            //           },
            //           {
            //             text: 'Scarleteen',
            //             url: 'https://www.scarleteen.com/read/sex-sexuality/whats-sex'
            //           },
            //           {
            //             text: 'mira esta lista de definiciones',
            //             url: 'https://www.scarleteen.com/read/sex-sexuality/whats-sex'
            //           },
            //           {
            //             text: 'see this list of definitions',
            //             url: 'https://www.scarleteen.com/read/sex-sexuality/whats-sex'
            //           },
            //           {
            //             text: 'glosario de Sex Etc',
            //             url: 'https://sexetc.org/sex-ed/sex-terms/'
            //           },
            //           {
            //             text: "Check out Sex Etc's glossary",
            //             url: 'https://sexetc.org/sex-ed/sex-terms/'
            //           },
            //         ],
            //         items: [
            //           {
            //             id: 1,
            //             title: 'sexuality_101_heading_1',
            //             content: 'sexuality_101_content_1',
            //             isExpandable: true,
            //           },
            //           {
            //             id: 2,
            //             title: 'sexuality_101_heading_2',
            //             content: 'sexuality_101_content_2',
            //             isExpandable: true,
            //           },
            //           {
            //             id: 3,
            //             title: 'sexuality_101_heading_3',
            //             content: 'sexuality_101_content_3',
            //             isExpandable: true,
            //           },
            //           {
            //             id: 4,
            //             title: 'sexuality_101_heading_4',
            //             content: 'sexuality_101_content_4',
            //             isExpandable: true,
            //           },
            //           {
            //             id: 5,
            //             title: 'sexuality_101_heading_5',
            //             content: 'sexuality_101_content_5',
            //             isExpandable: true,
            //           },
            //         ]
            //       }
            //     },
            //     {
            //       id: 2,
            //       title: 'sexuality_consent',
            //       content: 'sexuality_consent_content',
            //       isExpandable: false,
            //       route: 'ScreenInfo',
            //       routeParams: {
            //         headerTitle: 'sexuality_consent',
            //         backTitle: 'sexuality',
            //         mainImage: '@/assets/images/sexualityIcon.png',
            //         description: 'sexuality_consent_content',
            //       }
            //     },
            //     {
            //       id: 3,
            //       title: 'sexuality_practicing_abstinence',
            //       content: 'sexuality_practicing_abstinence_content',
            //       isExpandable: false,
            //       route: 'ScreenInfo',
            //       routeParams: {
            //         headerTitle: 'sexuality_practicing_abstinence',
            //         backTitle: 'sexuality',
            //         mainImage: '@/assets/images/sexualityIcon.png',
            //         description: 'sexuality_practicing_abstinence_content',
            //       }
            //     },
            //     {
            //       id: 4,
            //       title: 'sexuality_improving_sex_life',
            //       content: 'sexuality_improving_sex_life_content',
            //       isExpandable: false,
            //       route: 'ScreenInfo',

            //       routeParams: {
            //         headerTitle: 'sexuality_improving_sex_life',
            //         backTitle: 'sexuality',
            //         mainImage: '@/assets/images/sexualityIcon.png',
            //         description: 'sexuality_improving_sex_life_content',
            //         links: [
            //           {
            //             text: 'Scarleteen',
            //             url: 'https://www.scarleteen.com'
            //           },
            //           {
            //             text: 'Sex etc',
            //             url: 'https://sexetc.org/'
            //           },
            //           {
            //             text: 'Mira este vídeo',
            //             url: 'https://www.youtube.com/watch?v=xoYxd3E3UXU'
            //           },
            //           {
            //             text: 'Check out this video',
            //             url: 'https://www.youtube.com/watch?v=xoYxd3E3UXU'
            //           },

            //         ],
            //       }
            //     },
            //     {
            //       id: 5,
            //       title: 'resources',
            //       content: 'sexuality_sex_education_content',
            //       isExpandable: false,
            //       route: 'ScreenInfo',
            //       routeParams: {
            //         headerTitle: 'resources',
            //         backTitle: 'sexuality',
            //         mainImage: '@/assets/images/sexualityIcon.png',
            //         links: [
            //           {
            //             text: 'Pregúntale a Alicia',
            //             url: 'https://goaskalice.columbia.edu/'
            //           },
            //           {
            //             text: 'Go Ask Alice',
            //             url: 'https://goaskalice.columbia.edu/'
            //           },
            //           {
            //             text: 'Scarleteen',
            //             url: 'https://www.scarleteen.com'
            //           },
            //           {
            //             text: 'Sex, etc.',
            //             url: 'https://sexetc.org/'
            //           },
            //           {
            //             text: 'TeenSource',
            //             url: 'https://www.teensource.org/'
            //           },
            //           {
            //             text: 'Gender Spectrum',
            //             url: 'https://www.genderspectrum.org/'
            //           },
            //           {
            //             text: 'YouTube',
            //             url: 'https://www.youtube.com/channel/UCNJcf6GSphlzT8xIcNUqcwg'
            //           },
            //           {
            //             text: 'Ibis Reproductive Health',
            //             url: 'https://www.inclusivesrh.org/'
            //           },
            //           {
            //             text: 'Conoce Tus Derechos',
            //             url: 'https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf'
            //           },
            //           {
            //             text: 'Know Your Rights',
            //             url: 'https://www.aclu.org/files/assets/transstudent_kyr_20120508.pdf'
            //           },
            //           {
            //             text: 'Sylvia Rivera Law',
            //             url: 'https://srlp.org/'
            //           },
            //           {
            //             text: 'Transgender Law Center',
            //             url: 'https://transgenderlawcenter.org/'
            //           },
            //           {
            //             text: 'Centro Nacional para la Igualdad Transgénero',
            //             url: 'https://transequality.org/about-us'
            //           },
            //           {
            //             text: 'National Center for Transgender Equality',
            //             url: 'https://transequality.org/about-us'
            //           },
            //           {
            //             text: 'Transgender Legal Defense & Education Fund',
            //             url: 'https://transequality.org/about-us'
            //           },
            //           {
            //             text: 'Trans Life Line',
            //             url: 'https://translifeline.org/'
            //           },
            //           {
            //             text: 'Trans Student Educational Resources',
            //             url: 'https://transstudent.org/'
            //           },
            //           {
            //             text: 'Trans Women of Color Collective',
            //             url: 'https://www.twocc.us/'
            //           },
            //           {
            //             text: 'the Taskforce',
            //             url: 'https://www.thetaskforce.org/'
            //           },
            //         ],
            //         items: [
            //           {
            //             id: 1,
            //             title: 'sexuality_resources_heading_1',
            //             content: 'sexuality_resources_content_1',
            //             isExpandable: true,
            //           },
            //           {
            //             id: 2,
            //             title: 'sexuality_resources_heading_2',
            //             content: 'sexuality_resources_content_2',
            //             isExpandable: true,
            //           },
            //           {
            //             id: 3,
            //             title: 'sexuality_resources_heading_3',
            //             content: 'sexuality_resources_content_3',
            //             isExpandable: true,
            //           },
            //         ]
            //       }
            //     }
            //   ]
            // });
        } else if (itemId === 6) {
            console.log('Navigating to Pregnancy Options');
            // navigation.navigate('ScreenInfo', {
            //   headerTitle: 'pregnancy_options',
            //     backTitle: 'nav_info',
            //     mainImage: '@/assets/images/pregnancyIcon.png',
            //     description: 'pregnancy_options_content',
            //     items: [
            //       {
            //         id: 1,
            //         title: 'pregnancy_parenting',
            //         isExpandable: false,
            //         route: 'ScreenInfo',
            //         routeParams: {
            //           headerTitle: 'pregnancy_parenting',
            //           backTitle: 'pregnancy_options',
            //           mainImage: '@/assets/images/pregnancyIcon.png',
            //           description: 'pregnancy_parenting_content',
            //           links: [
            //             {
            //               text: 'National Parenting Center',
            //               url: 'https://nationalparentingcenter.com/'
            //             },
            //             {
            //               text: 'National Parent Helpline',
            //               url: 'http://www.nationalparenthelpline.org/cgi-sys/suspendedpage.cgi'
            //             },
            //             {
            //               text: 'Strong Families Network',
            //               url: 'https://forwardtogether.org/programs/strong-families-network/'
            //             },
            //           ]
            //         }
            //       },
            //       {
            //         id: 2,
            //         title: 'pregnancy_adoption',
            //         isExpandable: false,
            //         route: 'ScreenInfo',
            //         routeParams: {
            //           headerTitle: 'pregnancy_adoption',
            //           backTitle: 'pregnancy_options',
            //           mainImage: '@/assets/images/pregnancyIcon.png',
            //           description: 'pregnancy_adoption_content',
            //           links: [
            //             {
            //               text: 'Adoption Connection',
            //               url: 'https://adoptionconnection.jfcs.org/'
            //             },
            //             {
            //               text: 'Friends in Adoption',
            //               url: 'https://www.friendsinadoption.org/'
            //             },
            //             {
            //               text: 'Pact: An Adoption Alliance',
            //               url: 'https://pactadopt.org/'
            //             },
            //             {
            //               text: 'Open Adoption & Family Services',
            //               url: 'https://openadopt.org/'
            //             },
            //             {
            //               text: 'Adoptions Together',
            //               url: 'https://pathsforfamilies.org/'
            //             },
            //             {
            //               text: 'Choice Network',
            //               url: 'https://justchoice.org/'
            //             },
            //             {
            //               text: 'aquí',
            //               url: 'https://adoptionconnection.jfcs.org/adoption-stories/'
            //             },
            //           ]
            //         }
            //       },
            //       {
            //         id: 3,
            //         title: 'pregnancy_abortion',
            //         isExpandable: false,
            //         route: 'ScreenInfo',
            //         routeParams: {
            //           headerTitle: 'pregnancy_abortion',
            //           backTitle: 'pregnancy_options',
            //           mainImage: '@/assets/images/pregnancyIcon.png',
            //           description: 'pregnancy_abortion_content'
            //         }
            //       },
            //       {
            //         id: 4,
            //         title: 'pregnancy_im_unsure',
            //         isExpandable: false,
            //         route: 'ScreenInfo',
            //         routeParams: {
            //           headerTitle: 'pregnancy_im_unsure',
            //           backTitle: 'pregnancy_options',
            //           mainImage: '@/assets/images/pregnancyIcon.png',
            //           description: 'pregnancy_im_unsure_content',
            //           links: [
            //             {
            //               text: 'Pregnancy Options Workbook',
            //               url: 'https://www.pregnancyoptions.info/'
            //             },
            //             {
            //               text: 'A Guide to Making the Right Decision for You',
            //               url: 'https://5aa1b2xfmfh2e2mk03kk8rsx-wpengine.netdna-ssl.com/wp-content/uploads/pregnancy_guide_english.pdf'
            //             },
            //           ]
            //         }
            //       },
            //       {
            //         id: 5,
            //         title: 'pregnancy_more_info',
            //         isExpandable: false,
            //         route: 'ScreenInfo',
            //         routeParams: {
            //           headerTitle: 'pregnancy_more_info',
            //           backTitle: 'pregnancy_options',
            //           mainImage: '@/assets/images/pregnancyIcon.png',
            //           description: 'pregnancy_more_info_content',
            //         }
            //       }
            //     ]
            // });
        } else if (itemId === 7) {
            console.log('Navigating to Miscarriage');
            // navigation.navigate('ScreenInfo', {
            //   headerTitle: 'miscarriage',
            //   backTitle: 'nav_info',
            //   mainImage: '@/assets/images/miscarriageIcon.png',
            //   description: 'miscarriage_content',
            //   items: [
            //     {
            //       id: 1,
            //       title: 'treatment_options',
            //       content: 'sexuality_101_content',
            //       isExpandable: false,
            //       route: 'ScreenInfo',
            //       routeParams: {
            //         headerTitle: 'treatment_options',
            //         backTitle: 'miscarriage',
            //         mainImage: '@/assets/images/sexualityIcon.png',
            //         description: 'treatment_options_content',
            //         source: 'American Family Physician',
            //         boldTexts: [
            //           'Observa y espera',
            //           'Tratamiento quirúrgico/ procedimiento de succión',
            //           'Medicación',
            //           'Watch and wait',
            //           'Surgical treatment/ suction procedure',
            //           'Medication',
            //         ]
            //       }
            //     },
            //     {
            //       id: 2,
            //       title: 'emotional_care',
            //       content: 'emotional_care_content',
            //       isExpandable: false,
            //       route: 'ScreenInfo',
            //       routeParams: {
            //         headerTitle: 'emotional_care',
            //         backTitle: 'miscarriage',
            //         mainImage: '@/assets/images/miscarriageIcon.png',
            //         description: 'emotional_care_content',
            //         source: 'Everyday Feminism',
            //       }
            //     },
            //     {
            //       id: 3,
            //       title: 'shared_stories',
            //       content: 'shared_stories_content',
            //       isExpandable: false,
            //       route: 'ScreenInfo',
            //       routeParams: {
            //         headerTitle: 'shared_stories',
            //         backTitle: 'miscarriage',
            //         mainImage: '@/assets/images/miscarriageIcon.png',
            //         links: [
            //           {
            //             text: 'Sue',
            //             url: 'https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html'
            //           },
            //           {
            //             text: 'Jennine',
            //             url: 'https://www.mothermag.com/miscarriage-stories/'
            //           },
            //           {
            //             text: 'Gabrielle',
            //             url: 'https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html'
            //           },
            //           {
            //             text: 'Lisa',
            //             url: 'https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html'
            //           },
            //           {
            //             text: 'Irene',
            //             url: 'https://www.mothermag.com/miscarriage-stories/'
            //           },
            //           {
            //             text: 'Trisha',
            //             url: 'https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html'
            //           },
            //           {
            //             text: 'Kelli',
            //             url: 'https://www.thecut.com/2014/09/15-women-on-their-miscarriages.html'
            //           },
            //           {
            //             text: 'Jimasia',
            //             url: 'https://www.mothermag.com/miscarriage-stories/'
            //           },
            //         ],
            //         items: [
            //           {
            //             id: 1,
            //             title: 'shared_stories_heading_1',
            //             content: 'shared_stories_content_1',
            //             isExpandable: true,
            //           },
            //           {
            //             id: 2,
            //             title: 'shared_stories_heading_2',
            //             content: 'shared_stories_content_2',
            //             isExpandable: true,
            //           },
            //           {
            //             id: 3,
            //             title: 'shared_stories_heading_3',
            //             content: 'shared_stories_content_3',
            //             isExpandable: true,
            //           },
            //           {
            //             id: 4,
            //             title: 'shared_stories_heading_4',
            //             content: 'shared_stories_content_4',
            //             isExpandable: true,
            //           },
            //           {
            //             id: 5,
            //             title: 'shared_stories_heading_5',
            //             content: 'shared_stories_content_5',
            //             isExpandable: true,
            //           },
            //           {
            //             id: 6,
            //             title: 'shared_stories_heading_6',
            //             content: 'shared_stories_content_6',
            //             isExpandable: true,
            //           },
            //           {
            //             id: 7,
            //             title: 'shared_stories_heading_7',
            //             content: 'shared_stories_content_7',
            //             isExpandable: true,
            //           },
            //           {
            //             id: 8,
            //             title: 'shared_stories_heading_8',
            //             content: 'shared_stories_content_8',
            //             isExpandable: true,
            //           },
            //         ]
            //       }
            //     },
            //     {
            //       id: 4,
            //       title: 'miscarriage_faqs',
            //       content: 'miscarriage_faqs_content',
            //       isExpandable: false,
            //       route: 'ScreenInfo',
            //       routeParams: {
            //         headerTitle: 'miscarriage_faqs',
            //         backTitle: 'miscarriage',
            //         mainImage: '@/assets/images/miscarriageIcon.png',
            //         description: 'miscarriage_faqs_content',
            //         source: 'Parents Magazine, the Miscarriage Association',
            //         links: [
            //           {
            //             text: 'Miscarriage Association',
            //             url: 'https://www.miscarriageassociation.org.uk/'
            //           },
            //         ],
            //         items: [
            //           {
            //             id: 1,
            //             title: 'miscarriage_faqs_heading_1',
            //             content: 'miscarriage_faqs_content_1',
            //             isExpandable: true,
            //           },
            //           {
            //             id: 2,
            //             title: 'miscarriage_faqs_heading_2',
            //             content: 'miscarriage_faqs_content_2',
            //             isExpandable: true,
            //           },
            //           {
            //             id: 3,
            //             title: 'miscarriage_faqs_heading_3',
            //             content: 'miscarriage_faqs_content_3',
            //             isExpandable: true,
            //           },
            //           {
            //             id: 4,
            //             title: 'miscarriage_faqs_heading_4',
            //             content: 'miscarriage_faqs_content_4',
            //             isExpandable: true,
            //           },
            //           {
            //             id: 5,
            //             title: 'miscarriage_faqs_heading_5',
            //             content: 'miscarriage_faqs_content_5',
            //             isExpandable: true,
            //           },
            //           {
            //             id: 6,
            //             title: 'miscarriage_faqs_heading_6',
            //             content: 'miscarriage_faqs_content_6',
            //             isExpandable: true,
            //           },
            //         ]
            //       }
            //     },
            //     {
            //       id: 5,
            //       title: 'resources',
            //       content: 'miscarriage_resources_content',
            //       isExpandable: false,
            //       route: 'ScreenInfo',
            //       routeParams: {
            //         headerTitle: 'resources',
            //         backTitle: 'miscarriage',
            //         mainImage: '@/assets/images/miscarriageIcon.png',
            //         description: 'miscarriage_resources_content',
            //         links: [
            //           {
            //             text: 'All-Options Talkline',
            //             url: 'https://www.alloptions.org/talkline/'
            //           },
            //           {
            //             text: 'The Miscarriage Association',
            //             url: 'https://www.miscarriageassociation.org.uk/'
            //           },
            //           {
            //             text: '@IHadaMiscarriage',
            //             url: 'https://www.instagram.com/ihadamiscarriage'
            //           },
            //           {
            //             text: 'aquí',
            //             url: 'http://shop.drjessicazucker.com/'
            //           },
            //         ]
            //       }
            //     }
            //   ]
            // });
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
