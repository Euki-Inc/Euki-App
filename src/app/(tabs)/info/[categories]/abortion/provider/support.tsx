import { useFocusEffect } from '@react-navigation/native';
import { memo, useCallback, useEffect, useState } from 'react';
import { SectionList, StyleSheet, View } from 'react-native';

import { useFetchAllSupports } from '@/src/services/supportService';

import { AlertBox } from '@/src/components/AlertBox';
import BoxSuppportItem from '@/src/components/BoxSupportItem';
import { AppHeader } from '@/src/components/Header';
import { HeaderProviders } from '@/src/components/HeaderProviders';
import LoadingScreen from '@/src/components/screens/LoadingScreen';

import { Text } from '@/src/components/CustomText';
import Colors from '@/src/components/styles/colors';
import { USA_STATES } from '@/src/constants/states';
import { SupportsGroupByState } from '@/src/types/supportTypes';
import { filterSupports } from '@/src/utils/filterClinicHelpers';
import { orderSupportsByStates } from '@/src/utils/supportUtils';

import useLocalStorage, { FiltersSchema } from '@/src/hooks/useLocalStorage';
import useNotesLocalStorage from '@/src/hooks/useNotesLocalStorage';
import en from '@/src/lib/lang/en.json';
import es from '@/src/lib/lang/es.json';
import { RelativePathString, router } from 'expo-router';
import { I18n } from 'i18n-js';



// Memoizar el componente BoxSupportItem
const MemoizedBoxSupportItem = memo(BoxSuppportItem);

// Memoizar los renderizadores
const renderSectionHeader =
  (i18n: I18n) =>
  ({ section: { state } }) =>
    (
      <AlertBox
        style={styles.alertBox}
        type="success"
        title={USA_STATES[state]}>
        {state === 'NA' && <Text>{i18n.t('national_copy')}</Text>}
      </AlertBox>
    );

const renderItem =
  (dataNotesStorage, onPressSupport) =>
  ({ item }) =>
    (
      <MemoizedBoxSupportItem
        note={dataNotesStorage[item.id]}
        onPress={onPressSupport}
        support={item}
      />
    );

const SupportPage = () => {
  const i18n = new I18n({ en, es });
  const { dataNotesStorage, getNotesStoredData } = useNotesLocalStorage();
  const { dataStorage, getStoredData, saveStorageData } = useLocalStorage();

  useFocusEffect(
    useCallback(() => {
      getNotesStoredData();
      getStoredData();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []),
  );

  const {
    data: dataProvidersAndTeleProviders,
    isLoading: isFetchingProviders,
  } = useFetchAllSupports();

  const [allSupports, setAllSupports] = useState<SupportsGroupByState[]>([]);
  const [allSupportsFilter, setAllSupportsFilter] = useState<
    SupportsGroupByState[]
  >([]);

  useEffect(() => {
    (async () => {
      if (dataProvidersAndTeleProviders) {
        const groupedSupportsByStates = orderSupportsByStates(
          dataProvidersAndTeleProviders,
        );

        setAllSupports(groupedSupportsByStates);
        setAllSupportsFilter(groupedSupportsByStates);

        const storedData = await getStoredData();
        if (storedData && storedData?.filters) {
          applyFilters(storedData.filters, groupedSupportsByStates);
        }
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataProvidersAndTeleProviders]);

  const handleOnPressSupport = useCallback(
    (urlSlug: string): void => router.push(`/(tabs)/info/[categories]/abortion/provider/support-detail?urlSlug=${urlSlug}` as RelativePathString),
    [router],
  );

  const renderLoader = useCallback(() => {
    if (isFetchingProviders) {
      return <LoadingScreen style={styles.loading} />;
    }
    return null;
  }, [isFetchingProviders]);

  const applyFilters = useCallback(
    async (
      filters: FiltersSchema,
      supports: SupportsGroupByState[],
    ): Promise<void> => {
      const notesStorage = await getNotesStoredData();
      const filtered = filterSupports(filters, supports, notesStorage);
      setAllSupportsFilter(filtered);
    },
    [getNotesStoredData],
  );

  const handleOnFilter = useCallback(
    async (filters: FiltersSchema): Promise<void> => {
      const newStorageData = {
        ...dataStorage,
        filters: filters,
      };
      await saveStorageData(newStorageData);
      applyFilters(filters, allSupports);
    },
    [dataStorage, saveStorageData, applyFilters, allSupports],
  );

  // Memoizar los renderizadores con sus dependencias
  const memoizedRenderItem = useCallback(
    renderItem(dataNotesStorage, handleOnPressSupport),
    [dataNotesStorage, handleOnPressSupport],
  );

  const memoizedRenderSectionHeader = useCallback(
    renderSectionHeader(i18n),
    [i18n],
  );

  return (
    <View style={styles.container}>
      <AppHeader navLink="welcome" title="Find care" />
      <HeaderProviders onFilter={handleOnFilter} />
      <SectionList
        sections={allSupportsFilter}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        renderSectionHeader={memoizedRenderSectionHeader}
        renderItem={memoizedRenderItem}
        ListFooterComponent={renderLoader}
        windowSize={5}
        initialNumToRender={10}
        maxToRenderPerBatch={5}
        updateCellsBatchingPeriod={50}
        removeClippedSubviews={true}
        getItemLayout={(data, index) => ({
          length: 100,
          offset: 100 * index,
          index,
        })}
      />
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
});

export default memo(SupportPage);
