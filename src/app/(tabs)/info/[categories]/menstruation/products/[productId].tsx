import ExpandableSectionsLayout from '@/src/components/layout/ExpandableSectionLayout';
import { menstruationData } from '@/src/data/menstruation-data';
import en from '@/src/lib/lang/en.json';
import es from '@/src/lib/lang/es.json';
import { getLocales } from 'expo-localization';
import { useLocalSearchParams } from 'expo-router';
import { I18n } from 'i18n-js';
import React from 'react';

const MenstrualProductDetailPage = () => {
//TODO:  Find ways to pass fromSurvey and fromSearch to the HeaderWithBookmark. 
  const { productId } = useLocalSearchParams();
  console.log('productId from dynamic route', productId, typeof productId);

  const i18n = new I18n({ en, es });
  i18n.locale = getLocales()[0].languageCode || 'en';
  
  const sectionData = menstruationData.sections[3].details;
  console.log('sectionData', sectionData);
  const product = sectionData?.products?.find(p => p.id.toString() === productId);
  console.log('product', product);

  if (!product || !product.details || !sectionData || !sectionData.title) return null;

  const bookmarkData = {
    title: product.title,
    description: product.details.description,
    route: 'MenstrualProductDetail' as keyof any,
    params: {
      productId
    },
    // expandedItemId: routeParams?.expandedItemId 
  };

  return (
    <ExpandableSectionsLayout
      title={i18n.t(sectionData.title)}
      sectionTitle={i18n.t(product.title)}
      mainImage={product.image}
      description=""
      source=""
      sections={product.details.subSections.map(section => ({
        ...section,
        title: i18n.t(section.title),
        content: i18n.t(section.content),
        titleKey: section.title,
        contentKey: section.content
      }))}
      bookmarkData={bookmarkData}
    //   fromSurvey={fromSurvey}
    //   fromSearch={fromSearch}
    />
  );
};

export default MenstrualProductDetailPage; 