import React, { JSX, useRef } from 'react';
import { Image, Linking, Pressable, ScrollView, StyleSheet, View } from 'react-native';
// import { NativeStackScreenProps } from '@react-navigation/native-stack';
import ExpandableItemList from '@/src/components/accordion/AccordionList';
import { Text } from '@/src/components/CustomText';
import { HeaderWithBookmark } from '@/src/components/HeaderWithBookmark';
import { HtmlRender } from '@/src/components/HtmlReader';
import NavigableItemList from '@/src/components/NavigatableItemList';
import en from '@/src/lib/lang/en.json';
import es from '@/src/lib/lang/es.json';
import { getLocales } from 'expo-localization';
import { I18n } from 'i18n-js';


interface ItemType {
  id: number;
  title: string;
  content?: string;
  isExpandable: boolean;
  route?: keyof any;
  routeParams?: Record<string, any>;
  mainImage?: any;
}

interface LinkType {
  text: string;
  url?: string;
  internalRoute?: {
    route: keyof any;
    params?: any;
  };
}

interface ScreenInfoParams {
  headerTitle: string;
  backTitle: string;
  mainImage: any;
  description?: string;
  source?: string;
  links?: Array<LinkType>;
  boldTexts?: Array<string>;
  items?: Array<ItemType>;
  cards?: boolean;
  cardsTwo?: boolean;
  expandedItemId?: string;
}

export const ScreenInfoPage = ({data}: {data: any}) => {
//   const { 
//     headerTitle, 
//     backTitle, 
//     mainImage, 
//     description, 
//     source, 
//     links, 
//     boldTexts = [], 
//     items,
//     cards = false,
//     cardsTwo = false,
//     expandedItemId = ''
//   }: ScreenInfoParams = route.params;

  const scrollViewRef = useRef<ScrollView>(null);
  const i18n = new I18n({ en, es });
  i18n.locale = getLocales()[0].languageCode || 'en';
  
  //TODO: in the future, addd logic to get miscarriage_faqs and other screen data
  // const data = menstruationData.sections.find(section => section.title === type);
  console.log('data ScreenInfoPage', data);
  const getLinks = () => data?.details?.resources?.flatMap(r => r.links) ?? [];
  const links = getLinks();

  //TODO: add logic to get items
  const items:any = data.items || [];
  console.log("items ", data.items)

  const handleLinkPress = (link: LinkType) => {
    if (link.internalRoute) {
    //   navigation.push(link.internalRoute.route, link.internalRoute.params);
    } else if (link.url) {
    //   navigation.navigate('WebViewPage', { url: link.url });
    }
  };

  const handlePhonePress = (phoneNumber: string) => {
    const cleanNumber = phoneNumber.replace(/[-\s]/g, '');
    Linking.openURL(`tel:${cleanNumber}`);
  };

  const handleItemLayout = (event: any) => {
    if (scrollViewRef.current) {
      const { pageY } = event.nativeEvent.layout;
      const offset = Math.max(0, pageY - 120);
      
      requestAnimationFrame(() => {
        scrollViewRef.current?.scrollTo({
          y: offset,
          animated: true
        });
      });
    }
  };

  const formatPhoneNumbers = (text: string | React.ReactNode): React.ReactNode => {
    if (typeof text !== 'string') return text;
    
    const phoneRegex = /1-[0-9]{3}-[0-9]{3}-[A-Z]+|\+?1?[-\s.]?\(?([0-9]{3})\)?[-\s.]?([0-9]{3})[-\s.]?([0-9]{4})/g;
    const parts: (string | JSX.Element)[] = [];
    let lastIndex = 0;
    let match;

    while ((match = phoneRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(text.substring(lastIndex, match.index));
      }
      const phoneNumber = match[0];
      parts.push(
        <Text
          key={`phone-${match.index}`}
          style={styles.link}
          onPress={() => handlePhonePress(phoneNumber)}
        >
          {phoneNumber}
        </Text>
      );
      lastIndex = match.index + phoneNumber.length;
    }

    if (lastIndex < text.length) {
      parts.push(text.substring(lastIndex));
    }

    return parts.length > 0 ? parts : text;
  };

  const formatTextWithBullets = (text: string | string[]): React.ReactNode => {
    
    if (Array.isArray(text)) {
      // Si es un array, manejar cada elemento por separado
      return text.map((item, idx) => formatTextWithBullets(item));
    }
    
    if (!text) return null;
  
    const formatTextWithBold = (text: string, lineIndex: number) => {
      let parts: (string | JSX.Element)[] = [text];
  
      // Procesar texto en negrita con etiquetas <b>
      const boldRegex = /<b>(.*?)<\/b>/g;
      parts = parts.flatMap((part, partIndex) => {
        if (typeof part === "string") {
          const segments = [];
          let lastIndex = 0;
          let match;
  
          while ((match = boldRegex.exec(part)) !== null) {
            if (match.index > lastIndex) {
              segments.push(part.substring(lastIndex, match.index));
            }
            segments.push(
              <Text key={`bold-tag-${lineIndex}-${partIndex}-${match.index}`} style={styles.boldText}>
                {match[1]}
              </Text>
            );
            lastIndex = match.index + match[0].length;
          }
  
          if (lastIndex < part.length) {
            segments.push(part.substring(lastIndex));
          }
  
          return segments;
        }
        return [part];
      });
  
      // Procesar texto en negrita del array boldTexts
      for (const [i, boldText] of boldTexts.entries()) {
        parts = parts.flatMap((part, partIndex) => {
          if (typeof part === "string" && part.includes(boldText)) {
            return part.split(boldText).map((subPart, subIndex, array) => {
              if (subIndex === array.length - 1) return subPart;
              return [
                subPart,
                <Text key={`bold-${lineIndex}-${partIndex}-${i}-${subIndex}`} style={styles.boldText}>
                  {boldText}
                </Text>,
              ];
            }).flat();
          }
          return [part];
        });
      }
  
      // Procesar enlaces si existen
      if (links) {
        for (const [i, link] of links.entries()) {
          
          parts = parts.flatMap((part, partIndex) => {
            if (typeof part === "string" && part.includes(link.text)) {
              return part.split(link.text).map((subPart, subIndex, array) => {
                if (subIndex === array.length - 1) return subPart;
                return [
                  subPart,
                  <Text
                    key={`link-${lineIndex}-${partIndex}-${i}-${subIndex}`}
                    style={styles.link}
                    onPress={() => handleLinkPress(link)}
                  >
                    {link.text}
                  </Text>,
                ];
              }).flat();
            }
            return [part];
          });
        }
      }
  
      // Procesar números de teléfono al final
      parts = parts.map(part => 
        typeof part === 'string' ? formatPhoneNumbers(part) : part
      ) as (string | JSX.Element)[];
  
      return <Text key={`formatted-text-${lineIndex}`} style={styles.paragraphText}>{parts}</Text>;
    };
  
    return text.split("\n").map((line, index) => {
      if (line.trim().startsWith("-")) {
        return (
          <View key={`bullet-${index}`} style={styles.bulletItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>
              {formatTextWithBold(line.trim().substring(1).trim(), index)}
            </Text>
          </View>
        );
      }
      return formatTextWithBold(line, index);
    });
  };
  
  const handleBackPress = () => {
    // navigation.goBack();
  };

  const renderItems = () => {
    if (!items) return null;

    const expandableItems = items.filter(item => item.isExpandable);
    const navigableItems = items.filter(item => !item.isExpandable);

    return (
      <>
        {expandableItems.length > 0 && (
          <ExpandableItemList 
            sections={expandableItems.map(item => ({
              id: item.id,
              title: i18n.t(item.title),
              content: i18n.t(item.content || '')
            }))}
            formatContent={formatTextWithBullets}
            onItemLayout={handleItemLayout}
            bookmarkData={{
              title: data?.details?.headerTitle || '',
              description: data?.details?.description || '',
              route: 'ScreenInfo',
              params: {
                headerTitle: data?.details?.headerTitle || '',
                backTitle: "back_title",
                mainImage: data?.details?.image ? getImagePath(data?.details?.image) : undefined,
                description: data?.details?.description || '',
                source: data?.details?.source || '',
                links: getLinks(),
                boldTexts: data?.details?.boldTexts || [],
                items: items?.map(item => ({
                  ...item,
                  title: item.title,
                  content: item.content,
                  mainImage: item.mainImage ? getImagePath(item.mainImage) : undefined
                })),
                cards: data?.details?.cards || false,
                cardsTwo: data?.details?.cardsTwo || false,
              },
            //   fromBookmark: routeParams?.fromBookmark,
            //   expandedItemId: routeParams?.expandedItemId
            }}
          />
        )}
        {navigableItems.length > 0 && (
          <NavigableItemList 
            sections={navigableItems.map(item => ({
              id: item.id,
              // title: item.title,
              title: i18n.t(item.title),
              route: item.route || 'ScreenInfo',
              params: {
                ...item.routeParams,
              }
            }))}
          />
        )}
      </>
    );
  };

  const imageNumberToPath: Record<number, string> = {
    20: '@/src/assets/images/medication_abortion.png',
    21: '@/src/assets/images/medication_abortion.png',
    27: '@/src/assets/images/abortionIcon.png',
  };

  const imagePathToRequire: Record<string, any> = {
    '@/src/assets/images/medication_abortion.png': require('@/src/assets/images/medication_abortion.png'),
    '@/src/assets/images/abortionIcon.png': require('@/src/assets/images/abortionIcon.png'),
  };

  const restoreImage = (imageString: string | number | undefined) => {
    console.log('🖼️ restoreImage recibió:', imageString, 'tipo:', typeof imageString);
    if (!imageString) return undefined;
    try {
      if (typeof imageString === 'number') {
        console.log('✅ restoreImage devolvió número:', imageString);
        return imageString;
      }
      
      let parsedImage;
      try {
        parsedImage = JSON.parse(imageString);
        console.log('✅ restoreImage parseó JSON:', parsedImage, 'tipo:', typeof parsedImage);
      } catch (jsonError) {
        parsedImage = imageString;
        console.log('✅ restoreImage usó string directamente:', parsedImage);
      }
      
      if (typeof parsedImage === 'string' && imagePathToRequire[parsedImage]) {
        console.log('✅ restoreImage convirtió ruta a require:', parsedImage);
        return imagePathToRequire[parsedImage];
      }
      
      if (typeof parsedImage === 'string') {
        const numberImage = parseInt(parsedImage, 10);
        if (!isNaN(numberImage)) {
          console.log('✅ restoreImage convirtió string a número:', numberImage);
          return numberImage;
        }
      }
      
      return parsedImage;
    } catch (e) {
      console.error('❌ Error en restoreImage:', e);
      return undefined;
    }
  };


  const getImagePath = (image: any): string | undefined => {
    if (!image) return undefined;
    if (typeof image === 'number') {
      return imageNumberToPath[image];
    }
    return image;
  };

  // console.log("IMAGE ", data?.details?.image.includes('abortion_sec_1') )


  return (
    <View style={styles.container}>
      <HeaderWithBookmark 
        title={i18n.t(data?.details?.headerTitle || '')}
        bookmarkData={{
          title: data?.details?.title,
          description: data?.details?.description || '',
          route: 'ScreenInfo',
          params: {
            headerTitle: data?.details?.headerTitle,
            // backTitle: data?.details?.backTitle,
            mainImage: data?.details?.image ? getImagePath(data?.details?.image) : undefined,
            description: data?.details?.description,
            source: data?.details?.source,
            links: data?.details?.resources?.map(resource => resource.links),
            boldTexts: data?.details?.boldTexts || [],
            items: data?.details?.subSections?.map(item => ({
              ...item,
              title: item.title,
              content: item.content,
              mainImage: item.mainImage ? getImagePath(item.mainImage) : undefined
            })),
            // cards,
            // cardsTwo,
          }
        }}
      />


       <ScrollView 
        ref={scrollViewRef}
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <Text style={styles.title}>
            {i18n.t(data?.details?.headerTitle || '')}
          </Text>

          {data?.details?.image && (
            <View style={styles.imageContainer}>
              <Image 
                source={data?.details?.image}
                // style={
                //   getImagePath(data?.details?.image)?.includes('abortion_sec_1') 
                //     ? styles.mainImageTwo 
                //     : styles.mainImage
                // } 
                style={styles.mainImageTwo}
              />
            </View>
          )}

          {data?.details?.description && (
            <HtmlRender
              htmlText={i18n.t(data?.details?.description)}
            />
          )}

          {data?.details?.source && (
            <Text style={styles.sourceText}>
              {i18n.locale === 'en' ? 'Source' : 'Fuente'}: {data?.details?.source}
            </Text>
          )}

          <View style={styles.sourceContainer}></View>

          {data?.details?.cards && (
            <View style={styles.cardsContainer}>
            
            <Pressable style={styles.card} onPress={() => {
              // navigation.push('Medinfo', {
              //   title: 'mife_miso_12_weeks',
              //   text1: 'mife_miso_12_text_1',
              //   text2: 'mife_miso_12_text_2',
              //   text3: 'mife_miso_12_text_3',
              //   text4: 'mife_miso_12_text_4',
              //   text5: 'mife_miso_12_text_5',
              //   text6: 'mife_miso_12_text_6',
              //   text7: 'mife_miso_12_text_7',
              //   source: currentLanguage === 'en' ? 'Source: WHO' : 'Fuente: OMS',
              //   image1: '@/assets/images/miso1.png',
              //   image2: '@/assets/images/miso2.png',
              //   image3: '@/assets/images/miso3.png',
              //   image4: '@/assets/images/miso4.png',
              //   image5: '@/assets/images/miso5.png',
              //   image6: '@/assets/images/miso6.png',
              //   buttonText: getTranslation(translations, 'set_reminders'),
              // }
            // );
            console.log("Pressed somehting here")
            }}>
              <Image 
                source={require('@/src/assets/images/two_pen.png')}
                style={styles.cardImage}
              />
              <Text style={styles.cardTitle}>{i18n.t('mife_miso')}</Text>
            </Pressable>
            <Pressable style={styles.card} onPress={() => {
              // navigation.push('MedinfoDetail', {
              //   title: 'misoprostol_12_weeks',
              //   text1: 'misoprostol_12_text_1',
              //   text2: 'misoprostol_12_text_2',
              //   text3: 'misoprostol_12_text_3',
              //   text4: 'misoprostol_12_text_4',
              //   text5: 'misoprostol_12_text_5',
              //   text6: 'misoprostol_12_text_6',
              //   source: currentLanguage === 'en' ? 'Source: WHO' : 'Fuente: OMS',
              //   image1: '@/src/assets/images/miso3.png',
              //   image2: '@/src/assets/images/miso4.png',
              //   image3: '@/src/assets/images/miso3.png',
              //   image4: '@/src/assets/images/miso5.png',
              //   image5: '@/src/assets/images/miso6.png',
              //   buttonText: getTranslation(translations, 'set_reminders'),
              // });
            }}>
              <Image 
                source={require('@/src/assets/images/one_pen.png')}
                style={styles.cardImageTwo}
              />
              <Text style={styles.cardTitle}>{i18n.t('miso')}</Text>
            </Pressable>
          </View>
          )

          }

          {/* {cardsTwo && (
            <View style={styles.cardsContainer}>
            
            <Pressable style={styles.card} onPress={() => {
              navigation.push('MediClinicPage', {
                title: 'suction_or_vacuum',
                text1: 'suction_or_vacuum_text_1',
                text2: 'suction_or_vacuum_text_2',
                text3: 'suction_or_vacuum_text_3',
                text4: 'suction_or_vacuum_text_4',
                source: currentLanguage === 'en' ? 'Source: WHO' : 'Fuente: OMS',
                image1: '@/src/assets/images/exam.png',
                image2: '@/src/assets/images/speculum.png',
                image3: '@/src/assets/images/2030Min.png',
                image4: '@/src/assets/images/aftercare.png',
                buttonText: 'set_reminder'
              });
            }}>
              <Image 
                source={getImageRequire('@/src/assets/images/speculum.png')}
                style={styles.cardImage}
              />
              <Text style={styles.cardTitle}>{getTranslation(translations, 'suction_or_vacuum')}</Text>
            </Pressable>
            <Pressable style={styles.card} onPress={() => {
              navigation.push('MediClinicPageDetail', {
                title: 'suction_abortion_subheading_2',
                text1: 'dilation_evacuation_text_1',
                text2: 'dilation_evacuation_text_2',
                text3: 'dilation_evacuation_text_3',
                text4: 'dilation_evacuation_text_4',
                source: currentLanguage === 'en' ? 'Source: WHO' : 'Fuente: OMS',
                image1: '@/src/assets/images/exam.png',
                image2: '@/src/assets/images/speculum.png',
                image3: '@/src/assets/images/2030Min.png',
                image4: '@/src/assets/images/aftercare.png',
                buttonText: 'set_reminder'
              });
            }}>
              <Image 
                source={getImageRequire('@/src/assets/images/rod.png')}
                style={styles.cardImage}
              />
              <Text style={styles.cardTitle}>{getTranslation(translations, 'dilation_evacuation')}</Text>
            </Pressable>
          </View>
          )

          } */}
          

          {renderItems()}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F6F6',
  },
  content: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    paddingBottom: 100
  },
  title: {
    fontSize: 20,
    lineHeight: 30,
    fontFamily: 'SFProText-Regular',
    fontWeight: '400',
    color: '#000000',
    marginBottom: 20,
    marginLeft: 0,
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
  imageContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  sourceText: {
    fontFamily: 'SFProText-Regular',
    fontSize: 16,
    lineHeight: 30,
    fontWeight: '400',
    color: '#000000',
    textAlign: 'left',
    marginBottom: 24,
    marginLeft: 0,
    marginTop: 10,
  },
  description: {
    marginBottom: 24,
    marginHorizontal: 0,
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
    fontSize: 16,
    color: '#333333',
    lineHeight: 24,
  },
  paragraphText: {
    fontFamily: 'SFProText-Regular',
    fontWeight: '400',
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0,
    color: '#000000',
  },
  link: {
    color: '#f18285',
    fontSize: 16,
    lineHeight: 24,
  },
  boldText: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#333333',
    lineHeight: 24,
  },
  cardsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 24,
    marginBottom: 14,
    gap: 12,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    height: 200,
    flexDirection: 'column',
    display: 'flex',
  },
  cardImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    flex: 1,
    alignSelf: 'center',
  },
  cardImageTwo: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
    flex: 1,
    alignSelf: 'center',
  },
  cardTitle: {
    fontSize: 14,
    color: '#4a3993',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 'auto',
  },
  sourceContainer: {
    marginTop: 24,
  },
}); 