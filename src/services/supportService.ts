import { API_URL } from '@/src/constants/envConstants';
import { getApiHeaders } from '@/src/storage/secureSecrets';
import { QueryFunctionContext, useQuery } from '@tanstack/react-query';

import {
  KeyValueType,
  SupportOrgSchema,
  SupportResponse,
  SupportsFormatedList,
} from '@/src/types/supportTypes';

import { StorageSchema } from '@/src/hooks/useLocalStorage';
import { convertToQuery } from '@/src/utils/stringHelpers';
import { formatSupports } from '@/src/utils/supportUtils';
import AsyncStorage from '@react-native-async-storage/async-storage';

export function useGetSupportBySlug(slug: string, payload: KeyValueType) {
  return useQuery({
    queryKey: ['getSupportBySlug', slug, payload],
    queryFn: GetSupportBySlug,
  });
}
export async function GetSupportBySlug(
  context: QueryFunctionContext<['getSupportBySlug', string, KeyValueType]>,
): Promise<SupportOrgSchema> {
  const [, slug, queryParams] = context.queryKey;
  const queryString = convertToQuery(queryParams);
  const url: string = `${API_URL}/support-org/${slug}${queryString}`;
  const response = await fetch(url, {
    method: 'GET',
    headers: await getApiHeaders(),
  });

  const jsonResponse = (await response.json()) as {
    supportOrg: SupportOrgSchema;
  };
  return jsonResponse.supportOrg;
}

export type PageParamsType = {
  state: number;
  nextPage: string | null;
};

export function useFetchAllSupports() {
  return useQuery({
    queryKey: ['fetchAllSupports'],
    queryFn: FetchAllSupports,
    staleTime: 1000 * 60 * 60,
    retry: 5,
    retryDelay: attemptIndex => Math.min(2000 * 2 ** attemptIndex, 30000),
  });
}

export async function FetchAllSupports(): Promise<SupportsFormatedList> {
  const fetchAllData = async (
    nextPage: string | null = null,
    accumulatedData: SupportResponse = { supportOrgs: [], next: null },
  ): Promise<SupportsFormatedList> => {
    const queryParams: KeyValueType = {
      locale: 'es',
      orderby: 'alphabetical',
    };

    const queryString = convertToQuery(queryParams);
    const baseUrl = `${API_URL}/support-orgs`;
    const url = nextPage ? nextPage : `${baseUrl}${queryString}`;

    try {
      const localStorage = await AsyncStorage.getItem('euky-storage');
      const localStorageJson = JSON.parse(
        localStorage as string,
      ) as StorageSchema;
      try {
        if (localStorageJson && localStorageJson.supports) {
          return localStorageJson.supports;
        }

        const response = await fetch(url, {
          method: 'GET',
          headers: await getApiHeaders(),
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data: SupportResponse = await response.json();

        accumulatedData.supportOrgs = accumulatedData.supportOrgs.concat(
          data.supportOrgs,
        );
        accumulatedData.next = data.next;

        if (data.next) {
          return fetchAllData(data.next, accumulatedData);
        } else {
          const formatedData = await formatSupports(accumulatedData);
          // Save data to local storage
          const newStorageData = {
            ...localStorageJson,
            supports: formatedData,
          };
          await AsyncStorage.setItem(
            'euky-storage',
            JSON.stringify(newStorageData),
          );

          return formatedData;
        }
      } catch (error) {
        console.error('Error fetching supports:', error);
        const formatedData = await formatSupports(accumulatedData);
        const newStorageData = {
          ...localStorageJson,
          supports: formatedData,
        };
        await AsyncStorage.setItem(
          'euky-storage',
          JSON.stringify(newStorageData),
        );
        return formatedData;
      }
    } catch (error) {
      console.error('Error fetching supports:', error);
      return { supportOrgs: [], next: null };
    }
  };

  return fetchAllData();
}
