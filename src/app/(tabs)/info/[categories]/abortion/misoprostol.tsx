import { HeaderWithBookmark } from '@/src/components/HeaderWithBookmark';
import { HtmlRender } from '@/src/components/HtmlReader';
import { misoprostolData } from '@/src/data/abortion-data';
import en from '@/src/lib/lang/en.json';
import es from '@/src/lib/lang/es.json';
import { getImageRequire } from '@/src/utils/imageMapper';
import { getLocales } from 'expo-localization';
import { I18n } from 'i18n-js';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

const MisoprostolPage = () => {
  const { title, text1, text2, text3, text4, text5, text6, source, image1, image2, image3, image4, image5, buttonText } = misoprostolData;

  const i18n = new I18n({ en, es });
  i18n.locale = getLocales()[0].languageCode || 'en';

  // Function to save the bookmark (you can adapt it to your bookmark system)
  const handleBookmark = () => {
    const bookmarkData = {
      title,
      description: text1,
      route: 'MedinfoDetail',
      params: {
        title,
        text1,
        text2,
        text3,
        text4,
        text5,
        text6,
        source,
        image1,
        image2,
        image3,
        image4,
        image5,
        buttonText,
        backTitle: 'back_button'
      }
    };
    // Here you should save the bookmarkData
    // saveBookmark(bookmarkData);
    console.log('Bookmark saved:', bookmarkData);
  };

  return (
    <View style={styles.container}>
      <HeaderWithBookmark
        title={i18n.t('medication_abortion_101_title')}
        onBookmarkPress={handleBookmark}
        bookmarkData={{
          title,
          description: text1,
          route: 'MedinfoDetail',
          params: {
            title,
            text1,
            text2,
            text3,
            text4,
            text5,
            text6,
            source,
            image1,
            image2,
            image3,
            image4,
            image5,
            buttonText
          }
        }}
      />
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContentContainer}
        showsVerticalScrollIndicator={false}
        bounces={true}
        alwaysBounceVertical={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.content}>
          
          <Text style={styles.title}>
            {i18n.t(title)}
          </Text>

          <HtmlRender
            htmlText={i18n.t(text1)}
          />

            <View style={styles.imageContainer}>
              <Image
                source={getImageRequire(image1)}
                style={styles.stepImage}
                resizeMode="contain"
              />
            </View>
            <HtmlRender
              htmlText={i18n.t(text2)}
            />

            <View style={styles.imageContainer}>
              <Image
                source={getImageRequire(image2)}
                style={styles.stepImage}
                resizeMode="contain"
              />
            </View>
            <HtmlRender
              htmlText={i18n.t(text3)}
            />

            <View style={styles.imageContainer}>
              <Image
                source={getImageRequire(image3)}
                style={styles.stepImage}
                resizeMode="contain"
              />
            </View>
            <HtmlRender
              htmlText={i18n.t(text4)}
            />

            <View style={styles.imageContainer}>
              <Image
                source={getImageRequire(image4)}
                style={styles.stepImage}
                resizeMode="contain"
              />
            </View>
            <HtmlRender
              htmlText={i18n.t(text5)}
            />

            <View style={styles.imageContainer}>
              <Image
                source={getImageRequire(image5)}
                style={styles.stepImage}
                resizeMode="contain"
              />
            </View>
            <HtmlRender
              htmlText={i18n.t(text6)}
            />

          
          {/* <Text style={styles.source}>{source}</Text> */}

          {/* <Button
            style={styles.button}
            onPress={() => {}}
          >
            <Text style={styles.buttonText}>{buttonText}</Text>
          </Button> */}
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
  scrollView: {
    flex: 1,
  },
  scrollContentContainer: {
    paddingBottom: 120,
  },
  content: {
    padding: 16,
    paddingTop: 16,
  },
  title: {
    fontFamily: 'SFProText-Medium',
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 12,
  },
  description: {
    fontFamily: 'SFProText-Regular',
    fontWeight: '400',
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0,
    color: '#000000',
  },
  imageContainer: {
    alignItems: 'center',
  },
  stepImage: {
    width: 200,
    height: 200,
  },
  stepText: {
    fontFamily: 'SFProText-Regular',
    fontWeight: '400',
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0,
    color: '#000000',
  },
  source: {
    fontSize: 14,
    color: '#666666',
    marginTop: 35,
    marginBottom: 45,
  },
  button: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginBottom: 32,
  },
  buttonText: {
    color: '#4A3993',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default MisoprostolPage;
