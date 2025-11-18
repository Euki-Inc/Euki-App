import { USA_STATES } from '@/src/constants/states';
import { KeyValueType } from '@/src/types/supportTypes';

export const convertToSentence = (string: string): string => {
  if (!string || typeof string !== 'string') {
    throw new Error(`Invalid string value: ${string}`);
  }
  const pascalCamelRegex = /([a-z])([A-Z])/g;

  const camelCaseString = string.replace(/_/g, ' ');

  const spacedString = camelCaseString.replace(pascalCamelRegex, '$1 $2');

  const capitalizedString =
    spacedString.charAt(0).toLocaleUpperCase() +
    spacedString.slice(1).toLowerCase();

  return capitalizedString;
};

export const convertToQuery = (params: KeyValueType): string => {
  if (!params) {
    return '';
  }

  const queryString = Object.entries(params)
    .map(([key, value]) => {
      return `${encodeURIComponent(key)}=${encodeURIComponent(
        value.toString(),
      )}`;
    })
    .join('&');
  return `?${queryString}`;
};

export const transformToPhoneNumber = (number: string): string => {
  const digitsOnly = number.replace(/\D/g, '');
  return `tel:+1${digitsOnly}`;
};

export const getRegionName = (value: string): string | undefined => {
  return Object.keys(USA_STATES).find(key => USA_STATES[key] === value);
};

export const formatRegionsListAsShortName = (regions?: string[]): string => {
  if (regions) {
    return regions.map(key => getRegionName(key)).join(', ');
  }
  return '';
};

export const sanitizeHtml = (html: string) => {
  return html.replace(/\\/g, '').replace(/"/g, '"');
};
