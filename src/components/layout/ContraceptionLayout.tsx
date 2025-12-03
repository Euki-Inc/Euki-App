import { Text } from '@/src/components/CustomText';
import { HeaderWithBookmark } from '@/src/components/HeaderWithBookmark';
import { getImageRequire } from '@/src/utils/imageMapper';
import React from 'react';
import {
    Image,
    Platform,
    ScrollView,
    StatusBar,
    StyleProp,
    StyleSheet,
    TextStyle,
    View,
} from 'react-native';

interface ContraceptionLayoutProps {
  title: string;
  sectionTitle: string;
  mainImage?: any;
  description?: React.ReactNode;
  subheader?: string;
  children?: React.ReactNode;
  descriptionStyle?: StyleProp<TextStyle>;
  scrollViewRef?: React.RefObject<ScrollView>;
  bookmarkData?: {
    title: string;
    description: string;
    route: keyof any;
    params?: Record<string, any>;
  };
}

const ContraceptionLayout = ({ 
  title,
  sectionTitle,
  mainImage,
  description,
  subheader,
  children,
  descriptionStyle,
  scrollViewRef,
  bookmarkData
}: ContraceptionLayoutProps) => {
  return (
    <View style={styles.container}>
      <StatusBar 
        backgroundColor={Platform.OS === 'android' ? 'black' : 'white'}
        barStyle={Platform.OS === 'android' ? 'light-content' : 'dark-content'}
      />
      <HeaderWithBookmark
        title={title}
        bookmarkData={bookmarkData}
      />
      
      <ScrollView 
        ref={scrollViewRef}
        style={styles.scrollContainer}
        contentContainerStyle={styles.scrollContentContainer}
        showsVerticalScrollIndicator={false}
        bounces={true}
        alwaysBounceVertical={false}
      >
        <View style={styles.contentContainer}>
          <Text style={styles.sectionTitle}>{sectionTitle}</Text>
          {mainImage && (
            <Image 
              source={getImageRequire(mainImage)}
              style={styles.mainImage}
            />
          )}
          {description && (
            <Text style={[styles.description, descriptionStyle]}>
              {description}
            </Text>
          )}
          {subheader && (
            <Text style={styles.subheader}>
              {subheader}
            </Text>
          )}
          {children}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1.5,
    borderBottomColor: 'rgba(0, 0, 0, 0.15)',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerTitle: {
    fontSize: 16,
    fontFamily: 'System',
    color: '#4A3880',
  },
  bookmarkContainer: {
    padding: 0,
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContentContainer: {
    paddingBottom: 120,
  },
  contentContainer: {
    paddingVertical: 16,
  },
  mainImage: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
    marginBottom: 16,
    paddingHorizontal: 16,
    alignSelf: 'center',
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  subheader: {
    fontSize: 15,
    fontFamily: 'System',
    lineHeight: 20,
    color: '#333',
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'SFProText-Regular',
    fontWeight: '400',
    lineHeight: 30,
    color: '#000',
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  backButton: {
    padding: 4,
  },
});

export default ContraceptionLayout; 