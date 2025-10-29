import { Text } from '@/src/components/CustomText';
import { HtmlRender } from '@/src/components/HtmlReader';
import { Icon } from '@/src/components/Icons';
import { IconPaths } from '@/src/constants/iconPaths';
import * as en from '@/src/lib/lang/en.json';
import * as es from '@/src/lib/lang/es.json';
import { isBookmarkInStorage, toggleBookmarkInStorage } from '@/src/utils/bookmarksHelpers';
import { getLocales } from 'expo-localization';
import { I18n } from 'i18n-js';
import React, { useEffect, useState } from 'react';
import { Dimensions, Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
const { width: screenWidth } = Dimensions.get('window');


const HORIZONTAL_PADDING = 16;
const IMAGE_HEIGHT = 550;

interface AccordionSectionProps {
  title: string;
  content: string;
  image?: {
    source: any;
    caption: string;
  };
  id: string;
  bookmarkData?: {
    title: string;
    description: string;
    route: keyof any;
    params?: Record<string, any>;
    fromBookmark?: boolean;
    expandedItemId?: string;
  };
  isExpanded: boolean;
  onExpand: (id: string) => void;
  titleKey?: string;
  contentKey?: string;
  expandedItemId?: string;
  withoutChanges?: boolean;
  sectionTitle?: string;
  isFirst?: boolean;
  isLast?: boolean;
}

const AccordionSection = ({ 
  title, 
  content, 
  image, 
  bookmarkData,
  isExpanded,
  id,
  onExpand,
  titleKey,
  contentKey,
  sectionTitle,
  isFirst,
  isLast
}: AccordionSectionProps) => {
  const i18n = new I18n({ en, es });
  // Set the locale once at the beginning of your app.
i18n.locale = getLocales()[0].languageCode || 'en';
  const [currentPage, setCurrentPage] = useState(0);
  const BOOKMARKS_STORAGE_KEY = 'euki-bookmarks';
  const [isBookmarked, setIsBookmarked] = useState(false);
  const SECTIONS_WITHOUT_BULLETS = 'Observación de la fertilidad';
  const SUBSECTION_WITH_BULLETS_KEY = 'positive_negative_effect';


  useEffect(() => {
    if (!bookmarkData?.route) return;
    if(!isExpanded) return;
    const checkBookmark = async () => {
      const exists = await isBookmarkInStorage({
        route: bookmarkData.route,
        params: bookmarkData.params,
        expandedItemId: id
      });
      setIsBookmarked(exists);
    };
    checkBookmark();
  }, [bookmarkData, isExpanded]);

  const handleBookmarkToggle = async () => {

    if (!bookmarkData) {
      console.error('❌ No se puede guardar bookmark sin datos', {
        title,
        bookmarkData
      });
      return;
    }
    try {
      const bookmarkDataToSend = {
        title: titleKey || title,
        description: contentKey || content,
        route: bookmarkData.route,
        params: bookmarkData.params,
        expandedItemId: id
      };
      const newIsBookmarked = await toggleBookmarkInStorage(bookmarkDataToSend, isBookmarked);
      setIsBookmarked(newIsBookmarked);
    } catch (error) {
      console.error('❌ Error al manejar bookmark:', error);
    }
  };

  const items = contentKey ? i18n.t(contentKey).split('\n') : content.split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .map(line => line.replace(/^[-•]\s*/, ''));

  const carouselData = [
    {
      image: i18n.locale  === 'es' ? 
        require('@/src/assets/images/reproductive_organs_ES.png') :
        require('@/src/assets/images/reproductive_organs_EN.png'),
      caption: i18n.t('whole_body_look')
    },
    {
      image: i18n.locale  === 'es' ? 
        require('@/src/assets/images/reproductive_organs2_ES.png') :
        require('@/src/assets/images/reproductive_organs2_EN.png'),
      caption: i18n.t('closer_body_look')
    },
    {
      image: i18n.locale  === 'es' ? 
        require('@/src/assets/images/reproductive_organs3_ES.png') :
        require('@/src/assets/images/reproductive_organs3_EN.png'),
      caption: i18n.t('outside_body_look')
    }
  ];

  return (
    <View style={styles.container}>
      <Pressable 
        style={[styles.header, isExpanded && styles.headerExpanded]} 
        onPress={() => onExpand(id)}
      >
        <Text style={styles.title}>{ titleKey ? i18n.t(titleKey) : title}</Text>
        {isExpanded ? (
          <Pressable style={styles.bookmarkButton} hitSlop={8} onPress={handleBookmarkToggle}>
            <Icon 
                path={isBookmarked ? IconPaths.bookmarkFilled : IconPaths.bookmark}
                size={24}
                color={'#614FC2'}
                fill={isBookmarked ? '#614FC2' : 'none'}
                strokeWidth={isBookmarked ? 0 : 2}
              />
          </Pressable>
        ) : (
          <Icon path={IconPaths.down} size={20} color="#614FC2" />
        )}
      </Pressable>
      {(isExpanded) && (
        <View style={styles.expandedContent}>
          <HtmlRender
            htmlText={content || ''}
          />
          {/* <BulletText 
            items={items} 
            showBullets={
              title === getTranslation(translations, SUBSECTION_WITH_BULLETS_KEY) && 
              sectionTitle != SECTIONS_WITHOUT_BULLETS
            }
          /> */}
          {image && (
            <View style={styles.carouselWrapper}>
              <ScrollView 
                horizontal 
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                style={styles.carousel}
                scrollEventThrottle={16}
                snapToInterval={screenWidth}
                decelerationRate="fast"
                snapToAlignment="center"
                bounces={false}
              >
                {carouselData.map((item, index) => (
                  <View key={index} style={styles.slideContainer}>
                    <View style={styles.card}>
                      <View style={styles.imageWrapper}>
                        <Image 
                          source={item.image}
                          style={styles.image}
                          resizeMode="cover"
                        />
                      </View>
                      <View style={styles.captionContainer}>
                        <Text style={styles.caption}>{item.caption}</Text>
                      </View>
                    </View>
                  </View>
                ))}
              </ScrollView>
              <View style={styles.paginationDots}>
                {carouselData.map((_, index) => (
                  <View
                    key={index}
                    style={[
                      currentPage === index ? styles.activeDot : styles.dot,
                      { backgroundColor: currentPage === index ? '#4A3880' : '#D9D9D9' }
                    ]}
                  />
                ))}
              </View>
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderTopWidth: 0.25,
    borderTopColor: '#000000',
    borderBottomWidth: 0.25,
    borderBottomColor: '#000000',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    paddingVertical: 20,
    width: '100%',
    minHeight: 80,
  },
  headerExpanded: {
    // Sin cambios cuando está expandido
  },
  
  title: {
    fontSize: 16,
    fontFamily: 'SFProText-Medium',
    fontWeight: '500',
    lineHeight: 24,
    color: '#45359D',
    flex: 1,
    marginRight: 16,
  },
  expandedContent: {
    backgroundColor: 'white',
    paddingVertical: 16,
    paddingHorizontal: 16,
    position: 'relative',
    zIndex: 1,
  },
  carouselWrapper: {
    width: '100%',
    alignItems: 'center',
    marginTop: 16,
  },
  carousel: {
    width: screenWidth,
  },
  slideContainer: {
    width: screenWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: screenWidth - 16,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  imageWrapper: {
    width: '100%',
    backgroundColor: '#1F1F1F',
    alignSelf: 'center',
    borderRadius: 12,
    // Sin height ni aspectRatio aquí
  },
  image: {
    width: '100%',
    aspectRatio: 0.75, // Ajusta esto si la imagen tiene otra relación
    resizeMode: 'contain',
    height: undefined,
    alignSelf: 'center',
  },
  captionContainer: {
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderBottomWidth: 1.5,
    borderColor: 'rgba(0, 0, 0, 0.1)',
  },
  caption: {
    fontSize: 14,
    color: '#000000',
    padding: 16,
    paddingTop: 12,
    paddingBottom: 20,
    lineHeight: 20,
    textAlign: 'left',
  },
  paginationDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 8,
  },
  dot: {
    width: 20,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 4,
  },
  activeDot: {
    width: 20,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 4,
  },
  bookmarkButton: {
    padding: 4,
  },

});

export default AccordionSection; 