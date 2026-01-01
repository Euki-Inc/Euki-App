import AsyncStorage from '@react-native-async-storage/async-storage';
// import { AppRootShema } from '@/schemas/appRouterShemas';

function cleanParams(obj: Record<string, any>) {
    const cleaned = Object.fromEntries(Object.entries(obj).filter(([_, v]) => v !== undefined));
    // Remove fields that vary by language and backTitle from the comparison
    const { backTitle, buttonText, source, ...paramsWithoutLanguageDependent } = cleaned;
    return paramsWithoutLanguageDependent;
}

export async function isBookmarkInStorage(bookmarkData: {
    route: keyof any;
    params?: Record<string, any>;
    expandedItemId?: string;
}): Promise<boolean> {
    try {
        const bookmarks = await AsyncStorage.getItem('euki-bookmarks');
        if (!bookmarks) return false;
        const bookmarksObj = JSON.parse(bookmarks);
        const { mainImage, ...paramsWithoutImage } = bookmarkData.params || {};
        const cleanedParams = cleanParams(paramsWithoutImage);

        console.log('🔍 Buscando bookmark con datos:', {
            route: bookmarkData.route,
            params: bookmarkData.params,
            cleanedParams,
            expandedItemId: bookmarkData.expandedItemId,
        });

        let found = false;
        Object.keys(bookmarksObj).forEach((key) => {
            if (typeof key !== 'string' || !key.startsWith(`${bookmarkData.route}-`)) return;
            try {
                if (bookmarkData.expandedItemId == null) {
                    const paramsPart = key.substring(key.indexOf('-') + 1);
                    const rawParams = JSON.parse(paramsPart);
                    const { mainImage, ...cleanParamsFromStorage } = rawParams;
                    const cleanedParamsFromStorage = cleanParams(cleanParamsFromStorage);

                    console.log('📋 Comparing (without expandedItemId):', {
                        key,
                        cleanedParamsFromStorage,
                        cleanedParams,
                        paramsMatch:
                            JSON.stringify(cleanedParamsFromStorage) ===
                            JSON.stringify(cleanedParams),
                    });

                    if (
                        JSON.stringify(cleanedParamsFromStorage) === JSON.stringify(cleanedParams)
                    ) {
                        found = true;
                        console.log('✅ Bookmark found (without expandedItemId)');
                    }
                } else {
                    const lastDashIndex = key.lastIndexOf('-');
                    if (lastDashIndex === -1) return;

                    const paramsPart = key.substring(key.indexOf('-') + 1, lastDashIndex);
                    const expandedItemIdFromKey = key.substring(lastDashIndex + 1);

                    const rawParams = JSON.parse(paramsPart);
                    const { mainImage, ...cleanParamsFromStorage } = rawParams;
                    const cleanedParamsFromStorage = cleanParams(cleanParamsFromStorage);

                    const expandedItemIdStr = bookmarkData.expandedItemId ?? 'null';

                    console.log('📋 Comparing (with expandedItemId):', {
                        key,
                        cleanedParamsFromStorage,
                        cleanedParams,
                        expandedItemIdFromKey,
                        expandedItemIdStr,
                        paramsMatch:
                            JSON.stringify(cleanedParamsFromStorage) ===
                            JSON.stringify(cleanedParams),
                        expandedItemIdMatch: expandedItemIdFromKey === expandedItemIdStr,
                    });

                    if (
                        JSON.stringify(cleanedParamsFromStorage) ===
                            JSON.stringify(cleanedParams) &&
                        expandedItemIdFromKey === expandedItemIdStr
                    ) {
                        found = true;
                        console.log('✅ Bookmark found (with expandedItemId)');
                    }
                }
            } catch (e) {
                console.log('❌ Error processing key:', key, e);
            }
        });

        console.log('🔍 Search result:', found);
        return found;
    } catch (error) {
        console.log('❌ General error in isBookmarkInStorage:', error);
        return false;
    }
}

export async function toggleBookmarkInStorage(
    bookmarkData: {
        title: string;
        description: string;
        route: keyof any;
        expandedItemId?: string;
        params?: Record<string, any>;
    },
    isBookmarked: boolean,
    fromFullPage?: boolean
): Promise<boolean> {
    const BOOKMARKS_STORAGE_KEY = 'euki-bookmarks';

    try {
        console.log('bookmarkData', bookmarkData);
        const currentBookmarks = await AsyncStorage.getItem(BOOKMARKS_STORAGE_KEY);
        const bookmarksObj = currentBookmarks ? JSON.parse(currentBookmarks) : {};
        const { mainImage, ...paramsWithoutImage } = bookmarkData.params || {};
        const cleanedParams = cleanParams(paramsWithoutImage);

        let baseKey: string;
        if (fromFullPage) {
            baseKey = `${String(bookmarkData.route)}-${JSON.stringify(cleanedParams)}`;
        } else {
            const expandedItemIdStr = bookmarkData.expandedItemId ?? 'null';
            baseKey = `${String(bookmarkData.route)}-${JSON.stringify(cleanedParams)}-${expandedItemIdStr}`;
        }

        let matchingKey = Object.keys(bookmarksObj).find((key) => {
            if (!key.startsWith(`${bookmarkData.route}-`)) return false;
            try {
                if (fromFullPage) {
                    const paramsPart = key.substring(key.indexOf('-') + 1);
                    const rawParams = JSON.parse(paramsPart);
                    const { mainImage, ...cleanParamsFromStorage } = rawParams;
                    const cleanedParamsFromStorage = cleanParams(cleanParamsFromStorage);

                    return (
                        JSON.stringify(cleanedParamsFromStorage) === JSON.stringify(cleanedParams)
                    );
                } else {
                    const lastDashIndex = key.lastIndexOf('-');
                    if (lastDashIndex === -1) return false;

                    const paramsPart = key.substring(key.indexOf('-') + 1, lastDashIndex);
                    const expandedItemIdFromKey = key.substring(lastDashIndex + 1);

                    const rawParams = JSON.parse(paramsPart);
                    const { mainImage, ...cleanParamsFromStorage } = rawParams;
                    const cleanedParamsFromStorage = cleanParams(cleanParamsFromStorage);

                    const expandedItemIdStr = bookmarkData.expandedItemId ?? 'null';
                    return (
                        JSON.stringify(cleanedParamsFromStorage) ===
                            JSON.stringify(cleanedParams) &&
                        expandedItemIdFromKey === expandedItemIdStr
                    );
                }
            } catch (e) {
                return false;
            }
        });

        const newIsBookmarked = !isBookmarked;
        const finalKey = matchingKey || baseKey;

        if (newIsBookmarked) {
            bookmarksObj[finalKey] = {
                title: bookmarkData.title,
                description: bookmarkData.description,
                route: bookmarkData.route,
                expandedItemId: fromFullPage ? undefined : (bookmarkData.expandedItemId ?? null),
                params: bookmarkData.params,
                timestamp: Date.now(),
            };
        } else {
            if (bookmarksObj[finalKey]) {
                delete bookmarksObj[finalKey];
            }
        }

        await AsyncStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(bookmarksObj));
        return newIsBookmarked;
    } catch (error) {
        console.error('❌ Error en toggleBookmarkInStorage:', error);
        return isBookmarked;
    }
}
