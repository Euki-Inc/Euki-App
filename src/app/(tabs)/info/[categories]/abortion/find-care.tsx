import Colors from '@/src/components/styles/colors';
import {
    NavigationProp,
    ParamListBase,
    useFocusEffect,
} from '@react-navigation/native';
import React, { FC, useCallback, useRef, useState } from 'react';
import {
    Image,
    ImageSourcePropType,
    ScrollView,
    StatusBar,
    StyleSheet,
    View
} from 'react-native';

import { Button } from '@/src/components/button';
import { Text } from '@/src/components/CustomText';
import { ExpandedText } from '@/src/components/ExpandedText';
import { AppHeader } from '@/src/components/Header';
// import { LocalizationContext } from '@/src/context/localization-context';
import HTMLView from 'react-native-htmlview';

import useLocalStorage, { StorageSchema } from '@/src/hooks/useLocalStorage';
import en from '@/src/lib/lang/en.json';
import es from '@/src/lib/lang/es.json';
import { HtmlRenderBySizeFN } from '@/src/utils/htmlRenderUtils';
import { getLocales } from 'expo-localization';
import { router } from 'expo-router';
import { I18n } from 'i18n-js';

const imageUrl: ImageSourcePropType = require('@/src/assets/images/find_abortion_care_now.png');

type WelcomePageProps = {
  navigation: NavigationProp<ParamListBase>;
};

const WelcomePage: FC<WelcomePageProps> = ({ navigation }) => {
  const { getStoredData, removeAnswers } = useLocalStorage();
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false); // ✅ Change to false by default
  const [userFormData, setUserFormData] = useState<StorageSchema['userResponse'] | null>(null);
  const isLoadingRef = useRef(false);
  const hasInitialized = useRef(false); // ✅ Initialization control

  const RenderNodeSize16 = HtmlRenderBySizeFN(16, navigation);

  const i18n = new I18n({ en, es });
  i18n.locale = getLocales()[0].languageCode || 'en';

//   const { translations, initializeAppLanguage } = useContext(LocalizationContext);

  // ✅ Check if form is complete
  const isFormComplete = useCallback((formData: StorageSchema['userResponse'] | null): boolean => {
    if (!formData) {
      console.log('🔍 [WelcomePage] No form data');
      return false;
    }

    // ✅ Verify that all required fields are present
    const requiredFields = {
      weeksPregnant: formData.weeksPregnant,
      zipCode: formData.zipCode,
      areMinor: formData.areMinor,
      howFarCanTravel: formData.howFarCanTravel,
      deleteDataOn: formData.deleteDataOn,
    };

    const missingFields = Object.entries(requiredFields)
      .filter(([key, value]) => value === undefined || value === null)
      .map(([key]) => key);

    if (missingFields.length > 0) {
      console.log('🔍 [WelcomePage] Campos faltantes:', missingFields);
      return false;
    }

    console.log('✅ [WelcomePage] Formulario completo:', requiredFields);
    return true;
  }, []);

  // ✅ Clear incomplete form data
  const clearIncompleteFormData = useCallback(async () => {
    try {
      console.log('🧹 [WelcomePage] Clearing incomplete form data...');
      const result = await removeAnswers();
      if (result.result) {
        console.log('✅ [WelcomePage] Form data cleared successfully');
        setUserFormData(null);
      } else {
        console.error('❌ [WelcomePage] Error clearing form data');
      }
    } catch (error) {
      console.error('❌ [WelcomePage] Error clearing data:', error);
    }
  }, [removeAnswers]);

  const handlePress = useCallback((): void => {
    const formComplete = isFormComplete(userFormData);
    
    console.log('🎯 [WelcomePage] Navegando:', {
      formComplete,
      destination: formComplete ? 'providers' : 'InitialFormQ0Ref'
    });
    
    if (formComplete) {
        console.log("FORM COMPLETE")
        router.push('/(tabs)/info/[categories]/abortion/providers');
    } else {
        router.push('/(tabs)/info/[categories]/abortion/find-care-form');
    //   navigation.navigate('WelcomeForm');
    }
  }, [userFormData, isFormComplete, navigation]);

  const handleExpand = useCallback((id: number): void => {
    setExpandedId(prevId => (prevId === id ? null : id));
  }, []);

  // ✅ Load data optimized with cache
  useFocusEffect(
    useCallback(() => {
      const loadUserData = async () => {
        // Avoid multiple simultaneous loads
        if (isLoadingRef.current) {
          console.log('⏳ [WelcomePage] Already loading, avoiding duplicate');
          return;
        }

        try {
          isLoadingRef.current = true;
          
          // ✅ Only show loading if it's the first load and there's no data
          if (!hasInitialized.current && !userFormData) {
            setIsLoading(true);
          }
          
          console.log('📖 [WelcomePage] Loading user data...');
          
          const storedData = await getStoredData();
          const userData = storedData?.userResponse || null;
          
          // ✅ Check if form is complete
          const formComplete = isFormComplete(userData);
          
          if (!formComplete && userData) {
            // 🧹 If form is not complete but there's data, clear it
            console.log('🧹 [WelcomePage] Incomplete form detected, clearing data...');
            await clearIncompleteFormData();
          } else {
            setUserFormData(userData);
            console.log('📊 [WelcomePage] Data loaded:', userData);
          }
          
          hasInitialized.current = true; // ✅ Mark as initialized
          
        } catch (error) {
          console.error('❌ [WelcomePage] Error loading data:', error);
          setUserFormData(null);
        } finally {
          setIsLoading(false);
          isLoadingRef.current = false;
        }
      };

      loadUserData();
    }, []) // Removed getStoredData from dependencies to avoid infinite cycle
  );

  // Initialize language only once
    //   useEffect(() => {
    //     initializeAppLanguage();
    //   }, [initializeAppLanguage]);

  // ✅ Determine button text based on whether form is complete
  const buttonText = isFormComplete(userFormData) 
    ? i18n.t('see_results_button') 
    : i18n.t('carenav_intro_button');


  return (
    <>
      <StatusBar 
        // backgroundColor={Colors.black}
        // barStyle={Platform.OS === 'ios' ? 'dark-content' : 'light-content'}
      />
      <ScrollView>
        <AppHeader
          navLink="backToNative"
          title={i18n.t('abortion')}
          showBookMark={false}
        />
        <View style={styles.container}>
          <View className="flex-row justify-between">
            <Text size={20}>{i18n.t('carenav_intro_header')}</Text>
          </View>
          <View style={styles.containerCenter}>
            <Image style={{ width: 216, height: 200 }} source={imageUrl} />
          </View>
          <View>
            <HTMLView
              renderNode={RenderNodeSize16}
              value={`<p>${i18n.t('carenav_intro_body_1')}</p>`}
            />
          </View>
        </View>
        <View style={styles.container}>
          <Button onPress={handlePress}>
            <Text color={Colors.white}>
              {buttonText}
            </Text>
          </Button>
        </View>

        <View style={styles.container}>
          <Text size={20} style={styles.paragraph}>
            {i18n.t('carenav_intro_body_2')}
          </Text>
          <HTMLView
            renderNode={RenderNodeSize16}
            value={`<p>${i18n.t('carenav_intro_body_3')}</p>`}
          />
        </View>

        <View>
          <ExpandedText
            style={styles.expandedText}
            label={i18n.t('carenav_intro_lower_level_header_1')}
            labelProps={{
              weight: 700,
              color: Colors.light.primary,
            }}
            isExpanded={expandedId === 1}
            onExpand={() => handleExpand(1)}
            icon={{ size: 16 }}>
            <HTMLView
              style={styles.HTMLView}
              renderNode={RenderNodeSize16}
              value={`<p>${i18n.t('carenav_intro_lower_level_body_1')}</p>`}
              onLinkPress={url => {
                navigation.navigate('WebViewPage', {
                  url: url,
                });
              }}
            />
          </ExpandedText>

          <ExpandedText
            style={styles.expandedText}
            label={i18n.t('carenav_intro_lower_level_header_2')}
            labelProps={{
              weight: 700,
              color: Colors.light.primary,
            }}
            isExpanded={expandedId === 2}
            onExpand={() => handleExpand(2)}
            icon={{ size: 16 }}>
            <HTMLView
              style={styles.HTMLView}
              renderNode={RenderNodeSize16}
              value={`<p>${i18n.t('carenav_intro_lower_level_body_2')}</p>`}
              onLinkPress={url =>
                navigation.navigate('WebViewPage', {
                  url: url,
                })
              }
            />
          </ExpandedText>

          <ExpandedText
            style={styles.expandedText}
            label={i18n.t('carenav_intro_lower_level_header_3')}
            labelProps={{
              weight: 700,
              color: Colors.light.primary,
            }}
            isExpanded={expandedId === 3}
            onExpand={() => handleExpand(3)}
            icon={{ size: 16 }}>
            <HTMLView
              style={styles.HTMLView}
              renderNode={RenderNodeSize16}
              value={`<p>${i18n.t('carenav_intro_lower_level_body_3')}</p>`}
              onLinkPress={url =>
                navigation.navigate('WebViewPage', {
                  url: url,
                })
              }
            />
          </ExpandedText>
        </View>

        <View style={[styles.container, { marginBottom: 100 }]}>
          <Button onPress={handlePress}>
            <Text color={Colors.white}>
              {buttonText}
            </Text>
          </Button>
        </View>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 24,
  },
  expandedText: {
    padding: 24,
    backgroundColor: Colors.white,
    borderColor: Colors.black,
    borderWidth: 1,
  },
  HTMLView: {
    marginTop: 10,
  },
  paragraph: {
    marginVertical: 6,
  },
  containerCenter: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  underline: {
    textDecorationLine: 'underline',
  },
});

export default WelcomePage;
