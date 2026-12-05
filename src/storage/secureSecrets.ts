import * as SecureStore from 'expo-secure-store';

const API_TOKEN_KEY = 'ineedana_api_token';
const LEGACY_ENC_KEY = 'legacy_ios_userdata_enc_key';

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

export async function getApiHeaders(): Promise<Record<string, string>> {
  const token = await getApiToken();
  return {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}
