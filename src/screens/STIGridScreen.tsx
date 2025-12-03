import { Text } from '@/src/components/CustomText';
import { HeaderWithBookmark } from '@/src/components/HeaderWithBookmark';
import * as en from '@/src/lib/lang/en.json';
import * as es from '@/src/lib/lang/es.json';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { getLocales } from 'expo-localization';
import { router } from 'expo-router';
import { I18n } from 'i18n-js';
import React from 'react';
import { Dimensions, Image, Platform, Pressable, ScrollView, StatusBar, StyleSheet, View } from 'react-native';

const BACKGROUND_COLOR = '#ffffff';
const windowWidth = Dimensions.get('window').width;
const cardWidth = (windowWidth - 48) / 2;

type Props = NativeStackScreenProps<any, 'STIGrid'>;

const stiList = [
  {
    id: 1,
    title: 'bacterial_vaginosis',
    image: require('@/src/assets/images/icon_bacterial_infection.png'),
    route: '/(tabs)/info/[categories]/stis/sti-types/bacterial_vaginosis',
    routeParams: {
      headerTitle: 'bacterial_vaginosis',
      backTitle: 'sti_short_info',
      mainImage: require('@/src/assets/images/icon_bacterial_infection.png'),
      items: [
        {
          id: 1,
          title: 'what_is_it',
          isExpandable: true,
          content: 'bacterial_vaginosis_content_1'
        },
        {
          id: 2,
          title: 'how_do_you_get_it',
          isExpandable: true,
          content: 'bacterial_vaginosis_content_2'
        },
        {
          id: 3,
          title: 'what_are_the_symptoms',
          isExpandable: true,
          content: 'bacterial_vaginosis_content_3'
        },
        {
          id: 4,
          title: 'how_can_you_prevent_it',
          isExpandable: true,
          content: 'bacterial_vaginosis_content_4'
        },
        {
          id: 5,
          title: 'how_do_you_treat_it',
          isExpandable: true,
          content: 'bacterial_vaginosis_content_5'
        }
      ]
    }
  },
  {
    id: 2,
    title: 'chlamydia',
    image: require('@/src/assets/images/icon_chlamydia.png'),
    route: '/(tabs)/info/[categories]/stis/sti-types/chlamydia',
    routeParams: {
      headerTitle: 'chlamydia',
      backTitle: 'sti_short_info',
      mainImage: require('@/src/assets/images/icon_chlamydia.png'),
      items: [
        {
          id: 1,
          title: 'what_is_it',
          isExpandable: true,
          content: 'chlamydia_content_1'
        },
        {
          id: 2,
          title: 'how_do_you_get_it',
          isExpandable: true,
          content: 'chlamydia_content_2'
        },
        {
          id: 3,
          title: 'what_are_the_symptoms',
          isExpandable: true,
          content: 'chlamydia_content_3'
        },
        {
          id: 4,
          title: 'how_can_you_prevent_it',
          isExpandable: true,
          content: 'chlamydia_content_4'
        },
        {
          id: 5,
          title: 'how_do_you_treat_it',
          isExpandable: true,
          content: 'chlamydia_content_5'
        }
      ]
    }
  },
  {
    id: 3,
    title: 'herpes',
    image: require('@/src/assets/images/icon_herpes.png'),
    route: '/(tabs)/info/[categories]/stis/sti-types/herpes',
    routeParams: {
      headerTitle: 'herpes',
      backTitle: 'sti_short_info',
      mainImage: require('@/src/assets/images/icon_herpes.png'),
      items: [
        {
          id: 1,
          title: 'what_is_it',
          isExpandable: true,
          content: 'herpes_content_1'
        },
        {
          id: 2,
          title: 'how_do_you_get_it',
          isExpandable: true,
          content: 'herpes_content_2'
        },
        {
          id: 3,
          title: 'what_are_the_symptoms',
          isExpandable: true,
          content: 'herpes_content_3'
        },
        {
          id: 4,
          title: 'how_can_you_prevent_it',
          isExpandable: true,
          content: 'herpes_content_4'
        },
        {
          id: 5,
          title: 'how_do_you_treat_it',
          isExpandable: true,
          content: 'herpes_content_5'
        }
      ]
    }
  },
  {
    id: 4,
    title: 'gonorrhea',
    image: require('@/src/assets/images/icon_gonorrhea.png'),
    route: '/(tabs)/info/[categories]/stis/sti-types/gonorrhea',
    routeParams: {
      headerTitle: 'gonorrhea',
      backTitle: 'sti_short_info',
      mainImage: require('@/src/assets/images/icon_gonorrhea.png'),
      items: [
        {
          id: 1,
          title: 'what_is_it',
          isExpandable: true,
          content: 'gonorrhea_content_1'
        },
        {
          id: 2,
          title: 'how_do_you_get_it',
          isExpandable: true,
          content: 'gonorrhea_content_2'
        },
        {
          id: 3,
          title: 'what_are_the_symptoms',
          isExpandable: true,
          content: 'gonorrhea_content_3'
        },
        {
          id: 4,
          title: 'how_can_you_prevent_it',
          isExpandable: true,
          content: 'gonorrhea_content_4'
        },
        {
          id: 5,
          title: 'how_do_you_treat_it',
          isExpandable: true,
          content: 'gonorrhea_content_5'
        }
      ]
    }
  },
  {
    id: 5,
    title: 'hiv_aids',
    image: require('@/src/assets/images/icon_hiv_aids.png'),
    route: '/(tabs)/info/[categories]/stis/sti-types/hiv_aids',
    routeParams: {
      headerTitle: 'hiv_aids',
      backTitle: 'sti_short_info',
      mainImage: require('@/src/assets/images/icon_hiv_aids.png'),
      items: [
        {
          id: 1,
          title: 'what_is_it',
          isExpandable: true,
          content: 'hiv_aids_content_1'
        },
        {
          id: 2,
          title: 'how_do_you_get_it',
          isExpandable: true,
          content: 'hiv_aids_content_2'
        },
        {
          id: 3,
          title: 'what_are_the_symptoms',
          isExpandable: true,
          content: 'hiv_aids_content_3'
        },
        {
          id: 4,
          title: 'how_can_you_prevent_it',
          isExpandable: true,
          content: 'hiv_aids_content_4'
        },
        {
          id: 5,
          title: 'how_do_you_treat_it',
          isExpandable: true,
          content: 'hiv_aids_content_5'
        }
      ]
    }
  },
  {
    id: 6,
    title: 'hpv',
    image: require('@/src/assets/images/icon_hpv.png'),
    route: '/(tabs)/info/[categories]/stis/sti-types/hpv',
    routeParams: {
      headerTitle: 'hpv',
      backTitle: 'sti_short_info',
      mainImage: require('@/src/assets/images/icon_hpv.png'),
      items: [
        {
          id: 1,
          title: 'what_is_it',
          isExpandable: true,
          content: 'hpv_content_1'
        },
        {
          id: 2,
          title: 'how_do_you_get_it',
          isExpandable: true,
          content: 'hpv_content_2'
        },
        {
          id: 3,
          title: 'what_are_the_symptoms',
          isExpandable: true,
          content: 'hpv_content_3'
        },
        {
          id: 4,
          title: 'how_can_you_prevent_it',
          isExpandable: true,
          content: 'hpv_content_4'
        },
        {
          id: 5,
          title: 'how_do_you_treat_it',
          isExpandable: true,
          content: 'hpv_content_5'
        }
      ]
    }
  },
  {
    id: 7,
    title: 'syphilis',
    image: require('@/src/assets/images/icon_syphilis.png'),
    route: '/(tabs)/info/[categories]/stis/sti-types/syphilis',
    routeParams: {
      headerTitle: 'syphilis',
      backTitle: 'sti_short_info',
      mainImage: require('@/src/assets/images/icon_syphilis.png'),
      items: [
        {
          id: 1,
          title: 'what_is_it',
          isExpandable: true,
          content: 'syphilis_content_1'
        },
        {
          id: 2,
          title: 'how_do_you_get_it',
          isExpandable: true,
          content: 'syphilis_content_2'
        },
        {
          id: 3,
          title: 'what_are_the_symptoms',
          isExpandable: true,
          content: 'syphilis_content_3'
        },
        {
          id: 4,
          title: 'how_can_you_prevent_it',
          isExpandable: true,
          content: 'syphilis_content_4'
        },
        {
          id: 5,
          title: 'how_do_you_treat_it',
          isExpandable: true,
          content: 'syphilis_content_5'
        }
      ]
    }
  },
  {
    id: 8,
    title: 'trichomoniasis',
    image: require('@/src/assets/images/icon_trichomoniasis.png'),
    route: '/(tabs)/info/[categories]/stis/sti-types/trichomoniasis',
    routeParams: {
      headerTitle: 'trichomoniasis',
      backTitle: 'sti_short_info',
      mainImage: require('@/src/assets/images/icon_trichomoniasis.png'),
      items: [
        {
          id: 1,
          title: 'what_is_it',
          isExpandable: true,
          content: 'trichomoniasis_content_1'
        },
        {
          id: 2,
          title: 'how_do_you_get_it',
          isExpandable: true,
          content: 'trichomoniasis_content_2'
        },
        {
          id: 3,
          title: 'what_are_the_symptoms',
          isExpandable: true,
          content: 'trichomoniasis_content_3'
        },
        {
          id: 4,
          title: 'how_can_you_prevent_it',
          isExpandable: true,
          content: 'trichomoniasis_content_4'
        },
        {
          id: 5,
          title: 'how_do_you_treat_it',
          isExpandable: true,
          content: 'trichomoniasis_content_5'
        }
      ]
    }
  }
];

const STIGridPage = () => {
  const i18n = new I18n({ en, es });
  i18n.locale = getLocales()[0].languageCode || 'en';

  const handleCardPress = (sti: typeof stiList[0]) => {
    console.log("HERE", sti.route)
    router.push(sti.route as any);
  };

  return (
    <View style={styles.container}>
      <StatusBar 
        backgroundColor={Platform.OS === 'android' ? 'black' : 'white'}
        barStyle={Platform.OS === 'android' ? 'light-content' : 'dark-content'}
      />

      <HeaderWithBookmark 
        title={i18n.t('back_button')}
        bookmarkData={{
          title: 'sti_information',
          description: 'sti_short_info',
          route: 'STIGrid',
          params: {
            backTitle: 'back_button',
            mainImage: require('@/src/assets/images/stisIcon.png')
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
        <View style={styles.content}>
          <Text style={styles.title}>
            {i18n.t('sti_information')}
          </Text>
          <View style={styles.imageContainer}>
          
          </View>
          <View style={styles.grid}>
            {stiList.map((sti) => (
              <Pressable
                key={sti.id}
                style={styles.card}
                onPress={() => handleCardPress(sti)}
              >
                <View style={styles.cardImageContainer}>
                  <Image 
                    source={sti.image}
                    style={styles.cardImage}
                  />
                </View>
                <Text 
                  style={styles.cardTitle}
                  numberOfLines={2}
                  ellipsizeMode="tail"
                >
                  {i18n.t(sti.title)}
                </Text>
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
    backgroundColor: '#F3F6F6',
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
    flex: 1,
    gap: 2,
  },
  headerTitle: {
    fontSize: 17,
    fontFamily: 'System',
    color: '#000000',
    flex: 1,
    marginRight: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookmarkButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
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
    lineHeight: 25,
    color: '#000000', 
    marginBottom: 16,
  },
  imageContainer: {
    alignItems: 'center',
  },
  mainImage: {
    width: 166,
    height: 200,
    resizeMode: 'contain',
    marginBottom: 24,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 16,
  },
  card: {
    width: cardWidth,
    height: 200,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    justifyContent: 'flex-start',
  },
  cardImageContainer: {
    width: 100,
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    marginBottom: 16,
    alignSelf: 'center',

  },
  cardImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
  },
  cardTitle: {
    fontFamily: 'SFProText-Medium',
    fontSize: 16,
    fontWeight: '500',
    color: '#45359D',
    textAlign: 'center',
    width: '100%',
  }
});

export default STIGridPage; 