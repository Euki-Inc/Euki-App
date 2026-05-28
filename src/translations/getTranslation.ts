import en from "@/src/lib/lang/2026en.json";
import es from "@/src/lib/lang/2026es.json";

import { getLocales } from "expo-localization";
import { I18n } from "i18n-js";

// Single shared instance so i18n-js internals (MissingTranslation, etc.) always
// have a valid this.i18n reference. Creating new I18n() on every call can
// lead to "Property 'i18n' doesn't exist" in Hermes when helpers run.
const i18n = new I18n({ en, es });

export const getCurrentLocale = () => {
    return getLocales()?.[0]?.languageCode ?? 'en';
};

export const getTranslation = (key: string): string => {
    try {
        i18n.locale = getCurrentLocale();
        return i18n.t(key);
    } catch {
        return key;
    }
}