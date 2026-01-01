import ContraceptionLayout from '@/src/components/layout/ContraceptionLayout';
import ExpandableSectionsLayout from '@/src/components/layout/ExpandableSectionLayout';
import { contraceptionData } from '@/src/data/contraception-data';
import { getTranslation } from '@/src/translations/getTranslation';
import React from 'react';


const ContraceptionMethodDetailPage = ({ methodId, fromQuiz, backTitle }: { methodId: number; fromQuiz: boolean, backTitle?: string }) => {
//   const route = useRoute();
//   const routeParams = route.params as { methodId: number; fromBookmark?: boolean; expandedItemId?: string; fromQuiz?: boolean; backTitle?: string };
//   const methodId = routeParams.methodId;

  
  let method;
  for (const section of contraceptionData.sections) {
    if (section.details?.products) {
      method = section.details.products.find(p => p.id === methodId);
      if (method) break;
    }
  }

  if (!method) return null;


  if (method.details?.subSections) {

    return (
      <ExpandableSectionsLayout
        title={fromQuiz ? getTranslation('quiz') : getTranslation("back_title")}
        sectionTitle={getTranslation(method.title)}
        mainImage={method.image}
        source={getTranslation('source_format') + getTranslation(method.details?.source || '')}
        description=""
        sections={method.details.subSections.map(section => ({
          ...section,
          title: getTranslation(section.title),
          content: getTranslation(section.content),
          titleKey: section.title,
          contentKey: section.content
        }))}
        backTitle="contraception"
        bookmarkData={{
          title: method.title,
          description: method.details?.description || '',
          route: 'ContraceptionMethodDetail',
          params: {
            methodId,
            backTitle: 'contraception',
            mainImage: method.image
          },
        //   fromBookmark: routeParams.fromBookmark || false,
        //   expandedItemId: routeParams.expandedItemId
        }}
      />
    );
  }

  return (
    <ContraceptionLayout
      title={backTitle ? getTranslation(backTitle) : getTranslation('information')}
      sectionTitle={getTranslation(method.title)}
      mainImage={method.image}
      description={method.details?.description ? getTranslation(method.details.description) : ''}
      bookmarkData={{
        title: method.title,
        description: method.details?.description || '',
        route: 'ContraceptionMethodDetail',
        params: {
          methodId,
          backTitle: 'contraception',
          mainImage: method.image
        }
      }}
    />
  );
};

export default ContraceptionMethodDetailPage; 