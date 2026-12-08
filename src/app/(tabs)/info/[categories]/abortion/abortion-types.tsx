import { HeaderWithBookmark } from '@/src/components/HeaderWithBookmark';
import { getTranslation } from '@/src/translations/getTranslation';
import { router } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { fontFamily } from '@/src/theme/fonts';


const AbortionTypesPage = () => {
  return (
    <View style={styles.container}>
      <HeaderWithBookmark
        title={'Global-NavBar_InfoLabel'}
        bookmarkData={{
          title: 'Info-Abortion-Info-Accordions_AbortionTypesTitle',
          description: 'Info-Abortion-Info-Accordions_AbortionTypesContent',
          route: '/(tabs)/info/[categories]/abortion/abortion-types',
          params: {
            headerTitle: 'Info-Abortion-Info-Accordions_AbortionTypesTitle',
            backTitle: 'Global-NavBar_InfoLabel',
            mainImage: '@/src/assets/images/abortion_sec_1.png',
            description: 'Info-Abortion-Info-Accordions_AbortionTypesContent'
          }
        }}
      />
      <ScrollView
        contentContainerStyle={styles.scrollContentContainer}
        showsVerticalScrollIndicator={false}
        bounces={true}
        alwaysBounceVertical={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.scrollContent}>
          <Text style={styles.title}>{ getTranslation('Info-Abortion-Info-Accordions_AbortionTypesTitle')}</Text>
          <Image
            source={require('@/src/assets/images/abortion_sec_1.png')}
            style={styles.mainImage}
          />
          
          <Text style={styles.description}>{getTranslation('Info-Abortion-Info-Accordions_AbortionTypesContent')}</Text>
          <View style={styles.cardsContainer}>
            <Pressable style={styles.card} onPress={() => router.push('/(tabs)/info/[categories]/abortion/medication-abortion')}>
              <Image
                source={require('@/src/assets/images/medication_abortion.png')}
                style={styles.cardImage}
              />
              <Text style={styles.cardTitle}>{getTranslation('medication_abortion_101_title')}</Text>
            </Pressable>
            <Pressable style={styles.card} onPress={() => router.push('/(tabs)/info/[categories]/abortion/procedural-abortion')}>
              <Image
                source={require('@/src/assets/images/procedural_abortion.png')}
                style={styles.cardImage}
              />
              <Text style={styles.cardTitle}>{getTranslation('suction_abortion_title')}</Text>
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
    backgroundColor: '#f3f5f6',
  },
  scrollContent: {
    alignItems: 'center',
    padding: 16,
  },
  scrollContentContainer: {
    paddingBottom: 120,
  },
  mainImage: {
    width: 320,
    height: 320,
    resizeMode: 'contain',
  },
  title: {
    fontFamily: fontFamily.regular,
    lineHeight: 30,
    fontSize: 20,
    fontWeight: '500',
    color: '#000',
    alignSelf: 'flex-start',
    marginTop: 8,
    marginBottom: 12,
  },
  description: {
    fontFamily: fontFamily.regular,
    fontWeight: '400',
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0,
    color: '#000000',
  },
  cardsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 24,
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
  },
  cardImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    marginBottom: 8,
    alignSelf: 'center',
  },
  cardTitle: {
    fontSize: 14,
    marginTop: 12,
    color: '#4a3993',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default AbortionTypesPage;