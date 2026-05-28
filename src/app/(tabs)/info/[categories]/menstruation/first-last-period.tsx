import { Text } from '@/src/components/CustomText';
import MenstruationLayout from '@/src/components/layout/MenstruationLayout';
import { getTranslation } from '@/src/translations/getTranslation';
import { router } from 'expo-router';
import React from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';


const FirstLastPeriod = () => {
  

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
      title={getTranslation("Info-Menstruation_MenstruationCardLabel")}
      sectionTitle={getTranslation("Info-Menstruation-Accordions_FirstToLastTitle")}
      mainImage={require('@/src/assets/images/menstruacionIcon.png')}
      description={getTranslation("Info-Menstruation-Accordions_FirstToLastContent")}
      bookmarkData={{
        title: 'Info-Menstruation-Accordions_FirstToLastTitle',
        description: 'Info-Menstruation-Accordions_FirstToLastContent',
        route: 'MenstruationPeriods',
        params: {
          headerTitle: 'Info-Menstruation-Accordions_FirstToLastTitle',
          backTitle: 'Info-Menstruation_MenstruationCardLabel',
          mainImage: require('@/src/assets/images/menstruacionIcon.png'),
          description: 'Info-Menstruation-Accordions_FirstToLastContent'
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
          <Text style={styles.periodTitle}>{getTranslation("Info-Menstruation-Accordions_FirstToLastCard1Title")}</Text>
        </Pressable>

        <Pressable 
          style={styles.periodCard}
          onPress={() => handlePeriodPress('menopausia')}
        >
          <Image 
            source={require('@/src/assets/images/menopausia.png')}
            style={styles.periodImage}
          />
          <Text style={styles.periodTitle}>{getTranslation("Info-Menstruation-Accordions_FirstToLastCard2Title")}</Text>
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