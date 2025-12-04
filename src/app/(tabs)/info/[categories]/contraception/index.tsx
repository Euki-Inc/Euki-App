import { NextIcon } from '@/src/assets/images/svg/NextIcon';
import { Text } from '@/src/components/CustomText';
import { HeaderWithBookmark } from '@/src/components/HeaderWithBookmark';
import { HtmlRender } from '@/src/components/HtmlReader';
import { contraceptionData, ContraceptionKeys } from '@/src/data/contraception-data';
import en from '@/src/lib/lang/en.json';
import es from '@/src/lib/lang/es.json';
import { getImageRequire } from '@/src/utils/imageMapper';
import { getLocales } from 'expo-localization';
import { router } from 'expo-router';
import { I18n } from 'i18n-js';
import React from 'react';
import {
    Image,
    Platform,
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    View,
} from 'react-native';

interface SubSection {
  id: number;
  title: ContraceptionKeys;
  content: ContraceptionKeys | ContraceptionKeys[];
  isExpandable: boolean;
  image?: {
    source: any;
    caption: ContraceptionKeys;
  };
  details?: {
    headerTitle?: ContraceptionKeys;
    sectionTitle?: ContraceptionKeys;
    image?: any;
    description?: ContraceptionKeys;
    subSections?: SubSection[];
    items?: Array<{
      id: number;
      title: ContraceptionKeys;
      image: any;
    }>;
  };
}

interface Section {
  id: number;
  title: ContraceptionKeys;
  content: Array<Record<string, never>>;
  route?: keyof any;
  details?: {
    title?: ContraceptionKeys;
    sectionTitle?: ContraceptionKeys;
    headerTitle?: ContraceptionKeys;
    image?: any;
    description?: ContraceptionKeys;
    showDescription?: boolean;
    source?: ContraceptionKeys;
    route?: keyof any;
    subSections?: SubSection[];
    links?: Array<{
      id: number;
      title: ContraceptionKeys;
      route: string;
    }>;
    resources?: Array<{
      id: number;
      title: ContraceptionKeys;
      links: Array<{
        text: string;
        url: string;
      }>;
    }>;
    products?: Array<{
      id: number;
      title: ContraceptionKeys;
      image: any;
      details?: {
        subSections?: SubSection[];
        description?: ContraceptionKeys;
        source?: ContraceptionKeys;
        route?: string;
      };
    }>;
  };
}

const BACKGROUND_COLOR = 'black';

const ContraceptionPage: React.FC = () => {

  const i18n = new I18n({ en, es });
  i18n.locale = getLocales()[0].languageCode || 'en';

  const handleSectionPress = (sectionId: number) => {
    const section = contraceptionData.sections.find(s => s.id === sectionId);
    console.log('section', section);
    if (!section || !section.route) return;

    else {
        const route = section.route;
        console.log("route ", route)
      router.push(route as any);
    }
  };


  return (
    
    <View style={styles.container}>
      <StatusBar
        backgroundColor={Platform.OS === 'android' ? BACKGROUND_COLOR : 'white'}
        barStyle={Platform.OS === 'android' ? 'light-content' : 'dark-content'}
      />
      <HeaderWithBookmark
        title={i18n.t('back_button')}
        bookmarkData={{
          title: contraceptionData.headerTitle,
          description: contraceptionData.introduction.text,
          route: 'Contraception',
          params: {
            headerTitle: contraceptionData.headerTitle,
            title: contraceptionData.title,
            introduction: contraceptionData.introduction,
            sections: contraceptionData.sections
          }
        }}
      />
      

      <ScrollView 
        style={styles.scrollContainer}
        contentContainerStyle={styles.scrollContentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.contentContainer}>
          <Text style={styles.title}>
            {i18n.t(contraceptionData.title)}
          </Text>

          <View style={styles.imageContainer}>
            <Image
              source={getImageRequire(contraceptionData.introduction.image)}
              style={styles.headerImage}
            />
          </View>

          <HtmlRender
            style={styles.introText}
            htmlText={i18n.t(contraceptionData.introduction.text)}
          />
          {contraceptionData.subheader && (
            <HtmlRender
              style={styles.subheader}
              htmlText={i18n.t(contraceptionData.subheader)}
            />
          )}

          <View style={styles.sectionsContainer}>
            {contraceptionData.sections.map((section) => (
              <Pressable
                key={section.id}
                style={styles.sectionButton}
                onPress={() => handleSectionPress(section.id)}
              >
                <Text style={styles.sectionTitle}>
                  {i18n.t(section.title)}
                </Text>
                <NextIcon />
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f6f6',
  },
  headerAndroid: {
    paddingTop: 35,
    height: 80,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    backgroundColor: BACKGROUND_COLOR,
    borderBottomWidth: 1.5,
    borderBottomColor: 'rgba(0, 0, 0, 0.15)',
  },
  headerIos: {
    height: 50,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    backgroundColor: BACKGROUND_COLOR,
    borderBottomWidth: 1.5,
    borderBottomColor: 'rgba(0, 0, 0, 0.15)',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  headerTitle: {
    fontSize: 17,
    fontFamily: 'System',
    color: '#000000',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookmarkContainer: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContainer: {
    flex: 1,
    backgroundColor: '#F3F6F6',
  },
  scrollContentContainer: {
    flexGrow: 1,
    paddingBottom: 80,
  },
  contentContainer: {
    backgroundColor: '#f3f6f6',
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontFamily: 'SFProText-Regular',
    fontWeight: '400',
    lineHeight: 30,
    color: '#000000',
  },
  headerImage: {
    width: 166,
    height: 200,
    resizeMode: 'contain',
    marginTop: 25,
    marginBottom: 16,
  },
  introText: {
    fontSize: 16,
    fontFamily: 'SFProText-Regular',
    lineHeight: 24,
    color: '#333',
    marginBottom: 16,
  },
  subheader: {
    fontSize: 15,
    fontFamily: 'SFProText-Regular',
    lineHeight: 20,
    color: '#333',
    marginBottom: 24,
  },
  sectionsContainer: {
    backgroundColor: 'white',
    borderRadius: 8,
    overflow: 'hidden',
    marginHorizontal: -25,
    borderTopWidth: 0.5,
    borderTopColor: '#000000',
  },
  sectionButton: {
    height: 80,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 24,
    backgroundColor: 'white',
    borderBottomWidth: 0.5,
    borderBottomColor: '#000000',
  },
  sectionTitle: {
    fontFamily: 'SFProText-Regular',
    fontWeight: '500',
    fontSize: 16,
    lineHeight: 24,
    color: '#45369d',
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 12,
  },
});

export default ContraceptionPage; 