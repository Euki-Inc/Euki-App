import * as SecureStore from 'expo-secure-store';
import crypto from 'react-native-quick-crypto';

const API_TOKEN_KEY = 'ineedana_api_token';
const LEGACY_ENC_KEY = 'legacy_ios_userdata_enc_key';
const CALENDAR_DB_KEY = 'calendar_db_key';

/**
 * Bootstrap values are inlined from EXPO_PUBLIC_* at bundle time (not secret from
 * build inspection). After first launch they live in Keychain/Keystore.
 */
async function getOrSeedSecret(
  storeKey: string,
  bootstrap: string,
): Promise<string> {
  const existing = await SecureStore.getItemAsync(storeKey);
  if (existing) {
    return existing;
  }

  if (!bootstrap) {
    return '';
  }

  await SecureStore.setItemAsync(storeKey, bootstrap);
  return bootstrap;
}

export async function getApiToken(): Promise<string> {
  return getOrSeedSecret(
    API_TOKEN_KEY,
    process.env.EXPO_PUBLIC_INEEDANA_TOKEN ?? '',
  );
}

export async function getLegacyEncKey(): Promise<string> {
  return getOrSeedSecret(
    LEGACY_ENC_KEY,
    process.env.EXPO_PUBLIC_EUKI_IOS_USERDATA_ENC_KEY ?? '',
  );
}

/**
 * Per-install SQLCipher key for calendar.sqlite.
 * Generated once, stored in SecureStore, reused on every open.
 */
export async function getCalendarDbKey(): Promise<string> {
  const existing = await SecureStore.getItemAsync(CALENDAR_DB_KEY);
  if (existing) {
    console.log('[secureSecrets] get calendar_db_key:', existing);
    return existing;
  }

  const generated = crypto.randomBytes(32).toString('hex');
  console.log('[secureSecrets] set calendar_db_key (generated once):', generated);
  await SecureStore.setItemAsync(CALENDAR_DB_KEY, generated);
  return generated;
}

export async function getApiHeaders(): Promise<Record<string, string>> {
  const token = await getApiToken();
  return {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}
