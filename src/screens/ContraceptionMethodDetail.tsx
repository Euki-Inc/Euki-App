import ContraceptionLayout from '@/src/components/layout/ContraceptionLayout';
import ExpandableSectionsLayout from '@/src/components/layout/ExpandableSectionLayout';
import { contraceptionData } from '@/src/data/contraception-data';
import en from '@/src/lib/lang/en.json';
import es from '@/src/lib/lang/es.json';
import { getLocales } from 'expo-localization';
import { I18n } from 'i18n-js';
import React from 'react';


const ContraceptionMethodDetailPage = ({ methodId, fromQuiz, backTitle }: { methodId: number; fromQuiz: boolean, backTitle?: string }) => {
//   const route = useRoute();
//   const routeParams = route.params as { methodId: number; fromBookmark?: boolean; expandedItemId?: string; fromQuiz?: boolean; backTitle?: string };
//   const methodId = routeParams.methodId;

  const i18n = new I18n({ en, es });
  i18n.locale = getLocales()[0].languageCode || 'en';           
  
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
        title={fromQuiz ? i18n.t('quiz') : i18n.t("back_title")}
        sectionTitle={i18n.t(method.title)}
        mainImage={method.image}
        source={i18n.t('source_format') + i18n.t(method.details?.source || '')}
        description=""
        sections={method.details.subSections.map(section => ({
          ...section,
          title: i18n.t(section.title),
          content: i18n.t(section.content),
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
      title={backTitle ? i18n.t(backTitle) : i18n.t('information')}
      sectionTitle={i18n.t(method.title)}
      mainImage={method.image}
      description={method.details?.description ? i18n.t(method.details.description) : ''}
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