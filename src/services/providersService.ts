import { API_URL } from '@/src/constants/envConstants';
import { getApiHeaders } from '@/src/storage/secureSecrets';
import { KeyValueType } from '@/src/types/supportTypes';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  ClinicSchema,
  ProvidersFormatedList,
  ProvidersSchemaResponse,
} from '@/src/types/providerTypes';

import {
  formatProviders,
  formatSingleProviderDetailPage,
  formatSingleTeleProviderDetailPage,
  formatTeleProviders,
} from '@/src/utils/providerUtils';

import {
  TelehealthProviderSchema,
  TelehealthSchemaResponse,
} from '@/src/types/telehealthProviderTypes';

import { ProviderDetailPageSchema } from '@/src/app/(tabs)/info/[categories]/abortion/provider/provider-detail';
import { StorageSchema } from '@/src/hooks/useLocalStorage';
import { convertToQuery } from '@/src/utils/stringHelpers';
import { QueryFunctionContext, useQuery } from '@tanstack/react-query';

interface CachedProviders {
  data: ProvidersFormatedList;
  timestamp: number;
}

interface StorageSchemaWithCache extends Omit<StorageSchema, 'providers'> {
  providers?: CachedProviders;
}

// Variables globales para trackear el estado
let currentFetchPromise: Promise<ProvidersFormatedList> | null = null;
let fetchStartTime: number | null = null;
let lastSuccessfulData: ProvidersFormatedList = { clinics: [], next: null };
let lastSuccessfulUrl: string | null = null;
let isFetchingTelehealth: boolean = true;

export function useGetProviderBySlug(slug: string, payload: KeyValueType) {
  return useQuery({
    queryKey: ['getProviderBySlug', slug, payload],
    queryFn: GetProviderBySlug,
  });
}
export async function GetProviderBySlug(
  context: QueryFunctionContext<['getProviderBySlug', string, KeyValueType]>,
): Promise<ProviderDetailPageSchema> {
  const [, slug, queryParams] = context.queryKey;
  const queryString = convertToQuery(queryParams);
  const url: string = `${API_URL}/provider/${slug}${queryString}`;
  const response = await fetch(url, {
    method: 'GET',
    headers: await getApiHeaders(),
  });

  if (!response.ok) {
    if (response.status === 429) {
      console.log('⛔️ Error 429: Too Many Requests - Rate limit exceeded');
    }
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const jsonResponse = (await response.json()) as { clinic: ClinicSchema };
  const formatedResponse = formatSingleProviderDetailPage(jsonResponse);
  return formatedResponse;
}

export function useGetTeleProviderBySlug(slug: string, payload: KeyValueType) {
  return useQuery({
    queryKey: ['getTeleProviderBySlug', slug, payload],
    queryFn: GetTeleProviderBySlug,
  });
}
export async function GetTeleProviderBySlug(
  context: QueryFunctionContext<
    ['getTeleProviderBySlug', string, KeyValueType]
  >,
): Promise<ProviderDetailPageSchema> {
  const [, slug, queryParams] = context.queryKey;
  const queryString = convertToQuery(queryParams);
  const url: string = `${API_URL}/telehealth-provider/${slug}${queryString}`;
  const response = await fetch(url, {
    method: 'GET',
    headers: await getApiHeaders(),
  });

  if (!response.ok) {
    if (response.status === 429) {
      console.log('⛔️ Error 429: Too Many Requests - Rate limit exceeded');
    }
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const jsonResponse = (await response.json()) as {
    telehealthProvider: TelehealthProviderSchema;
  };
  const formatedResponse = formatSingleTeleProviderDetailPage(jsonResponse);
  return formatedResponse;
}

export async function FetchProvidersAndTeleProviders(): Promise<ProvidersFormatedList> {
  const fetchAllData = async (
    url: string,
    isTelehealth: boolean,
    accumulatedData: ProvidersFormatedList = lastSuccessfulData,
  ): Promise<ProvidersFormatedList> => {
    const localStorage = await AsyncStorage.getItem('euky-storage');
    const localStorageJson = JSON.parse(
      localStorage as string,
    ) as StorageSchemaWithCache;

    if (localStorageJson?.providers?.timestamp) {
      const isStale = Date.now() - localStorageJson.providers.timestamp > 5 * 60 * 1000;
      if (!isStale) {
        lastSuccessfulData = { clinics: [], next: null };
        lastSuccessfulUrl = null;
        isFetchingTelehealth = true;
        return localStorageJson.providers.data;
      }
    }

    try {
      if (lastSuccessfulUrl && url !== lastSuccessfulUrl) {
        url = lastSuccessfulUrl;
        isTelehealth = isFetchingTelehealth;
      }

      const response = await fetch(url, {
        method: 'GET',
        headers: await getApiHeaders(),
      });

      if (!response.ok) {
        if (response.status === 429) {
          lastSuccessfulData = accumulatedData;
          lastSuccessfulUrl = url;
          isFetchingTelehealth = isTelehealth;
          await new Promise(resolve => setTimeout(resolve, 3000));
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("data ", data)
      const formattedData = isTelehealth
        ? await formatTeleProviders(data as TelehealthSchemaResponse)
        : await formatProviders(data as ProvidersSchemaResponse);

      accumulatedData.clinics = accumulatedData.clinics.concat(
        formattedData.clinics,
      );
      accumulatedData.next = data.next;

      lastSuccessfulData = accumulatedData;
      lastSuccessfulUrl = data.next || null;
      isFetchingTelehealth = isTelehealth;

      console.log(`Accumulated providers: ${accumulatedData.clinics.length}`);

      if (data.next) {
        await new Promise(resolve => setTimeout(resolve, 2000));
        return fetchAllData(data.next, isTelehealth, accumulatedData);
      } else if (isTelehealth) {

        await new Promise(resolve => setTimeout(resolve, 2000));
        lastSuccessfulUrl = `${API_URL}/providers?locale=en-US`;
        isFetchingTelehealth = false;
        return fetchAllData(
          `${API_URL}/providers?locale=en-US`,
          false,
          accumulatedData,
        );
      } else {

        const newStorageData = {
          ...localStorageJson,
          providers: {
            data: accumulatedData,
            timestamp: Date.now()
          }
        };
        AsyncStorage.setItem('euky-storage', JSON.stringify(newStorageData));
        lastSuccessfulData = { clinics: [], next: null };
        lastSuccessfulUrl = null;
        isFetchingTelehealth = true;
        return accumulatedData;
      }
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        throw new Error('Request timeout');
      }
      throw error;
    }
  };

  return fetchAllData(`${API_URL}/telehealth-providers?locale=en-US`, true);
}

export function useFetchProvidersAndTeleProviders() {

  return useQuery({
    queryKey: ['fetchProvidersAndTeleProviders'],
    queryFn: async () => {
      if (currentFetchPromise) {
        return currentFetchPromise;
      }

      fetchStartTime = Date.now();
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 30000);
      
      try {
        currentFetchPromise = FetchProvidersAndTeleProviders();
        const result = await currentFetchPromise;
        clearTimeout(timeoutId);
        return result;
      } catch (error) {
        clearTimeout(timeoutId);
        throw error;
      } finally {
        currentFetchPromise = null;
        fetchStartTime = null;
      }
    },
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    retry: 3,
    retryDelay: attemptIndex => Math.min(2000 * 2 ** attemptIndex, 30000),
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
}
