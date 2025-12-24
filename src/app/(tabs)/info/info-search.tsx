import { SearchIcon } from '@/src/assets/images/svg/SearchIcon';
import { INFO_SECTION_SEARCH_DATA } from '@/src/data/info-search-data';
import en from '@/src/lib/lang/en.json';
import es from '@/src/lib/lang/es.json';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { I18n } from 'i18n-js';
import React, { useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
        
interface SearchDataItem {
    id: string;
    titleKey: string;
    descriptionKey: string;
    route?: keyof any;
    params?: Record<string, any>;
    expandedItemId?: string | number;
    timestamp?: number;
  }

export default function InfoSearchScreen() {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<SearchDataItem[]>([]);
    const [jsonOutput, setJsonOutput] = useState('');
    const i18n = new I18n({ en, es });
  
    // Function to clean text removing HTML tags and content between <>
    const cleanText = (text: string) => {
      if (!text) return '';
      // Remove HTML tags and content between <>
      return text.replace(/<[^>]*>/g, '').trim();
    };


    const getTranslation = (key: string) => {
      return i18n.t(key);
    };  
  
    const handleSearch = (text: string) => {
      setQuery(text);
      if (text.trim() === '') {
        setResults([]);
      } else {
        const filtered = INFO_SECTION_SEARCH_DATA
          .map(item => {
            const title = i18n.t(item.titleKey) || '';
            const description = i18n.t(item.descriptionKey) || '';
            const inTitle = title.toLowerCase().includes(text.toLowerCase());
            const inDescription = description.toLowerCase().includes(text.toLowerCase());
            let score = 0;
            if (inTitle) score += 2;
            if (inDescription) score += 1;
            return score > 0 ? { ...item, score } : null;
          })
          .filter((item): item is (SearchDataItem & { score: number }) => item !== null)
          .sort((a, b) => b.score - a.score)
          .map(({ score, ...rest }) => rest);
        setResults(filtered);
      }
    };
  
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
      const title = i18n.t(item.titleKey);
      const description = i18n.t(item.descriptionKey);
      const hasDescription = !!description;
      const isLast = index === results.length - 1;
  
      const handleItemPress = () => {
        if (item.route) {
            //TODO: HERE ADD LOGIC to store searched items in State management Zustand
          console.log('🚀 Navegando a:', item.route);
          console.log('🚀 Parámetros:', {
            ...item.params,
            headerTitle: item.params?.headerTitle || title,
            backTitle: 'back_button',
            mainImage: item.params?.mainImage,
            expandedItemId: item.expandedItemId?.toString() || null,
            fromBookmark: true
          } );

          console.log('ROUTE from info-search:', item.route);
          router.push(item.route);
        //   (navigation.navigate as any)(item.route, {
        //     ...item.params,
        //     headerTitle: item.params?.headerTitle || title,
        //     backTitle: 'back_button',
        //     mainImage: item.params?.mainImage,
        //     expandedItemId: item.expandedItemId?.toString() || null,
        //     fromBookmark: true
        //   });
        }
      };
  
      return (
        <TouchableOpacity
          style={[
            styles.resultItem,
            { height: 140, justifyContent: 'center' },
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
        {/* <TouchableOpacity
          style={{ backgroundColor: '#4A3880', padding: 10, margin: 10, borderRadius: 8 }}
          onPress={generateSearchDataFromBookmarks}
        >
          <Text style={{ color: 'white', textAlign: 'center' }}>Generar DATA para InfoSectionSearchData.ts</Text>
        </TouchableOpacity> */}
        {/* {jsonOutput.length > 0 && (
          <TextInput
            style={{
              height: 300,
              borderColor: '#4A3880',
              borderWidth: 1,
              margin: 10,
              padding: 10,
              color: '#333',
              backgroundColor: '#fafafa',
              fontSize: 13,
            }}
            value={jsonOutput}
            editable
            multiline
            selectTextOnFocus
          />
        )} */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.doneText}>{i18n.t('done').toUpperCase()}</Text>
          </TouchableOpacity>
          
        </View>
        <View style={styles.searchBarContainer}>
          <View style={styles.searchInputContainer}>
            <SearchIcon />
            <TextInput
              style={styles.searchInput}
            //   placeholder={getTranslation(translations, 'search')}
              value={query}
              onChangeText={handleSearch}
            />
          </View>
        </View>
        <View style={styles.resultsListContainer}>
        <FlatList
          data={results}
          keyExtractor={item => item.id}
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
      fontFamily: 'SFProText-Regular',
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
      fontFamily: 'SFProText-Regular',
      color: '#4A3880',
      fontWeight: '500',
      fontSize: 16,
      marginBottom: 20,
      textAlign: 'left',
      alignSelf: 'stretch',
    },
    resultDescription: {
      fontFamily: 'SFProText-Regular',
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