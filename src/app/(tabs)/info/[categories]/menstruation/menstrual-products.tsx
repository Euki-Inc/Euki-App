import { Text } from '@/src/components/CustomText';
import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
// import { useNavigation, useRoute } from '@react-navigation/native';
import { HeaderWithBookmark } from '@/src/components/HeaderWithBookmark';
import { menstruationData, MenstruationKeys } from '@/src/data/menstruation-data';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { getLocales } from 'expo-localization';
import { I18n } from 'i18n-js';

import en from '@/src/lib/lang/en.json';
import es from '@/src/lib/lang/es.json';
import { router } from 'expo-router';

type NavigationProp = NativeStackNavigationProp<any>;

interface BookmarkParams {
  headerTitle?: string;
  backTitle?: string;
  mainImage?: any;
  source?: string;
  description?: string;
  sections?: Array<{
    id: number;
    title: string;
    content?: any;
  }>;
  [key: string]: any;
}

interface BookmarkData {
  title: string;
  description: string;
  route: keyof any;
  params: BookmarkParams;
}

interface Product {
  id: number;
  title: MenstruationKeys;
  description?: MenstruationKeys;
  image: any;
}

interface SectionDetails {
  title?: MenstruationKeys;
  sectionTitle?: MenstruationKeys;
  headerTitle?: MenstruationKeys;
  image?: any;
  description?: MenstruationKeys;
  products?: Product[];
}

const MenstrualProductsPage = () => {
  const sectionData = menstruationData.sections[3].details as SectionDetails;
  const i18n = new I18n({ en, es });
  const currentLanguage = getLocales()[0].languageCode || 'en';
  
  if (!sectionData || !sectionData.headerTitle || !sectionData.sectionTitle || !sectionData.products) return null;
  
  const products = sectionData.products as Product[];

  const handleProductPress = (productId: number) => {
    console.log('productId', productId);
    router.push(`/info/[categories]/menstruation/products/${productId}`);
    
    // navigation.navigate('MenstrualProductDetail', { productId, fromSurvey: false });
  };

  const getBookmarkData = (): BookmarkData => {
    return {
      title: 'menstrual_products',
      description: '',
      route: 'MenstrualProducts' as const,
      params: {
        headerTitle: 'back_button',
        backTitle: 'menstruation',
        mainImage: sectionData.image,
        description: '',
        translationKey: 'menstrual_products',
        sections: products.map(product => ({
          id: product.id,
          title: product.title,
          content: product.description || ''
        }))
      }
    };
  };

  return (
    <View style={styles.container}>
      <HeaderWithBookmark
        title={i18n.t('menstruation')}
        bookmarkData={getBookmarkData()}
      />

      <ScrollView 
        style={styles.content}
        contentContainerStyle={styles.scrollContentContainer}
        showsVerticalScrollIndicator={false}
        bounces={true}
        alwaysBounceVertical={false}
      >
        <Text style={styles.sectionTitle}>{i18n.t(sectionData.sectionTitle)}</Text>
        <View style={styles.grid}>
          {products.map((product) => (
            <Pressable 
              key={product.id} 
              style={styles.productCard}
              onPress={() => handleProductPress(product.id)}
            >
              <View style={styles.imageContainer}>
                <Image source={product.image} style={styles.productImage} />
              </View>
              <Text style={styles.productTitle}>
                {i18n.t(product.title)}
              </Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F6F6',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 16,
    borderBottomWidth: 1.5,
    borderBottomColor: 'rgba(0, 0, 0, 0.15)',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 16,
    color: '#4A3880',
    marginLeft: 16,
  },
  bookmarkContainer: {
    padding: 4,
  },
  content: {
    flex: 1,
  },
  scrollContentContainer: {
    paddingBottom: 120,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'SFProText-Regular',
    fontWeight: '400',
    lineHeight: 30,
    color: '#000',
    marginVertical: 16,
    paddingHorizontal: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    justifyContent: 'space-between',
  },
  productCard: {
    width: '48%',
    height: 194,
    marginBottom: 16,
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 4,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  imageContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  productImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
  },
  productTitle: {
    fontFamily: 'SFProText-Medium',
    fontSize: 16,
    lineHeight: 20,
    color: '#45359D',
    textAlign: 'center',
    fontWeight: '500'
  },
});

export default MenstrualProductsPage; 