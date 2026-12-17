import en from "@/src/lib/lang/2026en.json";
import es from "@/src/lib/lang/2026es.json";

import { getLocales } from "expo-localization";
import { I18n } from "i18n-js";

// Single shared instance so i18n-js internals (MissingTranslation, etc.) always
// have a valid this.i18n reference. Creating new I18n() on every call can
// lead to "Property 'i18n' doesn't exist" in Hermes when helpers run.
const i18n = new I18n({ en, es });
i18n.defaultLocale = 'en';
i18n.enableFallback = true;
// Locale files are flat; some keys contain "." (e.g. contraception_uid_2_list.57).
// Use a separator that never appears in keys so dotted names resolve as single keys.
i18n.defaultSeparator = '\u0001';

export type SupportedLocale = 'en' | 'es';

export const getCurrentLocale = (): SupportedLocale => {
    const code = getLocales()?.[0]?.languageCode?.toLowerCase();
    return code === 'es' ? 'es' : 'en';
};

export const getTranslation = (
    key: string,
    options?: Record<string, string | number>,
): string => {
    try {
        i18n.locale = getCurrentLocale();
        const value = i18n.t(key, options);
        // Empty locale strings (common in incomplete ES packs) should fall back to English.
        if (typeof value === 'string' && value.trim().length > 0 && value !== key) {
            return value;
        }
        i18n.locale = 'en';
        const fallback = i18n.t(key, options);
        return typeof fallback === 'string' && fallback.trim().length > 0 ? fallback : key;
    } catch {
        console.error(`Translation not found for key: ${key}`);
        return key;
    }
};