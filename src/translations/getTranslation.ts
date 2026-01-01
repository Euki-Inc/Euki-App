import en from "@/src/lib/lang/en.json";
import es from "@/src/lib/lang/es.json";
import { getLocales } from "expo-localization";
import { I18n } from "i18n-js";

export const getCurrentLocale = () => {
    return getLocales()[0].languageCode || 'en';
};

export const getTranslation = (key: string) => {
    const i18n = new I18n({ en, es });
    i18n.locale = getCurrentLocale();
    return i18n.t(key);
}