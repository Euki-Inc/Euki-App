import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { FC, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Platform, ScrollView, StyleSheet, View } from 'react-native';

import { Button } from '@/src/components/button';
import { Text } from '@/src/components/CustomText';
import { Icon } from '@/src/components/Icons';
import { Input } from '@/src/components/Input';
import LawsBox from '@/src/components/LawsBox';
import Colors from '@/src/components/styles/colors';
import useLocalStorage, { StorageSchema } from '@/src/hooks/useLocalStorage';
import en from '@/src/lib/lang/en.json';
import es from '@/src/lib/lang/es.json';
import type { UserLocation } from '@/src/types/abortionTypes';
import { KeyValueType } from '@/src/types/supportTypes';
import { getLocales } from 'expo-localization';
import { I18n } from 'i18n-js';

type InitialFormQ2Props = {
  onNextPage?: (stepValue?: KeyValueType) => void;
  formResponses?: StorageSchema['userResponse'];
};

const InitialFormQ2: FC<InitialFormQ2Props> = React.memo(({
  onNextPage,
  formResponses,
}: InitialFormQ2Props) => {
  const i18n = new I18n({ en, es });
  i18n.locale = getLocales()[0].languageCode || 'en';
  
  const [zipCode, setZipCode] = useState('');
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null);
  const [zipError, setZipError] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const { saveWithKey } = useLocalStorage();
  const mountedRef = useRef(true);
  
  // Refs para evitar re-renders innecesarios
  const userLocationRef = useRef<UserLocation | null>(null);
  const zipErrorRef = useRef<string>('');
  const isLoadingRef = useRef<boolean>(false);
  
  // Animaciones para reducir parpadeo
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const errorAnim = useRef(new Animated.Value(0)).current;

  // Cleanup al desmontar
  useEffect(() => {
    return () => {
      mountedRef.current = false;
    };
  }, []);

  // Validación de código postal con debounce
  const validateZipCode = useCallback(async (zip: string) => {
    if (!mountedRef.current) return;
    
    // Animar fade out
    Animated.timing(fadeAnim, {
      toValue: 0.7,
      duration: 150,
      useNativeDriver: true,
    }).start();
    
    isLoadingRef.current = true;
    setIsLoading(true);
    
    if (zip.length !== 5) {
      userLocationRef.current = null;
      zipErrorRef.current = zip.length > 0 ? i18n.t('enter_a_valid_us_zip_code_(5_digits)') : '';
      setUserLocation(null);
      setZipError(zipErrorRef.current);
      isLoadingRef.current = false;
      setIsLoading(false);
      
      // Animar fade in
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }).start();
      return;
    }

    try {
    //   const location = await getZipCodeByZip(zip);

    // TODO: Remove this after testing
      const location = {"city": "San Diego", "lat": "32.78699", "lng": "-117.23273", "state_name": "California", "zip": "92109"}

      if (!mountedRef.current) {
        isLoadingRef.current = false;
        setIsLoading(false);
        return;
      }

      if (!location) {
        zipErrorRef.current = i18n.t('enter_a_valid_us_zip_code_(5_digits)');
        userLocationRef.current = null;
        setZipError(zipErrorRef.current);
        setUserLocation(null);
      } else {
        userLocationRef.current = location;
        zipErrorRef.current = '';
        setUserLocation(location);
        setZipError('');
        saveWithKey('userLocation', location);
      }
    } catch (error) {
      if (!mountedRef.current) {
        isLoadingRef.current = false;
        setIsLoading(false);
        return;
      }
      zipErrorRef.current = i18n.t('enter_a_valid_us_zip_code_(5_digits)');
      userLocationRef.current = null;
      setZipError(zipErrorRef.current);
      setUserLocation(null);
    }
    
    isLoadingRef.current = false;
    setIsLoading(false);
    
    // Animar fade in
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 150,
      useNativeDriver: true,
    }).start();
  }, [i18n, saveWithKey, fadeAnim]);

  // Debounce para validación
  const debounceTimeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  
  // Efecto para validar código postal con debounce
  useEffect(() => {
    if (debounceTimeout.current) {
      clearTimeout(debounceTimeout.current);
    }
    
    // Usar refs para evitar re-renders
    const shouldValidate = zipCode.length === 5 && !userLocationRef.current && !isLoadingRef.current;
    if (shouldValidate) {
      debounceTimeout.current = setTimeout(() => {
        validateZipCode(zipCode);
      }, 300); // Debounce de 300ms
    } else if (zipCode.length < 5) {
      userLocationRef.current = null;
      zipErrorRef.current = '';
      setUserLocation(null);
      setZipError('');
    }
    
    return () => {
      if (debounceTimeout.current) {
        clearTimeout(debounceTimeout.current);
      }
    };
  }, [zipCode, validateZipCode]);

  // Limpiar estado si no hay datos en storage
  useEffect(() => {
    if (!mountedRef.current) return;
    
    const checkStorage = async () => {
      try {
        const value = await AsyncStorage.getItem('euky-storage');
        if (!value) {
          setZipCode('');
          setUserLocation(null);
          setZipError('');
        }
      } catch (error) {
        // Silently handle error
      }
    };
    checkStorage();
  }, []);

  const handleOnChange = useCallback((value: string) => {
    setZipCode(value);
    // Limpiar error cuando el usuario empiece a escribir
    if (value.length < 5 && zipErrorRef.current) {
      zipErrorRef.current = '';
      setZipError('');
    }
  }, []);

  const handleNextClick = useCallback(() => {
    onNextPage && onNextPage({ zipCode });
  }, [onNextPage, zipCode]);

  // Memoizar valores computados para evitar re-cálculos
  const isValidZipCode = useMemo(() => zipCode.length === 5 && userLocation, [zipCode.length, userLocation]);
  
  const showIcon = useMemo(() => zipCode.length > 0, [zipCode.length]);
  
  const iconName = useMemo(() => {
    if (isLoading) return undefined; // Don't show icon when loading
    return isValidZipCode ? 'checkmark' : 'warning';
  }, [isValidZipCode, isLoading]);
  
  const iconColor = useMemo(() => {
    if (isLoading) return 'gray';
    return isValidZipCode ? 'green' : 'red';
  }, [isValidZipCode, isLoading]);

  // Memoizar el componente LawsBox para evitar re-renderizados
  const lawsBoxComponent = useMemo(() => {
    if (!isValidZipCode || !userLocation) return null;
    return (
      <Animated.View style={{ opacity: fadeAnim }}>
        <LawsBox state={userLocation.state_name} fromZipCode={true} />
        <View style={styles.separator} />
      </Animated.View>
    );
  }, [isValidZipCode, userLocation, fadeAnim]);

  // Optimizaciones específicas para Android
  const isAndroid = Platform.OS === 'android';
  const inputStyle = useMemo(() => [
    styles.input,
    isAndroid && styles.inputAndroid
  ], [isAndroid]);

  // Animar error cuando aparece
  useEffect(() => {
    if (zipError) {
      Animated.timing(errorAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(errorAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [zipError, errorAnim]);

  return (
    <View style={styles.sliderItem}>
      <View style={styles.sliderItemHeader}>
        <Text size={20}>{i18n.t('carenav_question_3')}</Text>
      </View>
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        removeClippedSubviews={isAndroid}
        contentContainerStyle={styles.scrollContent}
        bounces={false}
        overScrollMode="never"
      >
        <View style={styles.sliderItemBody}>
          <Animated.View style={[styles.inputContainer, { opacity: fadeAnim }]}>
            <Input
              value={zipCode}
              onChangeText={handleOnChange}
              placeholder={i18n.t('zip_code')}
              keyboardType={
                Platform.OS === 'android' ? 'numeric' : 'number-pad'
              }
              style={inputStyle}
              maxLength={5}
              editable={!isLoading}
              // Optimizaciones específicas para Android
              {...(isAndroid && {
                textAlignVertical: 'center',
                includeFontPadding: false,
                selectTextOnFocus: true,
              })}
            />
            {showIcon && iconName && (
              <View style={styles.icon}>
                <Icon
                  name={iconName}
                  size={24}
                  color={iconColor}
                />
              </View>
            )}
          </Animated.View>

          <Animated.View style={{ opacity: errorAnim }}>
            {zipError && (
              <Text color={Colors.light.errorText} size={12}>
                {zipError}
              </Text>
            )}
          </Animated.View>

          {lawsBoxComponent}
        </View>
      </ScrollView>
      {/* <Text>HELLO</Text> */}
      <View style={styles.sliderItemFooter}>
        <Button disabled={!isValidZipCode || isLoading} onPress={handleNextClick}>
          <Text color={'white'}>{i18n.t('next').toUpperCase()}</Text>
        </Button>
      </View>
    </View>
  );
}, (prevProps, nextProps) => {
  // Solo re-renderizar si las props realmente cambiaron
  return prevProps.onNextPage === nextProps.onNextPage;
});

const styles = StyleSheet.create({
  sliderItem: {
    flex: 1,
    justifyContent: 'space-between',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  sliderItemHeader: {},
  sliderItemBody: {
    marginTop: '20%',
    flex: 1,
  },
  sliderItemFooter: {
    // marginBottom: Platform.OS === 'android' ? 60 : 0,
    marginBottom: 0,
    gap: 12,
    height: '15%',
  },
  inputContainer: {
    position: 'relative',
    justifyContent: 'center',
  },
  input: {
    color: 'black',
    paddingRight: 40,
  },
  inputAndroid: {
    // Optimizaciones específicas para Android
    elevation: 0,
    backgroundColor: 'transparent',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  icon: {
    position: 'absolute',
    right: 10,
    top: '40%',
    transform: [{ translateY: -12 }],
  },
  warningItem: {
    marginVertical: 8,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
  },
  warningIcon: {
    marginTop: 1,
  },
  separator: {
    height: 20,
  },
});

export default InitialFormQ2;
