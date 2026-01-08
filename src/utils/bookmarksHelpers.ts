import AsyncStorage from '@react-native-async-storage/async-storage';
// import { AppRootShema } from '@/schemas/appRouterShemas';

function cleanParams(obj: Record<string, any>) {
    const cleaned = Object.fromEntries(Object.entries(obj).filter(([_, v]) => v !== undefined));
    // Remove fields that vary by language and backTitle from the comparison
    const { backTitle, buttonText, source, ...paramsWithoutLanguageDependent } = cleaned;
    return paramsWithoutLanguageDependent;
}

/**
 * Normalizes a route by removing query parameters
 */
function normalizeRoute(route: string): string {
    const queryIndex = route.indexOf('?');
    return queryIndex !== -1 ? route.substring(0, queryIndex) : route;
}

/**
 * Extracts the route, params JSON, and expandedItemId from a bookmark key
 * Expected format: route-{JSON}-expandedItemId or route-{JSON}
 * Also handles: route?query-{JSON}-expandedItemId
 */
function parseBookmarkKey(key: string): { route: string; paramsJson: string; expandedItemId?: string } | null {
    try {
        // Find where the JSON part starts (look for pattern: -{ or ?...-{)
        // We need to find the dash that immediately precedes the JSON object
        let jsonStartIndex = -1;
        let jsonStartPattern = '-{';
        
        // First, try to find the standard pattern
        jsonStartIndex = key.indexOf(jsonStartPattern);
        
        // If not found, the JSON might be after query parameters
        // Look for any occurrence of a dash followed by an opening brace
        if (jsonStartIndex === -1) {
            // Try to find any dash-brace pattern
            for (let i = 0; i < key.length - 1; i++) {
                if (key[i] === '-' && key[i + 1] === '{') {
                    jsonStartIndex = i;
                    break;
                }
            }
        }
        
        if (jsonStartIndex === -1) {
            // Fallback: try to parse from the end backwards
            // Look for the last dash and see if what follows is a number (expandedItemId)
            const lastDashIndex = key.lastIndexOf('-');
            if (lastDashIndex === -1) return null;
            
            const afterLastDash = key.substring(lastDashIndex + 1);
            // If it's just a number, it's likely the expandedItemId
            if (/^\d+$/.test(afterLastDash)) {
                // Find the second-to-last dash
                const secondLastDash = key.lastIndexOf('-', lastDashIndex - 1);
                if (secondLastDash === -1) return null;
                
                const route = key.substring(0, secondLastDash);
                const paramsJson = key.substring(secondLastDash + 1, lastDashIndex);
                
                // Validate that paramsJson looks like JSON
                try {
                    JSON.parse(paramsJson);
                    return { route, paramsJson, expandedItemId: afterLastDash };
                } catch {
                    return null;
                }
            }
            return null;
        }
        
        const route = key.substring(0, jsonStartIndex);
        const afterJsonStart = key.substring(jsonStartIndex + 1); // Skip the '-'
        
        // Find the matching closing brace for the JSON object
        let braceCount = 0;
        let jsonEndIndex = -1;
        for (let i = 0; i < afterJsonStart.length; i++) {
            if (afterJsonStart[i] === '{') braceCount++;
            if (afterJsonStart[i] === '}') braceCount--;
            if (braceCount === 0) {
                jsonEndIndex = i;
                break;
            }
        }
        
        if (jsonEndIndex === -1) return null;
        
        const paramsJson = afterJsonStart.substring(0, jsonEndIndex + 1);
        const remaining = afterJsonStart.substring(jsonEndIndex + 1);
        
        // Validate that paramsJson is valid JSON
        try {
            JSON.parse(paramsJson);
        } catch {
            return null;
        }
        
        // Check if there's an expandedItemId after the JSON
        if (remaining.startsWith('-')) {
            const expandedItemId = remaining.substring(1);
            return { route, paramsJson, expandedItemId };
        }
        
        return { route, paramsJson };
    } catch (e) {
        return null;
    }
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
        console.log("BOOKMARKS OBJ ", bookmarksObj);
        console.log("Expanded Item Id ", bookmarkData.expandedItemId);
        
        const normalizedRoute = normalizeRoute(String(bookmarkData.route));
        
        Object.keys(bookmarksObj).forEach((key) => {
            console.log("Compare 5 ", bookmarkData.route);
            console.log("KEY ", key);
            
            if (typeof key !== 'string') {
                return; // Skip non-string keys
            }
            
            try {
                const parsed = parseBookmarkKey(key);
                if (!parsed) {
                    return; // Skip keys that can't be parsed
                }
                
                const normalizedKeyRoute = normalizeRoute(parsed.route);
                
                // Check if routes match
                if (normalizedKeyRoute !== normalizedRoute) {
                    return; // Routes don't match, skip
                }
                
                // Parse the params JSON
                const rawParams = JSON.parse(parsed.paramsJson);
                const { mainImage, ...cleanParamsFromStorage } = rawParams;
                const cleanedParamsFromStorage = cleanParams(cleanParamsFromStorage);
                
                if (bookmarkData.expandedItemId == null) {
                    // No expandedItemId - just compare params
                    console.log("Compare ", JSON.stringify(cleanedParamsFromStorage), JSON.stringify(cleanedParams));
                    if (JSON.stringify(cleanedParamsFromStorage) === JSON.stringify(cleanedParams)) {
                        found = true;
                        console.log('✅ Bookmark found (without expandedItemId)');
                    }
                } else {
                    // Compare both params and expandedItemId
                    const expandedItemIdStr = String(bookmarkData.expandedItemId);
                    const expandedItemIdFromKey = parsed.expandedItemId ?? 'null';
                    
                    console.log("Compare 2 ", JSON.stringify(cleanedParamsFromStorage),
                        JSON.stringify(cleanedParams),
                        expandedItemIdFromKey === expandedItemIdStr);
                    
                    if (
                        JSON.stringify(cleanedParamsFromStorage) === JSON.stringify(cleanedParams) &&
                        expandedItemIdFromKey === expandedItemIdStr
                    ) {
                        found = true;
                        console.log('✅ Bookmark found (with expandedItemId)');
                    }
                }
            } catch (e) {
                console.log('❌ Error processing key:', key, e);
                // Continue to next key instead of setting found = false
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
        console.log('bookmarkData being saved', bookmarkData);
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

        const normalizedRoute = normalizeRoute(String(bookmarkData.route));
        
        let matchingKey = Object.keys(bookmarksObj).find((key) => {
            if (typeof key !== 'string') return false;
            
            try {
                const parsed = parseBookmarkKey(key);
                if (!parsed) return false;
                
                const normalizedKeyRoute = normalizeRoute(parsed.route);
                
                // Check if routes match
                if (normalizedKeyRoute !== normalizedRoute) return false;
                
                // Parse the params JSON
                const rawParams = JSON.parse(parsed.paramsJson);
                const { mainImage, ...cleanParamsFromStorage } = rawParams;
                const cleanedParamsFromStorage = cleanParams(cleanParamsFromStorage);
                
                if (fromFullPage) {
                    // For full page, don't check expandedItemId
                    return (
                        JSON.stringify(cleanedParamsFromStorage) === JSON.stringify(cleanedParams)
                    );
                } else {
                    // Compare both params and expandedItemId
                    const expandedItemIdStr = String(bookmarkData.expandedItemId ?? 'null');
                    const expandedItemIdFromKey = parsed.expandedItemId ?? 'null';
                    
                    return (
                        JSON.stringify(cleanedParamsFromStorage) === JSON.stringify(cleanedParams) &&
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
