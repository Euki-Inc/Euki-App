import {
  FC,
  ReactElement,
  useCallback,
  useRef,
  useState
} from 'react';
  
import { Dimensions, Pressable, StyleSheet, View } from 'react-native';
import { SwiperFlatList } from 'react-native-swiper-flatlist';
  
import { useFocusEffect } from '@react-navigation/native';
  
import Colors from '@/src/components/styles/colors';
import { KeyValueType } from '@/src/types/supportTypes';
  
import InitialFormQ0 from './q0';
import InitialFormQ1 from './q1';
import InitialFormQ2 from './q2';
import InitialFormQ3 from './q3';
import InitialFormQ4 from './q4';
import InitialFormQ5 from './q5';
  
  import { Text } from '@/src/components/CustomText';
import { ProgressBar } from '@/src/components/ui/ProgressBar';
  
  import useLocalStorage, { StorageSchema } from '@/src/hooks/useLocalStorage';
import en from '@/src/lib/lang/en.json';
import es from '@/src/lib/lang/es.json';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocales } from 'expo-localization';
import { router } from 'expo-router';
import { I18n } from 'i18n-js';

  const { width } = Dimensions.get('window');
  
  type InitialFormProps = {
    onCancel?: () => void;
    onNotNow?: () => void;
  };
  
  const InitialForm: FC<InitialFormProps> = ({
    onCancel,
    onNotNow,
  }: InitialFormProps) => {
    const i18n = new I18n({ en, es });
    i18n.locale = getLocales()[0].languageCode || 'en';
        
    const scrollRef = useRef<SwiperFlatList>(null);
    
    const [currentPosition, setCurrentPosition] = useState(0);
    const [formResponses, setFormResponses] = useState<StorageSchema['userResponse']>({});
    const [progress, setProgress] = useState(0);
    const [formKey, setFormKey] = useState(Date.now());
  
    const { saveStorageData } = useLocalStorage();
  
    const addDataToForm = async (stepValue: KeyValueType): Promise<void> => {
      const newFormData = { ...formResponses, ...stepValue };
      setFormResponses(newFormData);
      
      if (isLastSlider) {
        const newStorageData: StorageSchema = {
          userResponse: newFormData,
          filters: {
            providerDistance: newFormData.howFarCanTravel,
          },
        };
        
        const saveResult = await saveStorageData(newStorageData);
        if (saveResult?.result) {
          router.push('/(tabs)/info/[categories]/abortion/providers');
        }
      }
    };
  
    const goToPrev = (): void => {
      const currentIndex: number = scrollRef.current?.getCurrentIndex() as number;
      const prevIndex: number = currentIndex - 1;
      if (prevIndex >= 0) {
        scrollRef.current?.scrollToIndex({
          index: prevIndex,
        });
      }
    };
  
    const goToNext = (stepValue: any): void => {
      const currentIndex: number = scrollRef.current?.getCurrentIndex() as number;
      const nextIndex: number = currentIndex + 1;
      if (sliders.length !== nextIndex) {
        scrollRef.current?.scrollToIndex({
          index: nextIndex,
        });
      }
      stepValue && addDataToForm(stepValue);
    };
  
    const handleCancel = (): void => {
      if (onCancel) {
        onCancel();
      }
    };
  
    const handleNotNow = (): void => {
      if (onNotNow) {
        onNotNow();
      }
    };
  
    const sliders: ReactElement[] = [
      <InitialFormQ0 key="q0" onNextPage={goToNext} handleNotNow={handleNotNow} />,
      <InitialFormQ1 key="q1" onNextPage={goToNext} />,
      <InitialFormQ2 key="q2" onNextPage={goToNext} />,
      <InitialFormQ3 key="q3" onNextPage={goToNext} />,
      <InitialFormQ4 key="q4" onNextPage={goToNext} />,
      <InitialFormQ5 key="q5" onNextPage={goToNext} />,
    ];
    const isLastSlider = currentPosition === sliders.length - 1;
  
    const handleOnChangeIndex = (index: number): void => {
      setCurrentPosition(index);
      setProgress((index * 100) / (sliders.length - 1));
    };
  
    useFocusEffect(
      useCallback(() => {
        const checkAndReset = async () => {
          try {
            const value = await AsyncStorage.getItem('euky-storage');
            if (!value) {
              console.log('🔄 Reseteando formulario completamente');
              setFormKey(Date.now());
              setCurrentPosition(0);
              setFormResponses({});
              setProgress(0);
            }
          } catch (error) {
            console.error('❌ Error checking storage:', error);
          }
        };
        checkAndReset();
      }, [])
    );
  
    return (
      <View style={styles.container} key={formKey}>
        <View style={styles.headerContainer}>
          <View style={styles.headerContainerActions}>
            <Pressable
              style={styles.headerContainerActionsButton}
              onPress={goToPrev}>
              {currentPosition > 1 && (
                <Text style={styles.headerContainerActionsButtonLabel}>
                  {'<'} {i18n.t('back_button').toLocaleUpperCase()}
                </Text>
              )}
            </Pressable>
            <Pressable
              style={styles.headerContainerActionsButton}
              onPress={handleCancel}>
              <Text style={styles.headerContainerActionsButtonLabel}>
                {i18n.t('cancel').toLocaleUpperCase()}
              </Text>
            </Pressable>
          </View>
          {currentPosition > 0 && <ProgressBar progress={progress} />}
        </View>
  
        <SwiperFlatList
          style={styles.container}
          disableGesture={true}
          ref={scrollRef}
          showPagination={false}
          data={sliders}
          renderItem={({ item, index }) => (
            <View style={styles.child} key={index}>
              {item}
            </View>
          )}
          onChangeIndex={({ index }) => handleOnChangeIndex(index)}
        />
      </View>
    );
  };
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
    headerContainer: {
      paddingHorizontal: 24,
    },
    headerContainerActions: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    headerContainerActionsButton: {
      padding: 12,
    },
    headerContainerActionsButtonLabel: {
      color: Colors.light.primary,
      fontSize: 12,
      fontWeight: 'bold',
    },
    child: {
      flex: 1,
      width,
      padding: 24,
    },
  });
  
  export default InitialForm;
  