import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { SectionList, StyleSheet, TouchableOpacity, View } from 'react-native';

import Colors from '@/src/components/styles/colors';
import { USA_STATES } from '@/src/constants/states';


import { AlertBox } from '@/src/components/AlertBox';
import BoxProviderItem, {
  ProvidersItemSchema,
} from '@/src/components/BoxProviderItem';
import { Text } from '@/src/components/CustomText';
import ErrorModal from '@/src/components/ErrorModal';
import { AppHeader } from '@/src/components/Header';
import { HeaderProviders } from '@/src/components/HeaderProviders';
import OverlayOnboarding from '@/src/components/OverlayOnboarding';
import LoadingScreen from '@/src/components/screens/LoadingScreen';

import { useFetchProvidersAndTeleProviders } from '@/src/services/providersService';
import {
  ClinicsGroupByState,
  ProvidersFormatedList,
} from '@/src/types/providerTypes';

import filterClinicsByDistance from '@/src/utils/filterByDistance';
import { filterProvidersClinics } from '@/src/utils/filterClinicHelpers';
import { groupClinicsByStates } from '@/src/utils/providerUtils';

import useLocalStorage, { FiltersSchema } from '@/src/hooks/useLocalStorage';
import useNotesLocalStorage from '@/src/hooks/useNotesLocalStorage';
import useUserDataLocalStorage from '@/src/hooks/useUserLocalStorage';
import en from '@/src/lib/lang/en.json';
import es from '@/src/lib/lang/es.json';
import { getLocales } from 'expo-localization';
import { useSQLiteContext } from 'expo-sqlite';
import { I18n } from 'i18n-js';



const ProvidersPage = () => {
  const db = useSQLiteContext();
  const i18n = new I18n({ en, es });
  i18n.locale = getLocales()[0].languageCode || 'en';

  const { dataUserDataStorage, saveUserDataStorage, getUserDataStoredData } =
    useUserDataLocalStorage();
  const { dataNotesStorage, getNotesStoredData } = useNotesLocalStorage();
  const { dataStorage, getStoredData, saveStorageData } = useLocalStorage();

  const [showAllResults, setShowAllResults] = useState(true);
  const [isErrorModalVisible, setIsErrorModalVisible] = useState(false);

  const [allAPIClinicsByState, setAllAPIClinicsByState] = useState<
    ClinicsGroupByState[]
  >([]);
  const [isLoading, setIsLoading] = useState(true);

  const [separatedLists, setSeparatedLists] = useState<{
    inRange: ClinicsGroupByState[];
    outOfRange: ClinicsGroupByState[];
  }>({ inRange: [], outOfRange: [] });

  const isInitialDataProcessed = useRef(false);

  const {
    data: dataProvidersAndTeleProviders,
    isLoading: isFetchingProviders,
    error: fetchError,
    refetch
  } = useFetchProvidersAndTeleProviders();

  const LOADING_TIMEOUT = 30000;

  // const db = useSQLiteContext();
  // const test = db.getFirstSync('SELECT zip FROM zip_codes', [92109]);
  // console.log("test ", test);
  // // db.getFirstSync('SELECT sqlite_version()')
  //     // const tableCheck = db.getFirstAsync<{ name: string }>(
  //     //   "SELECT name FROM sqlite_master WHERE type='table' AND name='zip_codes'"
  //     // );

  //     // console.log("tableCheck ", tableCheck);
  //     const userLocation = db.getFirstAsync<{
  //       zip: string;
  //       lat: string;
  //       lng: string;
  //       city: string;
  //       state_name: string;
  //     }>(
  //       'SELECT zip, lat, lng, city, state_name FROM zip_codes WHERE zip = ? LIMIT 1',
  //       ['92109']
  //     );
  //     console.log("userLocation ", userLocation);

  useEffect(() => {
    console.log('🔍 Estado del error:', {
      fetchError,
      hayDatos: !!dataProvidersAndTeleProviders,
      isFetching: isFetchingProviders,
      isLoading,
      modalVisible: isErrorModalVisible
    });
  }, [fetchError, dataProvidersAndTeleProviders, isLoading]);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    console.log('⏱️ Estado del timeout:', {
      isFetching: isFetchingProviders,
      isLoading,
      hayDatos: !!dataProvidersAndTeleProviders,
      modalVisible: isErrorModalVisible
    });

    if ((isFetchingProviders || isLoading) && !dataProvidersAndTeleProviders) {
      console.log('⏳ Iniciando timeout de', LOADING_TIMEOUT, 'ms');
      console.log("dataStorage ", dataStorage)
      console.log("dataProvidersAndTeleProviders ", dataProvidersAndTeleProviders);
      timeoutId = setTimeout(() => {
        console.log('⚠️ Timeout alcanzado - Mostrando modal');
        setIsErrorModalVisible(true);
      }, LOADING_TIMEOUT);
    }

    return () => {
      if (timeoutId) {
        console.log('🧹 Limpiando timeout porque:', {
          isFetching: isFetchingProviders,
          isLoading,
          hayDatos: !!dataProvidersAndTeleProviders
        });
        clearTimeout(timeoutId);
      }
    };
  }, [isFetchingProviders, isLoading, dataProvidersAndTeleProviders]);

  const handleRetry = () => {
    console.log('🔄 Intentando recargar datos');
    setIsErrorModalVisible(false);
    refetch();
  };

  const handleReset = async () => {
    console.log('🗑️ Iniciando reset completo');
    setIsErrorModalVisible(false);
    try {
      console.log('🔄 Iniciando reset...');
      const keysToCheck = [
        'euky-storage',           
        'euky-userData-storage',  
      ];
      
      const beforeReset = await AsyncStorage.multiGet(keysToCheck);
      console.log('📦 Datos antes del reset:', beforeReset);
      
      await AsyncStorage.multiRemove(keysToCheck);

      const afterReset = await AsyncStorage.multiGet(keysToCheck);
      console.log('📦 Datos después del reset:', afterReset);
      
      // navigation.navigate('welcomeForm' as never);
    } catch (error) {
      console.error('Error resetting storage:', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getUserDataStoredData();
      getNotesStoredData();
      getStoredData();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []),
  );

  useFocusEffect(
    useCallback(() => {
      console.log("useFocusEffect")
      const processData = async () => {
        const userData = await getUserDataStoredData();
        const prevRoute = userData?.prevRoute;

        if (dataProvidersAndTeleProviders && !isInitialDataProcessed.current) {
          if (prevRoute === 'providerDetail') {
            saveUserDataStorage({
              ...userData,
              prevRoute: undefined,
            });
          } else {
            await orderAndFilterInitialData(dataProvidersAndTeleProviders);
            isInitialDataProcessed.current = true;
          }
        }
      };

      processData();

      return () => {
        isInitialDataProcessed.current = false;
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [dataProvidersAndTeleProviders]),
  );

  const groupByStateAndDistance = async (
    allClinicsByState: ClinicsGroupByState[],
    howFarCanTravel?: string,
  ): Promise<ClinicsGroupByState[]> => {
    const storedData = await getStoredData();
    const zip = storedData?.userResponse?.zipCode;
    let groupedClinicsByStateResult = allClinicsByState;

    if (zip && howFarCanTravel) {
      const userLocation = db.getFirstSync('SELECT lat, lng, zip, city, state_name FROM zip_codes WHERE zip = ?', [zip]);
      console.log("test ", userLocation);
      
      const filteredByDistanceClinics: ProvidersItemSchema[] =
        await filterClinicsByDistance({
          userLocation: userLocation as any,
          distanceInMiles: Number(howFarCanTravel),
          statesClinicsData: allClinicsByState,
          zipCode: zip.toString(),
        });

      groupedClinicsByStateResult = [
        {
          state: 'Nearest',
          data: filteredByDistanceClinics,
        },
        ...allClinicsByState.filter(group => group.state === 'NA'),
      ];
    }
    return groupedClinicsByStateResult;
  };

  const applyAllFilters = async (
    allClinicsByState: ClinicsGroupByState[],
    filters?: FiltersSchema,
    howFarCanTravel?: string,
    weeksPregnant?: string,
  ): Promise<ClinicsGroupByState[]> => {
    let shouldShowAll = true;
    setShowAllResults(true);
    const groupedByStateAndDistanceResult = howFarCanTravel
      ? await groupByStateAndDistance(allClinicsByState, howFarCanTravel)
      : allClinicsByState;

    if (filters?.providerDistance) {
      setShowAllResults(false);
      shouldShowAll = false;
    }

    const filteredClinics = filters
      ? await filterProvidersClinics(
          filters,
          groupedByStateAndDistanceResult,
          weeksPregnant,
          dataNotesStorage,
        )
      : groupedByStateAndDistanceResult;

    const separated = filteredClinics.reduce(
      (acc, section) => {
        const inRangeItems = section.data.filter(item => item.inDistanceRange);
        const outOfRangeItems = section.data.filter(
          item => !item.inDistanceRange,
        );

        if (inRangeItems.length > 0) {
          acc.inRange.push({ ...section, data: inRangeItems });
        }
        if (outOfRangeItems.length > 0) {
          acc.outOfRange.push({ ...section, data: outOfRangeItems });
        }
        return acc;
      },
      {
        inRange: [] as ClinicsGroupByState[],
        outOfRange: [] as ClinicsGroupByState[],
      },
    );

    setSeparatedLists(separated);
    return shouldShowAll
      ? [...separated.inRange, ...separated.outOfRange]
      : separated.inRange;
  };

  const orderAndFilterInitialData = async (
    initialData: ProvidersFormatedList,
  ): Promise<void> => {
    console.log("orderAndFilterInitialData")
    const storedData = await getStoredData();
    const allClinicsByState = groupClinicsByStates(initialData?.clinics || []);
    const howFarCanTravel = storedData?.filters?.providerDistance?.value;
    const weeksPregnant = storedData?.userResponse?.weeksPregnant;

    setAllAPIClinicsByState(allClinicsByState);
    await applyAllFilters(
      allClinicsByState,
      storedData?.filters,
      howFarCanTravel,
      weeksPregnant,
    );
    setIsLoading(false);
  };

  const handleOnPressProvider = (
    urlSlug: string,
    providerType: string,
    state?: string,
    distance?: number,
    stateName?: string,
    medLmp?: number,
  ): void => {
    // navigation.navigate('providerDetail', {
    //   urlSlug,
    //   providerType,
    //   state,
    //   distance,
    //   stateName,
    //   medLmpOverride: medLmp,
    // });
  };

  const handleFinishOnboarding = (): void => {
    const newLocalState = {
      ...dataUserDataStorage,
      userActions: {
        onBoardingEnd: true,
      },
    };
    saveUserDataStorage(newLocalState);
  };

  const handleOnPressMoreResults = (): void => {
    setShowAllResults(true);
  };

  const renderFooterComponent = () => {
    if (!showAllResults && separatedLists.outOfRange.length > 0) {
      return (
        <TouchableOpacity
          style={styles.moreResults}
          onPress={handleOnPressMoreResults}>
          <Text size={14} weight="bold" color={Colors.light.primary}>
            {`${i18n.t('more_results').toLocaleUpperCase()} (${separatedLists.outOfRange.reduce(
              (acc, section) => acc + section.data.length,
              0,
            )})`}
          </Text>
        </TouchableOpacity>
      );
    }
    return null;
  };

  const handleOnFilter = async (filters: FiltersSchema): Promise<void> => {
    try {
      setIsLoading(true);

      const newStorageData = { ...dataStorage, filters: filters };
      await saveStorageData(newStorageData);

      const howFarCanTravel = filters.providerDistance?.value;
      const weeksPregnant = dataStorage?.userResponse?.weeksPregnant;

      await applyAllFilters(
        allAPIClinicsByState,
        filters,
        howFarCanTravel,
        weeksPregnant,
      );
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const MemoizedBoxProviderItem = memo(BoxProviderItem);

  const renderSectionHeader = ({
    section: { state, data },
  }: {
    section: ClinicsGroupByState;
  }) => {
    return (
      <View>
        {data.length > 0 && (
          <AlertBox
            style={styles.alertBox}
            type="success"
            title={
              state === 'NA'
                ? i18n.t('national_header')
                : state === 'Nearest'
                ? i18n.t('other_options_header')
                : USA_STATES[state]
            }>
            {state === 'NA' && <Text>{i18n.t('national_copy')}</Text>}
            {state === 'Nearest' && (
              <Text>{i18n.t('other_options_copy')}</Text>
            )}
          </AlertBox>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      
      {!isFetchingProviders && 
        !isLoading &&
        !isErrorModalVisible &&
        dataProvidersAndTeleProviders &&
        !dataUserDataStorage?.userActions?.onBoardingEnd && (
          <OverlayOnboarding onFinished={handleFinishOnboarding} />
        )}

      {(isFetchingProviders || isLoading) && !isErrorModalVisible && <LoadingScreen />}

      <ErrorModal 
        isVisible={isErrorModalVisible}
        onRetry={handleRetry}
        onReset={handleReset}
      />

        <AppHeader navLink="welcome" title={i18n.t('findcare_button')} />
      <HeaderProviders onFilter={handleOnFilter} />

      {!isErrorModalVisible && (
        <SectionList
          windowSize={5}
          initialNumToRender={10}
          maxToRenderPerBatch={5}
          updateCellsBatchingPeriod={50}
          removeClippedSubviews={true}
          onEndReachedThreshold={0.5}
          sections={
            showAllResults
              ? [...separatedLists.inRange, ...separatedLists.outOfRange]
              : separatedLists.inRange
          }
          keyExtractor={(item, index) => `${item.id}-${index}`}
          renderSectionHeader={renderSectionHeader}
          ListFooterComponent={renderFooterComponent}
          renderItem={({ item, section }) => {
            return item.inDistanceRange || showAllResults ? (
              <MemoizedBoxProviderItem
                onPress={handleOnPressProvider}
                note={dataNotesStorage[item.id]}
                provider={item}
                state={section.state as string}
                stateName={item.state}
              />
            ) : null;
          }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  alertBox: {
    borderTopColor: Colors.black,
    borderTopWidth: 1,
  },
  loading: {
    position: 'static',
    padding: 20,
  },
  moreResults: {
    alignItems: 'center',
    borderBottomColor: Colors.black,
    borderBottomWidth: 1,
    borderTopColor: Colors.black,
    borderTopWidth: 1,
    justifyContent: 'center',
    paddingVertical: 24,
    paddingHorizontal: 6,
  },
});

export default ProvidersPage;

