import AccordionList from '@/src/components/accordion/AccordionList';
import { Text } from '@/src/components/CustomText';
import { HeaderWithBookmark } from '@/src/components/HeaderWithBookmark';
import { HtmlRender } from '@/src/components/HtmlReader';
import NavigableItemList from '@/src/components/NavigatableItemList';
import en from '@/src/lib/lang/en.json';
import es from '@/src/lib/lang/es.json';
import { ContraceptionKeys } from '@/src/types/contraceptionTypes';
import { getImageRequire } from '@/src/utils/imageMapper';
import { getLocales } from 'expo-localization';
import { useGlobalSearchParams } from 'expo-router';
import { I18n } from 'i18n-js';
import React from 'react';
import { Image, Platform, ScrollView, StatusBar, StyleSheet, View } from 'react-native';
import { sectionDetailsData } from './data';



interface SectionItem {
  id: number;
  title: ContraceptionKeys;
  isExpandable: boolean; 
  content?: ContraceptionKeys;
  route?: keyof any;
  routeParams?: {
    headerTitle: ContraceptionKeys;
    backTitle: ContraceptionKeys;
    mainImage: any;
    items: SectionItem[];
    bookmarkData?: {
      title: string;
      description: string;
      route: keyof any;
      params?: Record<string, any>;
      fromBookmark?: boolean;
      expandedItemId?: string;
    };
  };
}

//TODO: Create data file for each screens with route params. 
export interface SectionData {
  headerTitle: ContraceptionKeys;
  backTitle: ContraceptionKeys;
  mainImage: any;
  description?: string;
  items: SectionItem[];
}

const SectionDetailPage = () => {
  const globalSearchParams = useGlobalSearchParams();
  console.log('globalSearchParams---->', globalSearchParams);
  const i18n = new I18n({ en, es });
  i18n.locale = getLocales()[0].languageCode || 'en';

  // const navigation = useNavigation();
  // const route = useRoute();
  // const routeParams = route.params as any;
  // const sectionData = sectionDetailsData[globalSearchParams.section as keyof typeof sectionDetailsData];

  const formatTextWithBullets = (text: string | string[]): React.ReactNode => {
    if (Array.isArray(text)) {
      return text.map((item, idx) => formatTextWithBullets(item));
    }
    
    if (!text) return null;
    
    return text.split('\n').map((line, index) => {
      if (line.trim().startsWith('-')) {
        return (
          <View key={index} style={styles.bulletItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>{line.trim().substring(1).trim()}</Text>
          </View>
        );
      }
      return (
        <Text key={index} style={styles.paragraphText}>
          {line}
        </Text>
      );
    });
  };

  // const sections = data.items
  //   .filter(item => item.isExpandable)
  //   .map(item => ({
  //     id: item.id,
  //     title: item.title,
  //     content: item.content ? item.content : ''
  //   }));

  // const navigableItems = data.items
  //   .filter(item => !item.isExpandable)
  //   .map(item => ({
  //     id: item.id,
  //     title: i18n.t(item.title),
  //     route: (item.route || 'SectionDetail') as keyof any,
  //     params: item.routeParams
  //   }));


  const getImagePath = (image: any): string => {
    if (typeof image === 'number') {
      // Mapeo inverso de números a rutas
      const numberToPath: Record<number, string> = {
        18: '@/src/assets/images/abortion_sec_1.png',
        20: '@/src/assets/images/medication_abortion.png',
        21: '@/src/assets/images/medication_abortion.png',
        27: '@/src/assets/images/contraceptionIcon.png',
        // Agregar más mapeos según sea necesario
      };
      return numberToPath[image] || `Número desconocido: ${image}`;
    }
    if (typeof image === 'string') {
      return image;
    }
    return `Tipo desconocido: ${typeof image}`;
  };

return (
  <>TEST</>
)
//   return (
//     <View style={styles.container}>
//       <StatusBar 
//         backgroundColor={Platform.OS === 'android' ? 'black' : 'white'}
//         barStyle={Platform.OS === 'android' ? 'light-content' : 'dark-content'}
//       />
//       <HeaderWithBookmark 
//           title={
//             routeParams?.backTitle  == 'back_button'  || routeParams?.backTitle == 'symptom_management'
//               ? i18n.t('back_button')
//               : routeParams?.headerTitle == i18n.t('info_section_stis') 
//                 ? i18n.t('i_had_unprotected_sex') 
//                 : routeParams?.headerTitle == 'stis' 
//                   ? i18n.t('nav_info')
//                   : i18n.t(routeParams?.headerTitle)
//           }
//         bookmarkData={{
//           title: routeParams?.backTitle && (routeParams?.backTitle != 'i_had_unprotected_sex' &&  routeParams?.headerTitle != 'learn_ec' && routeParams?.headerTitle != 'stis') 
//             ? routeParams?.backTitle
               
//             : routeParams?.headerTitle == 'stis'
//               ? routeParams?.headerTitle
//               : routeParams?.headerTitle == 'learn_ec'
//                 ? routeParams?.headerTitle
//                 : 'nav_info',
//           description: data.description || '',
//           route: 'SectionDetail',
//           params: {
//             headerTitle: routeParams?.headerTitle
//               ? routeParams?.backTitle == 'symptom_management' 
//                  ? 'symptom_management'
//                  : routeParams?.backTitle == 'menstruation_related_disorders'
//                    ? 'menstruation_related_disorders'
//                    : routeParams?.backTitle == 'menstruation_faqs'
//                       ? 'menstruation_faqs'
//                       : routeParams?.headerTitle == 'info_section_stis' 
//                          ? 'i_had_unprotected_sex' 
//                          : routeParams?.backTitle == 'learn_ec'
//                            ? data.backTitle
//                            : routeParams?.headerTitle
//               : data.backTitle,
//             backTitle: 'back_button',
//             mainImage: getImagePath(data.mainImage),
//             description: data.description,
//             items: data.items,
//           },
//         }}
//       />

//       <ScrollView 
//         contentContainerStyle={styles.scrollContentContainer}
//         showsVerticalScrollIndicator={false}
//         bounces={true}
//         alwaysBounceVertical={false}
//         keyboardShouldPersistTaps="handled"
//       >
//         <View style={styles.content}>
//           <Text style={styles.title}>
//             {i18n.t( (
//               routeParams?.headerTitle
//                 ? routeParams?.backTitle == 'symptom_management' 
//                   ? 'symptom_management'
//                   : routeParams?.backTitle == 'menstruation_related_disorders'
//                      ? 'menstruation_related_disorders'
//                      : routeParams?.backTitle == 'menstruation_faqs'
//                        ? 'menstruation_faqs'
//                        : routeParams?.headerTitle == 'info_section_stis' 
//                          ? 'i_had_unprotected_sex' 
//                          : routeParams?.backTitle == 'stis'
//                            ? 'stis'
//                            : routeParams?.backTitle == 'learn_ec'
//                             ? data.backTitle
//                            : routeParams?.headerTitle
//                 : data.backTitle
//             ))
//             }
//           </Text>

//           {data.mainImage && (
//             <View style={styles.imageContainer}>
//               <Image 
//                 source={getImageRequire(getImagePath(data.mainImage))}
//                 style={getImagePath(data.mainImage)?.includes('abortion_sec_1') 
//                   ? styles.mainImageTwo 
//                   : styles.mainImage
//                 } 
//               />
//             </View>
//           )}
          
//           {data.description && (
//             <View style={styles.description}>
//               <HtmlRender
//                 htmlText={ i18n.t(data.description)}
//               />
//             </View>
//           )}

//           {navigableItems.length > 0 ? (
//             <NavigableItemList sections={navigableItems} />
//           ) : (
//             sections.length > 0 && (
//               <AccordionList 
//                 sections={sections} 
//                 formatContent={formatTextWithBullets}
//                 bookmarkData={{
//                   title: data.backTitle,
//                   description: data.description || '',
//                   route: 'SectionDetail',
//                   params: {
//                     headerTitle: data.headerTitle,
//                     backTitle: data.backTitle,
//                     mainImage: getImagePath(data.mainImage),
//                     description: data.description,
//                     items: data.items
//                   },
//                   fromBookmark: routeParams?.fromBookmark,
//                   expandedItemId: routeParams?.expandedItemId,
//                 }}
//               />
//             )
//           )}
//         </View>
//       </ScrollView>
//     </View>
//   );
// };

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F6F6',
  },
  scrollContentContainer: {
    paddingBottom: 120,
  },

  
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 8,
  },
  headerTitle: {
    fontSize: 17,
    fontFamily: 'System',
    color: '#000',
    flex: 1,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 16
  },
  title: {
    fontSize: 20,
    fontFamily: 'SFProText-Regular',
    fontWeight: '400',
    lineHeight: 30,
    color: '#000',
  },
  mainImage: {
    width: 166,
    height: 200,
    resizeMode: 'contain',
  },
  mainImageTwo: {
    width: 240,
    height: 200,
    resizeMode: 'contain',
  },
  description: {
    marginBottom: 24,
  },
  descriptionText: {
    fontFamily: 'SFProText-Regular',
    fontWeight: '400',
    fontSize: 16,
    lineHeight: 24,
    color: '#333333',
  },
  bulletItem: {
    flexDirection: 'row',
    paddingLeft: 8,
    marginBottom: 8,
    alignItems: 'flex-start',
  },
  bullet: {
    fontSize: 32,
    color: '#333333',
    marginRight: 8,
    lineHeight: 24,
    marginTop: 5,
  },
  bulletText: {
    flex: 1,
    fontSize: 15,
    color: '#333333',
    lineHeight: 24,
  },
  paragraphText: {
    fontFamily: 'SFProText-Regular',
    fontWeight: '400',
    fontSize: 16,
    lineHeight: 24,
    color: '#000000',
  },
  bookmarkButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
});

export default SectionDetailPage; 