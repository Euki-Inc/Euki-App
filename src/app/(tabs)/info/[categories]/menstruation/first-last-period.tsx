import { Text } from '@/src/components/CustomText';
import MenstruationLayout from '@/src/components/layout/MenstruationLayout';
import { menstruationData } from '@/src/data/menstruation-data';
import en from '@/src/lib/lang/en.json';
import es from '@/src/lib/lang/es.json';
import { getLocales } from 'expo-localization';
import { router } from 'expo-router';
import { I18n } from 'i18n-js';
import React from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';


const FirstLastPeriod = () => {
  const periodsData = menstruationData.sections[1];
  const i18n = new I18n({ en, es });
  i18n.locale = getLocales()[0].languageCode || 'en';
  

  const handlePeriodPress = (periodType: string) => {
    if (periodType === 'menarquia') {
        console.log('Navigate to Menarquia');
        router.push('/(tabs)/info/[categories]/menstruation/menarquia');
    //   navigation.navigate('Menarquia');
    } else if (periodType === 'menopausia') {
        console.log('Navigate to Menopausia');
        router.push('/(tabs)/info/[categories]/menstruation/menopause');
    //   navigation.navigate('Menopausia');
    }
  };

  return (
    <MenstruationLayout
      title={i18n.t("menstruation")}
      sectionTitle={i18n.t("first_period_to_last_period")}
      mainImage={require('@/src/assets/images/menstruacionIcon.png')}
      description={i18n.t("first_period_to_last_period_content")}
      bookmarkData={{
        title: 'first_period_to_last_period',
        description: 'first_period_to_last_period_content',
        route: 'MenstruationPeriods',
        params: {
          headerTitle: 'first_period_to_last_period',
          backTitle: 'menstruation',
          mainImage: require('@/src/assets/images/menstruacionIcon.png'),
          description: 'first_period_to_last_period_content'
        }
      }}
    >
      <View style={styles.periodsContainer}>
        <Pressable 
          style={styles.periodCard}
          onPress={() => handlePeriodPress('menarquia')}
        >
          <Image 
            source={require('@/src/assets/images/menarquia.png')}
            style={styles.periodImage}
          />
          <Text style={styles.periodTitle}>{i18n.t("menarche")}</Text>
        </Pressable>

        <Pressable 
          style={styles.periodCard}
          onPress={() => handlePeriodPress('menopausia')}
        >
          <Image 
            source={require('@/src/assets/images/menopausia.png')}
            style={styles.periodImage}
          />
          <Text style={styles.periodTitle}>{i18n.t("menopause")}</Text>
        </Pressable>
      </View>
    </MenstruationLayout>
  );
};

const styles = StyleSheet.create({
  periodsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 16,
  },
  periodCard: {
    width: 170,
    height: 194,
    flex: 1,
    marginHorizontal: 8,
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  periodImage: {
    width: '100%',
    height: 120,
    resizeMode: 'contain',
    marginBottom: 12,
  },
  periodTitle: {
    fontSize: 16,
    color: '#4A3880',
    textAlign: 'center',
    fontWeight: '600'
  },
});

export default FirstLastPeriod; 