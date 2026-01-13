import ExpandableItemList from '@/src/components/accordion/AccordionList';
import { Text } from '@/src/components/CustomText';
import { HeaderWithBookmark } from '@/src/components/HeaderWithBookmark';
import Colors from '@/src/components/styles/colors';
import { getCurrentLocale, getTranslation } from '@/src/translations/getTranslation';
import { useGlobalSearchParams } from 'expo-router';
import React, { useRef } from 'react';
import { Image, Platform, ScrollView, StatusBar, StyleSheet, View } from 'react-native';

const BACKGROUND_COLOR = '#ffffff';

interface STIDetailProps {
  route: {
    params: {
      title: string;
      backTitle: string;
      content: string;
      mainImage: any;
      items: any;
    }
  }
}

const STIDetailPage= ({ data }: { data: any }) => {
    const scrollViewRef = useRef<ScrollView>(null);
    const routeParams = useGlobalSearchParams();
    //   const { title, backTitle, content, mainImage, items } = route.params;
//   const routeParams = route.params as { fromBookmark?: boolean; expandedItemId?: string };
    console.log("STI detail page ", data)
  const currentLocale = getCurrentLocale();       
  const formatTextWithBullets = (text: string | string[]): React.ReactNode => {
    if (!text) return null;
    
    const textContent = Array.isArray(text) ? text.join('\n') : text;
    
    return textContent.split('\n').map((line, index) => {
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

  const handleItemLayout = (event: any) => {
    const { pageY } = event.nativeEvent.layout;
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({
        y: pageY - 100,
        animated: true
      });
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar 
        backgroundColor={Platform.OS === 'android' ? 'black' : 'white'}
        barStyle={Platform.OS === 'android' ? 'light-content' : 'dark-content'}
      />

      <HeaderWithBookmark 
        title={getTranslation("back_button")}
        bookmarkData={{
          title: data?.title,
          description: data.content,
          route: `/(tabs)/info/[categories]/stis/sti-types/${data?.title}`,
          params: data
        }}
      />

      <ScrollView 
        ref={scrollViewRef}
        contentContainerStyle={styles.scrollContentContainer}
        showsVerticalScrollIndicator={false}
        bounces={true}
        alwaysBounceVertical={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.content}>
          <Text style={styles.title}>
            {getTranslation(data.title)}
          </Text>

          {data.mainImage && (
            <View style={styles.imageContainer}>
              <Image 
                source={data.mainImage}
                style={styles.mainImage}
              />
              <View style={styles.sourceContainer}>
                <Text style={styles.sourceText}>
                  {currentLocale === 'es' ? 'Fuente: ' : 'Source: '}Centers for Disease Control
                </Text>
              </View>
            </View>
          )}

          <ExpandableItemList 
            sections={data.items}
            formatContent={formatTextWithBullets}
            onItemLayout={handleItemLayout}
            bookmarkData={{
              title: data.title,
              description: data.content,
              route: `/(tabs)/info/[categories]/stis/sti-types/${data.title}`,
              fromBookmark: routeParams.fromBookmark as string === 'true' ? true : false,
              params: {
                title: data.title,
                backTitle: data.backTitle,
                content: data.content,
                mainImage: data.mainImage,
                items: data.items
              },
            //   fromBookmark: routeParams.fromBookmark || false,
            //   expandedItemId: routeParams.expandedItemId
            }}
          />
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
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 2,
  },
  headerTitle: {
    fontSize: 17,
    fontFamily: 'System',
    color: '#000000',
    flex: 1,
    marginRight: 14,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingRight: 8,
  },
  backButtonText: {
    fontSize: 17,
    color: Colors.light.primary,
    fontFamily: 'System',
  },
  content: {
    padding: 16
  },
  scrollContentContainer: {
    paddingBottom: 120,
  },
  title: {
    fontSize: 20,
    fontFamily: 'SFProText-Regular',
    fontWeight: '400',
    lineHeight: 30,
    color: '#000000',
    marginBottom: 16,
  },
  imageContainer: {
    alignItems: 'center',
    marginTop: 16,
  },
  mainImage: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
    marginBottom: 8,
  },
  sourceContainer: {
    width: '100%',
    alignItems: 'flex-start',
    marginTop: 24,
    marginBottom: 28,
  },
  sourceText: {
    fontFamily: 'SFProText-Regular',
    fontWeight: '400',
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'left',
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
});

export default STIDetailPage; 