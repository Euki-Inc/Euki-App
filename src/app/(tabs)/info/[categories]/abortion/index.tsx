import { Text } from '@/src/components/CustomText';
import { HeaderWithBookmark } from '@/src/components/HeaderWithBookmark';
import useLocalStorage from '@/src/hooks/useLocalStorage';
import { getTranslation } from '@/src/translations/getTranslation';
import { router } from 'expo-router';
import { useEffect } from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { fontFamily } from '@/src/theme/fonts';


const AbortionSectionPage = () => {
  const { dataStorage, getStoredData } = useLocalStorage();

  useEffect(() => {
    getStoredData();
    }, []);

  const handleFindCarePress = () => {
    //navigate to the welcome screen
    // if (dataStorage) {
      // console.log("DATA STORAGE", dataStorage);
    //   navigation.navigate('welcome');
    // } else {
    //   navigation.navigate('welcome');
    router.push('/(tabs)/info/[categories]/abortion/find-care');
    // }
  };

  const handleInformationPress = () => {
    router.push('/(tabs)/info/[categories]/abortion/information');
  };

  return (
    <View style={styles.container}>
      <HeaderWithBookmark 
        title={getTranslation('Global-NavBar_InfoLabel')}
        bookmarkData={{
          title: 'Info-Abortion_AbortionCardLabel',
          description: '',
          route: '/(tabs)/info/[categories]/abortion',
          params: {
            headerTitle: 'Info-Abortion_AbortionCardLabel',
            mainImage: '@/src/assets/images/abortion_sec_1.png',
            description: ''
          }
        }}
      />

      <ScrollView 
        style={styles.scrollContainer}
        contentContainerStyle={styles.scrollContentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <View style={styles.titleContainer}>
            <Text style={styles.title}>{getTranslation('Info-Abortion_AbortionCardLabel')}</Text>
          </View>

          <View style={{ alignItems: 'center' }}>
            <Pressable style={styles.card} onPress={handleFindCarePress}>
              <Image 
                source={require('@/src/assets/images/abortion_sec_0.png')}
                style={styles.cardImage}
              />
              <Text style={styles.cardTitle}>{getTranslation('Info-Abortion-CareNav_FindCareNowButton')}</Text>
            </Pressable>

            <Pressable style={styles.card} onPress={handleInformationPress}>
              <Image 
                source={require('@/src/assets/images/abortion_sec_1.png')}
                style={styles.cardImage}
              />
              <Text style={styles.cardTitle}>{getTranslation('information')}</Text>
            </Pressable>
          </View>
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
  scrollContainer: {
    flex: 1,
  },
  scrollContentContainer: {
    flexGrow: 1,
    paddingBottom: 32,
  },
  content: {
    flex: 1,
    padding: 16,
    paddingTop: Platform.OS === 'ios' ? 20 : 40,
  },
  titleContainer: {
    marginTop: Platform.OS === 'ios' ? -10 : -30,
    marginBottom: 15,
    paddingVertical: 0,
  },
  title: {
    fontSize: 20,
    fontFamily: fontFamily.regular,
    fontWeight: '400',
    lineHeight: 30,
    color: '#000000',
  },
  card: {
    width: '100%',
    height: 280,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardImage: {
    width: '100%',
    height: 200,
    resizeMode: 'contain',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontFamily: 'System',
    textAlign: 'center',
    color: '#4a3993',
  },
});

export default AbortionSectionPage; 