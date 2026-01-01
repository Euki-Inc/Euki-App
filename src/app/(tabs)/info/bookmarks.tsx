import { HeaderWithBookmark } from '@/src/components/HeaderWithBookmark';
import * as en from '@/src/lib/lang/en.json';
import * as es from '@/src/lib/lang/es.json';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useFocusEffect } from 'expo-router';
import { I18n } from 'i18n-js';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Image,
  PanResponder,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';

const BOOKMARKS_STORAGE_KEY = 'euki-bookmarks';
const SWIPE_THRESHOLD = 80;
const DELETE_BUTTON_WIDTH = 130;

interface BookmarkItem {
    title: string;
    description: string;
    route: keyof any;
    params?: Record<string, any>;
    timestamp: number;
    expandedItemId?: number;
  }
  
  interface SwipeableBookmarkItem {
    key: string;
    bookmark: BookmarkItem;
    translateX: Animated.Value;
    isOpen: boolean;
  }
  
  // Función para eliminar etiquetas HTML y dejar solo el texto visible
  function stripHtmlLinks(text: string): string {
    console.log('text', text);
    if (!text) return '';
    return text
      .replace(/<a [^>]*>(.*?)<\/a>/gi, '$1') // Eliminar enlaces
      .replace(/<b>(.*?)<\/b>/gi, '$1') // Eliminar negritas
      .replace(/<u>(.*?)<\/u>/gi, '$1') // Eliminar subrayados
      .replace(/<br\s*\/?>/gi, ' ') // Reemplazar <br> con espacio
      .replace(/\s+/g, ' ') // Normalizar espacios múltiples
      .trim(); // Eliminar espacios al inicio y final
  }


export default function BookmarksScreen() {
    const [bookmarks, setBookmarks] = useState<Record<string, BookmarkItem>>({});
    const [swipeableItems, setSwipeableItems] = useState<SwipeableBookmarkItem[]>([]);
    const scrollViewRef = useRef<ScrollView>(null);
    const i18n = new I18n({ en, es });
  
    // Cargar marcadores cada vez que la pantalla obtiene el foco
    useFocusEffect(
      React.useCallback(() => {
        loadBookmarks();
      }, [])
    );
  
    useEffect(() => {
      // Crear items swipeables cuando cambian los bookmarks
      const items = Object.entries(bookmarks).map(([key, bookmark]) => ({
        key,
        bookmark,
        translateX: new Animated.Value(0),
        isOpen: false,
      }));
      setSwipeableItems(items);
    }, [bookmarks]);
  
    const loadBookmarks = async () => {
      try {
        const stored = await AsyncStorage.getItem(BOOKMARKS_STORAGE_KEY);
        if (stored) {
          const parsedBookmarks = JSON.parse(stored);
          setBookmarks(parsedBookmarks);
          console.log('📚 Bookmarks cargados:', parsedBookmarks);
        }
      } catch (error) {
        console.error('Error cargando bookmarks:', error);
      }
    };
  
    const handleBookmarkPress = (bookmark: BookmarkItem) => {
      console.log('bookmarkxxxx', bookmark.route, {
        ...bookmark.params,
        headerTitle: bookmark.params?.headerTitle || bookmark.title,
        backTitle: 'back_button',
        mainImage: bookmark.params?.mainImage,
        expandedItemId: bookmark.expandedItemId?.toString() || null,
        fromBookmark: true
      });

      router.push(bookmark.route as any);
    //TODO: Make sure every reference to HeaderWithBookmark is updated to send correct route.
    //   (navigation.navigate as any)(bookmark.route, {
    //     ...bookmark.params,
    //     headerTitle: bookmark.params?.headerTitle || bookmark.title,
    //     backTitle: 'back_button',
    //     mainImage: bookmark.params?.mainImage,
    //     expandedItemId: bookmark.expandedItemId?.toString() || null,
    //     fromBookmark: true
    //   });
    };
  
    const handleDeleteBookmark = async (bookmarkKey: string) => {
      try {
        const updatedBookmarks = { ...bookmarks };
        delete updatedBookmarks[bookmarkKey];
        
        await AsyncStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(updatedBookmarks));
        setBookmarks(updatedBookmarks);
        
      } catch (error) {
      }
    };
  
    const createPanResponder = (item: SwipeableBookmarkItem) => {
      return PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: (_, gestureState) => {
          return Math.abs(gestureState.dx) > Math.abs(gestureState.dy) && Math.abs(gestureState.dx) > 10;
        },
        onPanResponderGrant: () => {
          setSwipeableItems(prev => 
            prev.map(otherItem => {
              if (otherItem.key !== item.key && otherItem.isOpen) {
                Animated.spring(otherItem.translateX, {
                  toValue: 0,
                  useNativeDriver: true,
                }).start();
                return { ...otherItem, isOpen: false };
              }
              return otherItem;
            })
          );
        },
        onPanResponderMove: (_, gestureState) => {
          const newValue = Math.min(0, Math.max(-DELETE_BUTTON_WIDTH, gestureState.dx));
          item.translateX.setValue(newValue);
        },
        onPanResponderRelease: (_, gestureState) => {
          const shouldOpen = gestureState.dx < -SWIPE_THRESHOLD;
          const shouldClose = gestureState.dx > -SWIPE_THRESHOLD / 2;
          
          if (shouldOpen) {
            Animated.spring(item.translateX, {
              toValue: -DELETE_BUTTON_WIDTH,
              useNativeDriver: true,
            }).start();
            setSwipeableItems(prev => 
              prev.map(otherItem => 
                otherItem.key === item.key 
                  ? { ...otherItem, isOpen: true }
                  : otherItem
              )
            );
          } else if (shouldClose) {
            Animated.spring(item.translateX, {
              toValue: 0,
              useNativeDriver: true,
            }).start();
            setSwipeableItems(prev => 
              prev.map(otherItem => 
                otherItem.key === item.key 
                  ? { ...otherItem, isOpen: false }
                  : otherItem
              )
            );
          }
        },
      });
    };
  

    return (
        <View style={styles.container}>
          <HeaderWithBookmark 
            title={i18n.t("nav_info")}
            hideBackButton={false}
            hideBookmarkButton={true}
            bookmarkData={{
                title: '',
                description: '',
                route: 'Bookmarks',
                params: {
                    headerTitle: '',
                    backTitle: ''
                }
            }}
          />
          
          <ScrollView 
            ref={scrollViewRef}
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContentContainer}
            showsVerticalScrollIndicator={false}
            bounces={true}
            alwaysBounceVertical={false}
            scrollEnabled={swipeableItems.every(item => !item.isOpen)}
          >
            <View style={styles.content}>
              <Text style={styles.headerTitle}>
                {i18n.t('bookmarks')}
              </Text>
              <Image 
                source={require('@/src/assets/images/icon_bookmark.png')} 
                style={styles.headerImage}
              />
              
              {Object.entries(bookmarks).length === 0 ? (
                  <>
                  <Text style={styles.emptyText}>
                    {i18n.t('bookmarks_empty_title')}
                  </Text>
                  <Text style={styles.emptyContentText}>
                    {i18n.t('bookmarks_empty_content')}
                  </Text>
                  </>
              ) : (
                swipeableItems.map((item, index, array) => (
                  <View key={item.key} style={styles.swipeableContainer}>
                    {/* Botón DELETE detrás del contenido */}
                    <View style={styles.deleteButtonContainer}>
                      <Pressable
                        style={styles.deleteButton}
                        onPress={() => handleDeleteBookmark(item.key)}
                      >
                        <Text style={styles.deleteButtonText}>
                          {i18n.t('delete')}
                        </Text>
                      </Pressable>
                    </View>
                    
                    {/* Contenido del bookmark */}
                    <Animated.View
                      style={[
                        styles.bookmarkCard,
                        index === 0 && styles.firstCard,
                        index === array.length - 1 && styles.lastCard,
                        {
                          transform: [{ translateX: item.translateX }],
                        },
                      ]}
                      {...createPanResponder(item).panHandlers}
                    >
                      <Pressable
                        style={styles.bookmarkContent}
                        onPress={() => handleBookmarkPress(item.bookmark)}
                      >
                        <Text style={styles.bookmarkTitle}>
                          {stripHtmlLinks(i18n.t(item.bookmark.title))}
                        </Text>
                        <Text style={styles.bookmarkDescription} numberOfLines={3}>
                          {stripHtmlLinks(i18n.t(item.bookmark.description))}
                        </Text>
                      </Pressable>
                    </Animated.View>
                  </View>
                ))
              )}
            </View>
          </ScrollView>
        </View>
      );
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#F3F6F6',
    },
    headerTitle: {
      fontFamily: 'SFProText-Regular',
      fontWeight: '400',
      lineHeight: 24,
      marginLeft: 16,
      marginTop: 5,
    },
    scrollView: {
      flex: 1,
    },
    scrollContentContainer: {
      paddingBottom: 150,
    },
    content: {
      padding: 0,
    },
    headerImage: {
      width: 166,
      height: 200,
      resizeMode: 'contain',
      marginTop: 24,
      marginBottom: 24,
      alignSelf: 'center',
    },
    emptyText: {
      fontFamily: 'SFProText-Regular',
      fontWeight: '500',
      lineHeight: 24,
      textAlign: 'center',
      fontSize: 16,
      color: '#000000',
      marginTop: 70,
      paddingHorizontal: 16,
    },
    emptyContentText: {
      fontFamily: 'SFProText-Regular',
      fontSize: 14,
      fontWeight: '400',
      lineHeight: 24,
      textAlign: 'center',
      color: '#000000',
      paddingHorizontal: 16,
      marginTop: 5,
    },
    swipeableContainer: {
      position: 'relative',
    },
    deleteButtonContainer: {
      position: 'absolute',
      right: 0,
      top: 0,
      bottom: 0,
      width: DELETE_BUTTON_WIDTH,
      backgroundColor: '#D6B9FF',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1,
    },
    deleteButton: {
      width: '100%',
      height: '100%',
      justifyContent: 'center',
      alignItems: 'center',
    },
    deleteButtonText: {
      fontSize: 16,
      fontWeight: '500',
      fontFamily: 'SFProText-Medium',
      color: '#614FC2',
      textTransform: 'uppercase',
    },
    bookmarkCard: {
      backgroundColor: '#FFFFFF',
      width: '100%',
      padding: 16,
      marginBottom: 0,
      borderTopWidth: 0,
      borderBottomWidth: 1,
      borderTopColor: '#000000',
      borderBottomColor: '#000000',
      elevation: 0,
      shadowColor: 'transparent',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0,
      shadowRadius: 0,
      zIndex: 2,
    },
    bookmarkContent: {
      width: '100%',
    },
    bookmarkTitle: {
      fontSize: 16,
      fontWeight: '500',
      fontFamily: 'SFProText-Medium',
      color: '#4A3880',
      marginBottom: 8,
    },
    bookmarkDescription: {
      fontSize: 14,
      fontWeight: '400',
      fontFamily: 'SFProText-Medium',
      color: '#000000',
      lineHeight: 20,
    },
    firstCard: {
      borderTopWidth: 1,
    },
    lastCard: {
      borderBottomWidth: 1,
    },
  }); 