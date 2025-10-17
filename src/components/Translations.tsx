// import { createContext, useState, useEffect, useCallback, useMemo } from 'react';
// import { getLocales, getCalendars } from 'expo-localization';
// // import LocalizedStrings from 'react-native-localization';
// // import * as RNLocalize from 'react-native-localize';
// import en from '@/src/lib/lang/en.json';
// import es from '@/src/lib/lang/es.json';

// const DEFAULT_LANGUAGE = 'es';

// const languages = { en, es };

// // const translations = new LocalizedStrings(languages);

// export const LocalizationContext = createContext({
//   translations,
//   setAppLanguage: (language: string) => {},
//   appLanguage: DEFAULT_LANGUAGE,
//   initializeAppLanguage: () => {},
// });

// export const LocalizationProvider = ({
//   children,
// }: {
//   children: React.ReactNode;
// }) => {
//   const [appLanguage, setAppLanguage] = useState(DEFAULT_LANGUAGE);
//   const [isInitialized, setIsInitialized] = useState(false);

//   const setLanguage = useCallback((language: string) => {
//     translations.setLanguage(language);
//     setAppLanguage(language);
//   }, []);

//   const initializeAppLanguage = useCallback(async () => {
//     if (isInitialized) {
//       return;
//     }
    
//     let localeCode = DEFAULT_LANGUAGE;
//     const supportedLocaleCodes = translations.getAvailableLanguages();
//     const phoneLocaleCodes = RNLocalize.getLocales().map(
//       locale => locale.languageCode,
//     );
//     phoneLocaleCodes.some(code => {
//       if (supportedLocaleCodes.includes(code)) {
//         localeCode = code;
//         return true;
//       }
//     });
    
//     if (localeCode !== appLanguage) {
//       translations.setLanguage(localeCode);
//       setAppLanguage(localeCode);
//     }
//     setIsInitialized(true);
//   }, [appLanguage, isInitialized]);

//   useEffect(() => {
//     initializeAppLanguage();
//   }, [initializeAppLanguage]);

//   const contextValue = useMemo(() => ({
//     translations,
//     setAppLanguage: setLanguage,
//     appLanguage,
//     initializeAppLanguage,
//   }), [appLanguage, setLanguage, initializeAppLanguage]);

//   return (
//     <LocalizationContext.Provider value={contextValue}>
//       {children}
//     </LocalizationContext.Provider>
//   );
// };
