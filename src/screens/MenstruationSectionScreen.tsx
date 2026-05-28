import ExpandableSection from '@/src/components/accordion/AccordionSection';
import ExpandableSectionsLayout from '@/src/components/layout/ExpandableSectionLayout';
import MenstruationLayout from '@/src/components/layout/MenstruationLayout';
import ResourcesLayout from '@/src/components/layout/ResourcesLayout';
import { menstruationData } from '@/src/data/menstruation-data';
import { getCurrentLocale, getTranslation } from '@/src/translations/getTranslation';
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

type SectionType = 
  | 'menstrual_cycle'
  | 'menarquia'
  | 'menopausia'
  | 'Info-Menstruation-Accordions_SymptomManagementTitle'
  | 'Info-Menstruation-Accordions_DisordersTitle'
  | 'Info-Menstruation-Accordions_MenstruationFAQsTitle'
  | 'resources';

interface MenstruationSectionPageProps {
  type: SectionType;
}

interface Section {
  id: number;
  title: string;
  content: string;
  image?: {
    source: any;
    caption: string;
  };
  titleKey?: string;
  contentKey?: string;
}

interface ResourceSection {
  id: number;
  title: string;
  links: Array<{
    text: string;
    url: string;
  }>;
}

const MenstruationSectionPage = ({ type }: MenstruationSectionPageProps) => {
  const [expandedIndex, setExpandedIndex] = useState<{isExpanded: boolean, id: string}>({isExpanded: false, id: ''});
  const [withoutChanges, setWithoutChanges] = useState(false);

  const scrollViewRef = useRef<ScrollView>(null);
  const sectionRefs = useRef<View[]>([]);

  const routeParams = useLocalSearchParams();
  console.log('routeParams', routeParams);
  console.log("language code", getCurrentLocale());
  
  const getSectionData = (sectionType: SectionType) => {
    console.log('Menstruation Section Page sectionType', sectionType)
    switch(sectionType) {
      case 'menarquia': {
        const details = menstruationData.sections[1].details;
        if (!details || !details.subSections) return null;
        
        const subSection = details.subSections[0];
        if (!subSection || !subSection.details || !subSection.details.subSections) return null;
        
        return {
          title: getTranslation('Info-Menstruation_MenstruationCardLabel'),
          sectionTitle: getTranslation('Info-Menstruation-Accordions_FirstToLastCard1Title'),
          mainImage: require('@/src/assets/images/menarquia.png'),
          description: getTranslation('Info-Menstruation-Accordions_FirstToLastCard1Content'),
          sections: subSection.details.subSections,
          customBookmarkParams: {
            route: 'Menarquia',
            backTitle: 'Info-Menstruation-Accordions_FirstToLastTitle',
            headerTitle: 'Info-Menstruation-Accordions_FirstToLastCard1Title',
            description: 'Info-Menstruation-Accordions_FirstToLastCard1Content',
            title: 'Info-Menstruation-Accordions_FirstToLastCard1Title',
            mainImage: require('@/src/assets/images/menarquia.png'),
            translationKey: 'Info-Menstruation-Accordions_FirstToLastCard1Title',
            descriptionKey: 'Info-Menstruation-Accordions_FirstToLastCard1Content'
          }
        };
      }
      case 'menopausia': {
        const details = menstruationData.sections[1].details;
        if (!details || !details.subSections) return null;
        
        const subSection = details.subSections[1];
        if (!subSection || !subSection.details || !subSection.details.subSections) return null;
        
        return {
          title: getTranslation('Info-Menstruation_MenstruationCardLabel'),
          sectionTitle: getTranslation('Info-Menstruation-Accordions_FirstToLastCard2Title'),
          mainImage: require('@/src/assets/images/menopausia.png'),
          description: getTranslation('Info-Menstruation-Accordions_FirstToLastCard2Content'),
          sections: subSection.details.subSections,
          customBookmarkParams: {
            route: 'Menopausia',
            backTitle: 'Info-Menstruation-Accordions_FirstToLastTitle',
            headerTitle: 'Info-Menstruation-Accordions_FirstToLastCard2Title',
            description: 'Info-Menstruation-Accordions_FirstToLastCard2Content',
            title: 'Info-Menstruation-Accordions_FirstToLastCard2Title',
            mainImage: require('@/src/assets/images/menopausia.png'),
            translationKey: 'Info-Menstruation-Accordions_FirstToLastCard2Title',
            descriptionKey: 'Info-Menstruation-Accordions_FirstToLastCard2Content'
          }
        };
      }
      case 'Info-Menstruation-Accordions_SymptomManagementTitle':
        const symptomData = menstruationData.sections[4].details!;
        return {
          title: getTranslation('Info-Menstruation_MenstruationCardLabel'),
          sectionTitle: getTranslation(menstruationData.sections[4].title),
          mainImage: symptomData.image,
          description: getTranslation('Info-Menstruation-Accordions_SymptomManagementContent'),
          sections: symptomData.subSections || []
        };
      case 'Info-Menstruation-Accordions_DisordersTitle':
        const disordersData = menstruationData.sections[5].details!;
        return {
          title: getTranslation('Info-Menstruation_MenstruationCardLabel'),
          sectionTitle: getTranslation(menstruationData.sections[5].title),
          mainImage: disordersData.image,
          description: getTranslation('menstruation_related_disorders_content'),
          sections: disordersData.subSections || []
        };
      case 'Info-Menstruation-Accordions_MenstruationFAQsTitle':
        const faqsData = menstruationData.sections[6].details!;
        return {
          title: getTranslation('Info-Menstruation_MenstruationCardLabel'),
          sectionTitle: getTranslation(menstruationData.sections[6].title),
          mainImage: faqsData.image,
          description: '',
          sections: faqsData.subSections || []
        };
      default:
        return null;
    }
  };
  
  if (type === 'menstrual_cycle') {
    const cycleData = menstruationData.sections[0].details!;
    const sections = cycleData.subSections?.map(section => ({
      id: section.id,
      title: getTranslation(section.title),
      content: getTranslation(section.content),
      image: section.image ? {
        source: section.image.source,
        caption: getTranslation(section.image.caption)
      } : undefined,
      isExpandable: true,
      titleKey: section.title,
      contentKey: section.content,
      expandedItemId: section.id.toString() || routeParams?.expandedItemId
    })) || [];

    return (
      <ExpandableSectionsLayout
        title={ getTranslation('Info-Menstruation_MenstruationHeader')}
        sectionTitle={getTranslation(menstruationData.sections[0].title)}
        mainImage={cycleData.image}
        description={getTranslation(cycleData.description || '')}
        sections={sections}
        backTitle="Info-Menstruation_MenstruationCardLabel"
        source=""
        bookmarkData={{
          title: menstruationData.sections[0].title,
          description: cycleData.description || '',
          route: 'MenstrualCycle',
          params: {
            headerTitle: menstruationData.sections[0].title,
            backTitle: 'Info-Menstruation_MenstruationCardLabel',
            mainImage: cycleData.image,
            description: cycleData.description || '',
          },
          fromBookmark: routeParams?.fromBookmark ? routeParams?.fromBookmark : false,
          expandedItemId: routeParams?.expandedItemId
        }}
        expandedItemId={routeParams?.fromBookmark ? routeParams?.expandedItemId : sections[0].expandedItemId} 
        withoutChanges={withoutChanges}
      />
    );
  }

  if (type === 'resources') {
    const resourcesData = menstruationData.sections[7].details!;
    const sections = (resourcesData.resources || []).map(resource => ({
      id: resource.id,
      title: getTranslation(resource.title),
      links: resource.links
    }));

    return (
      <ResourcesLayout
        title={ getTranslation('Info-Menstruation_MenstruationCardLabel')}
        sectionTitle={getTranslation(menstruationData.sections[7].title)}
        mainImage={resourcesData.image}
        description={getTranslation('menstruation_resources_content')}
      />
    );
  }

  const data = getSectionData(type);
  if (!data) return null;

  const sections = data.sections.map(section => ({
    id: section.id,
    title: getTranslation(section.title),
    content: getTranslation(section.content),
    image: section.image && {
      source: section.image.source,
      caption: getTranslation(section.image.caption)
    },
    titleKey: section.title,
    contentKey: section.content
  }));

  // Generar bookmarkData si existe customBookmarkParams
  let bookmarkData = undefined;
  if (data.customBookmarkParams) {
    bookmarkData = {
      title: data.customBookmarkParams.title || data.sectionTitle,
      description: data.customBookmarkParams.description || data.description || '',
      route: data.customBookmarkParams.route as any,
      params: { ...data.customBookmarkParams }
    };
  }

  const handleExpand = (id: string) => {
    if (expandedIndex?.id === id) {
      setExpandedIndex({isExpanded: false, id: ''});
      return;
    }

    const index = sections.findIndex(section => section.id === parseInt(id));

    setExpandedIndex({isExpanded: true, id: id});
    
    setTimeout(() => {
      sectionRefs.current[index]?.measureLayout(
        scrollViewRef.current as any,
        (x, y) => {
          scrollViewRef.current?.scrollTo({
            y: y,
            animated: true
          });
        },
        () => console.log('measurement failed')
      );
    }, 50);
  };

  useEffect(() => {
    if (routeParams?.fromBookmark) {
      setExpandedIndex({isExpanded: true, id: routeParams?.expandedItemId || ''});
    }
  }, [routeParams?.fromBookmark]);

  return (
    <MenstruationLayout
      title={data.title}
      sectionTitle={data.sectionTitle}
      mainImage={data.mainImage}
      description={data.description}
      bookmarkData={bookmarkData}
      scrollViewRef={scrollViewRef}
    >
      
      {sections.map((section, index) => (
        <View key={section.id}>
          <ExpandableSection
            title={section.title}
            content={section.content}
            image={section.image}
            bookmarkData={bookmarkData}
            id={section.id.toString()}
            isExpanded={expandedIndex.isExpanded && expandedIndex.id === section.id.toString()}
            onExpand={() => handleExpand(section.id.toString())}
            titleKey={section.titleKey}
            contentKey={section.contentKey}
            isFirst={index === 0}
            isLast={index === sections.length - 1}
          />
        </View>
      ))}
    </MenstruationLayout>
  );
};

const styles = StyleSheet.create({
  section: {
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
    color: '#000',
  },
  sectionContent: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
    marginBottom: 16,
  },
  sectionImage: {
    width: '100%',
    height: 200,
    resizeMode: 'contain',
    marginBottom: 8,
  },
  imageCaption: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default MenstruationSectionPage; 