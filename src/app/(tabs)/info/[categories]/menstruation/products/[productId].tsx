import ExpandableSectionsLayout from '@/src/components/layout/ExpandableSectionLayout';
import { menstruationData } from '@/src/data/menstruation-data';
import { getTranslation } from '@/src/translations/getTranslation';
import { useLocalSearchParams } from 'expo-router';
import React from 'react';

const MenstrualProductDetailPage = () => {
//TODO:  Find ways to pass fromSurvey and fromSearch to the HeaderWithBookmark. 
  const { productId } = useLocalSearchParams();
  
  const sectionData = menstruationData.sections[3].details;
  const product = sectionData?.products?.find(p => p.id.toString() === productId);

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
      title={getTranslation(sectionData.title)}
      sectionTitle={getTranslation(product.title)}
      mainImage={product.image}
      description=""
      source=""
      sections={product.details.subSections.map(section => ({
        ...section,
        title: getTranslation(section.title),
        content: getTranslation(section.content),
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