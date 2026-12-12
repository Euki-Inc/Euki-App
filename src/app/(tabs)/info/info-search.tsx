import { SearchIcon } from '@/src/assets/images/svg/SearchIcon';
import { INFO_SECTION_SEARCH_DATA } from '@/src/data/info-search-data';
import { fontFamily } from '@/src/theme/fonts';
import { getCurrentLocale, getTranslation } from '@/src/translations/getTranslation';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const SEARCH_DEBOUNCE_MS = 300;

interface SearchDataItem {
    id: string;
    titleKey: string;
    descriptionKey: string;
    route?: keyof any;
    params?: Record<string, any>;
    expandedItemId?: string | number;
    timestamp?: number;
  }

interface SearchIndexEntry {
  item: SearchDataItem;
  title: string;
  description: string;
  titleLower: string;
  descriptionLower: string;
}

function buildSearchIndex(): SearchIndexEntry[] {
  return INFO_SECTION_SEARCH_DATA.map((item) => {
    const title = getTranslation(item.titleKey) || '';
    const description = getTranslation(item.descriptionKey) || '';
    return {
      item,
      title,
      description,
      titleLower: title.toLowerCase(),
      descriptionLower: description.toLowerCase(),
    };
  });
}

export default function InfoSearchScreen() {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<SearchDataItem[]>([]);
    const [jsonOutput, setJsonOutput] = useState('');
    const [searchIndex, setSearchIndex] = useState<SearchIndexEntry[] | null>(null);
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const locale = getCurrentLocale();

    // Build search index once on mount and when locale changes (no getTranslation in search loop).
    // InteractionManager was removed in RN 0.88 — defer with requestIdleCallback (setTimeout fallback).
    useEffect(() => {
      let cancelled = false;
      const run = () => {
        if (cancelled) return;
        setSearchIndex(buildSearchIndex());
      };

      let idleHandle: number | ReturnType<typeof setTimeout> | undefined;
      if (typeof requestIdleCallback === 'function') {
        idleHandle = requestIdleCallback(run);
      } else {
        idleHandle = setTimeout(run, 0);
      }

      return () => {
        cancelled = true;
        if (typeof cancelIdleCallback === 'function' && typeof idleHandle === 'number') {
          cancelIdleCallback(idleHandle);
        } else if (idleHandle != null) {
          clearTimeout(idleHandle);
        }
      };
    }, [locale]);

    // Function to clean text removing HTML tags and content between <>
    const cleanText = (text: string) => {
      if (!text) return '';
      return text.replace(/<[^>]*>/g, '').trim();
    };

    const runFilter = useCallback((text: string) => {
      const trimmed = text.trim();
      if (!searchIndex || trimmed === '') {
        setResults([]);
        return;
      }
      const lower = trimmed.toLowerCase();
      const filtered = searchIndex
        .map((entry) => {
          const inTitle = entry.titleLower.includes(lower);
          const inDescription = entry.descriptionLower.includes(lower);
          const score = (inTitle ? 2 : 0) + (inDescription ? 1 : 0);
          return score > 0 ? { entry, score } : null;
        })
        .filter((x): x is { entry: SearchIndexEntry; score: number } => x !== null)
        .sort((a, b) => b.score - a.score)
        .map(({ entry }) => entry.item);
      setResults(filtered);
    }, [searchIndex]);

    const handleSearch = useCallback((text: string) => {
      setQuery(text);
      if (debounceRef.current) clearTimeout(debounceRef.current);
      if (text.trim() === '') {
        setResults([]);
        return;
      }
      if (!searchIndex) {
        // Index not ready yet; run filter when it's ready
        return;
      }
      debounceRef.current = setTimeout(() => {
        debounceRef.current = null;
        runFilter(text);
      }, SEARCH_DEBOUNCE_MS);
    }, [searchIndex, runFilter]);

    useEffect(() => {
      return () => {
        if (debounceRef.current) clearTimeout(debounceRef.current);
      };
    }, []);

    // When index becomes ready and user already has a query, run search once.
    useEffect(() => {
      if (searchIndex && query.trim()) runFilter(query);
    }, [searchIndex]); // Intentionally not depending on query/runFilter to avoid re-running on every keystroke
  
    const generateSearchDataFromBookmarks = async () => {
      const bookmarksRaw = await AsyncStorage.getItem('euki-bookmarks');
      if (!bookmarksRaw) {
        Alert.alert('No hay bookmarks guardados');
        return;
      }
      const bookmarksObj = JSON.parse(bookmarksRaw);
      const searchData = Object.values(bookmarksObj).map((bookmark: any, idx) => ({
        id: String(idx + 1),
        titleKey: bookmark.title || bookmark.params?.headerTitle || '',
        descriptionKey: bookmark.description || bookmark.params?.descriptionKey || bookmark.params?.description || '',
        // Navigation information
        route: bookmark.route,
        params: bookmark.params || {},
        expandedItemId: bookmark.expandedItemId,
        timestamp: bookmark.timestamp
      }));
      setJsonOutput(JSON.stringify(searchData, null, 2));
    };
  
    const renderItem = ({ item, index }: any) => {
      const title = getTranslation(item.titleKey);
      const description = item.descriptionKey ? getTranslation(item.descriptionKey) : '';
      const hasDescription = !!description;
      const isLast = index === results.length - 1;
  
      const handleItemPress = () => {
        if (item.route) {
          const params: Record<string, string> = {
            fromBookmark: 'true',
            ...(item.expandedItemId != null && { expandedItemId: String(item.expandedItemId) }),
            ...(item.params?.headerTitle != null && { headerTitle: String(item.params.headerTitle) }),
            ...(item.params?.backTitle != null && { backTitle: String(item.params.backTitle) }),
            ...(item.params?.description != null && { description: String(item.params.description) }),
            ...(item.params?.mainImage != null && { mainImage: String(item.params.mainImage) }),
          };

          router.push({
            pathname: item.route as any,
            params,
          });
        }
      };
  
      return (
        <TouchableOpacity
          style={[
            styles.resultItem,
            { height: 'auto', justifyContent: 'center' },
            isLast && { borderBottomWidth: 0.5, borderBottomColor: '#000' }
          ]}
          onPress={handleItemPress}
          activeOpacity={0.7}
        >
          <Text 
            style={[
              styles.resultTitle,
              !hasDescription && { marginBottom: 0 }
            ]}
            numberOfLines={2}
            ellipsizeMode="tail"
          >
            {title}
          </Text>
          {hasDescription ? (
            <Text style={styles.resultDescription} numberOfLines={3} ellipsizeMode="clip">
              {cleanText(description)}
            </Text>
          ) : null}
        </TouchableOpacity>
      );
    };
  
    return (
      <SafeAreaProvider style={styles.container}>

        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.doneText}>{getTranslation('Global_Done').toUpperCase()}</Text>
          </TouchableOpacity>
          
        </View>
        <View style={styles.searchBarContainer}>
          <View style={styles.searchInputContainer}>
            <SearchIcon />
            <TextInput
              style={styles.searchInput}
              placeholder={getTranslation('Info_SearchBarLabel')}
              value={query}
              onChangeText={handleSearch}
            />
          </View>
        </View>
        <View style={styles.resultsListContainer}>
        <FlatList
          data={results}
          keyExtractor={(item, index) => `${item.id}-${String(item.route ?? '')}-${index}`}
          renderItem={({ item, index }) => renderItem({ item, index })}
          contentContainerStyle={styles.resultsList}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          bounces={true}
          alwaysBounceVertical={false}
        />
        </View>
      </SafeAreaProvider>
    );
}


const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#f1f7f6',
      marginTop: 50,
    },
    header: {
      height:45,
      flexDirection: 'row',
      justifyContent: 'flex-end',
      alignItems: 'center',
      paddingRight: 16,
      borderBottomWidth: 0.5,
      borderBottomColor: '#000000',
      backgroundColor: '#f1f7f6',
    },
    doneText: {
      fontFamily: fontFamily.regular,
      color: '#4A3880',
      fontWeight: '500',
      fontSize: 14,
    },
    searchBarContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 16,
      borderBottomWidth: 0,
      borderBottomColor: '#eee',
      backgroundColor: 'white',
    },
    searchInputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
      height: 60,
      borderRadius: 3,
      backgroundColor: '#fafafa',
      paddingRight: 10,
      paddingTop: 10,
      borderBottomWidth: 1,
      borderBottomColor: '#4A3880',
    },
    searchIcon: {
      marginRight: 8,
    },
    searchInput: {
      flex: 1,
      fontSize: 16,
      color: '#6C5BA0',
      borderBottomWidth: 0,
      borderBottomColor: '#4A3880',
    },
    resultsList: {
      paddingTop: 10,
      padding: 0,
      paddingBottom: 120,
    },
    resultItem: {
      borderTopWidth: 0.5,
      borderTopColor: '#000',
      paddingVertical: 20,
      paddingHorizontal: 16,
      paddingRight: 24,
      backgroundColor: '#ffffff',
      flexDirection: 'column',
    },
    resultTitle: {
      fontFamily: fontFamily.regular,
      color: '#4A3880',
      fontWeight: '500',
      fontSize: 16,
      marginBottom: 20,
      textAlign: 'left',
      alignSelf: 'stretch',
    },
    resultDescription: {
      fontFamily: fontFamily.regular,
      fontWeight: '400',
      color: '#333',
      fontSize: 14,
      lineHeight: 24,
      paddingBottom: 2,
      paddingRight: 16,
    },
    resultsListContainer: {
      flex: 1,
      backgroundColor: 'white',
    },
  });