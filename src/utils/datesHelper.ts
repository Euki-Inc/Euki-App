import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
dayjs.extend(customParseFormat);

export const YYYYMMDD = 'YYYY-MM-DD';

type GestationalAge = {
  weeks: number;
  days: number;
};

export const dateExtract = (obj: { [key: string]: any }): string | null => {
    if (typeof obj === 'object' && obj !== null && !Array.isArray(obj)) {
      for (const value of Object.values(obj)) {
        if (typeof value === 'string' && !isNaN(Date.parse(value))) {
          const date = new Date(value);
          return date.toISOString().split('T')[0];
        }
      }
    }
    return null;
  };
  
  export const customRound = (input: string | number): number => {
    const num = typeof input === 'string' ? parseFloat(input) : input;
    if (isNaN(num)) {
      throw new Error('Invalid input: not a number');
    }
  
    const integerPart = Math.floor(num);
    const decimalPart = num - integerPart;
  
    return decimalPart < 0.5 ? Math.floor(num) : Math.ceil(num);
  };

export const isValidDate = (date: string): boolean => {
  return dayjs(date, YYYYMMDD, true).isValid();
};

export const calculateGestationalAge = (
  dateString: string,
): GestationalAge | undefined => {
  if (isValidDate(dateString)) {
    const inputDate = new Date(dateString);
    const currentDate = new Date();

    const diffInMilliseconds = currentDate.getTime() - inputDate.getTime();
    const diffInDays = Math.floor(diffInMilliseconds / (1000 * 60 * 60 * 24));

    const weeks = Math.floor(diffInDays / 7);
    const days = diffInDays % 7;

    return {
      weeks: weeks,
      days: days,
    };
  } else {
    return undefined;
  }
};
