import AccordionSection from '@/src/components/accordion/AccordionSection';
import MenstruationLayout from '@/src/components/layout/MenstruationLayout';
import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, View } from 'react-native';

interface BookmarkData {
  title: string;
  description: string;
  route: keyof any;
  fromBookmark?: boolean;
  expandedItemId?: string;
  params: {
    headerTitle?: string;
    backTitle?: string;
    mainImage?: any;
    [key: string]: any;
  };
}

interface ExpandableSectionsLayoutProps {
  title: string;
  sectionTitle: string;
  mainImage: any;
  source: string;
  description: string;
  sections: Array<{
    id: number;
    title: string;
    content: string;
    image?: {
      source: any;
      caption: string;
    };
    titleKey?: string;
    contentKey?: string;
  }>;
  backTitle?: string;
  bookmarkData?: BookmarkData;
  expandedItemId?: string;
  withoutChanges?: boolean;
  fromBookmark?: boolean;
  fromSurvey?: boolean;
  fromSearch?: boolean;
}


const ExpandableSectionsLayout = ({
  title,
  sectionTitle,
  mainImage,
  source,
  description,
  sections,
  backTitle,
  bookmarkData,
  expandedItemId,
  withoutChanges,
  fromBookmark,
  fromSurvey,
  fromSearch
}: ExpandableSectionsLayoutProps) => {
  const [expandedIndex, setExpandedIndex] = useState<{isExpanded: boolean, id: string}>({isExpanded: false, id: ''});
  const scrollViewRef = useRef<ScrollView>(null);
  const sectionRefs = useRef<View[]>([]);

  const handleExpand = (id: string) => {
    if (expandedIndex?.id === id) {
      setExpandedIndex({isExpanded: false, id: ''});
      return;
    }
    
    setExpandedIndex({isExpanded: true, id: id});
    animationItemExpanded(id);
  };

  const animationItemExpanded = (id: string) => {
    const index = sections.findIndex(section => section.id === parseInt(id));
    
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
  }

  useEffect(() => {
    if (bookmarkData?.expandedItemId) {
      setExpandedIndex({isExpanded: true, id: bookmarkData.expandedItemId});
    }
  }, [bookmarkData?.expandedItemId]);

  return (
    <MenstruationLayout
      title={title}
      sectionTitle={sectionTitle}
      mainImage={mainImage}
      description={description}
      scrollViewRef={scrollViewRef}
      source={source}
      bookmarkData={bookmarkData}
      fromSurvey={fromSurvey}
      fromSearch={fromSearch}
    >
            {sections.map((section, index) => (
        <View
          key={section.id}
          ref={ref => (sectionRefs.current[index] = ref as View)}
          style={{ margin: 0, padding: 0 }}
        >
          <AccordionSection
              title={section.title}
              content={section.content}
              image={section.image}
              isExpanded={expandedIndex.isExpanded && expandedIndex.id === index.toString()}
              onExpand={() => handleExpand(index.toString())}
              bookmarkData={bookmarkData}
              id={index.toString()}
              titleKey={section.titleKey}
              contentKey={section.contentKey}
              expandedItemId={expandedItemId}
              withoutChanges={withoutChanges}
              sectionTitle={sectionTitle}
              isFirst={index === 0}
              isLast={index === sections.length - 1}
            />
          </View>
        ))}
    </MenstruationLayout>
  );
};

export default ExpandableSectionsLayout; 