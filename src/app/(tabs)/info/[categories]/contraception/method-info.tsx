import { Text } from '@/src/components/CustomText';
import ContraceptionLayout from '@/src/components/layout/ContraceptionLayout';
import { contraceptionData } from '@/src/data/contraception-data';
import en from '@/src/lib/lang/en.json';
import es from '@/src/lib/lang/es.json';
import { getImageRequire } from '@/src/utils/imageMapper';
import { getLocales } from 'expo-localization';
import { router } from 'expo-router';
import { I18n } from 'i18n-js';
import React from 'react';
import { Dimensions, Image, Pressable, StyleSheet, View } from 'react-native';

const MARGIN = 12;
const CARDS_PER_ROW = 2;
const screenWidth = Dimensions.get('window').width;
const cardWidth = (screenWidth - MARGIN * (CARDS_PER_ROW + 1)) / CARDS_PER_ROW;

const ContraceptionInfoPage = () => {
  const i18n = new I18n({ en, es });
  i18n.locale = getLocales()[0].languageCode || 'en';
  const methodsData = contraceptionData.sections[1]; 
//   const backTitle = (params as {backTitle?: string}).backTitle;

  const handleMethodPress = (methodId: number) => {
    const method = methodsData.details?.products?.find(p => p.id === methodId);
    if (!method) return;
    
    router.push(`/(tabs)/info/[categories]/contraception/compare-methods/${methodId}?fromQuiz=false` as any);
  };

  return (
    <ContraceptionLayout
      title={i18n.t(contraceptionData.headerTitle)}
      sectionTitle={i18n.t('method_information')}
      bookmarkData={{
        title: 'method_information',
        description: methodsData.details?.description || '',
        route: 'ContraceptionInfo',
        params: {
          backTitle: 'contraception',
          mainImage: getImageRequire('@/src/assets/images/contraceptionIcon.png')
        }
      }}
    >
      <View style={[styles.gridContainer, { padding: MARGIN }]}>
        {methodsData.details?.products?.map((method) => (
          <Pressable
            key={method.id}
            style={[
              styles.gridItem,
              {
                width: '48%',
              },
            ]}
            onPress={() => handleMethodPress(method.id)}
          >
            <Image source={getImageRequire(method.image)} style={styles.methodImage} />
            <Text style={styles.methodTitle}>
              {i18n.t(method.title)}
            </Text>
          </Pressable>
        ))}
      </View>
    </ContraceptionLayout>
  );
};

const styles = StyleSheet.create({
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    height: 194,
    marginBottom: 12,
    borderRadius: 4,
    padding: 16,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  methodImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    marginBottom: 12,
  },
  methodTitle: {
    fontFamily: 'SFProText-Medium',
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 20,
    textAlign: 'center',
    color: '#45359D',
  },
});

export default ContraceptionInfoPage; 