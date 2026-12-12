import AsyncStorage from '@react-native-async-storage/async-storage';
import { Buffer } from 'buffer';
import { Directory, File, Paths } from 'expo-file-system';
import * as SQLite from 'expo-sqlite';
import { Platform } from 'react-native';
import crypto from 'react-native-quick-crypto';

import { getLegacyEncKey } from '@/src/storage/secureSecrets';

const DB_NAME = 'calendar.sqlite';

/** Survives intentional AsyncStorage wipes after delete-all so native PIN isn't re-imported. */
export const LEGACY_MIGRATION_COMPLETE_KEY = 'legacy-migration-complete';

/** Platform-specific keys used only when reading legacy native storage. */
const IOS_PIN_KEY = 'PinCodeKey';
const ANDROID_PIN_KEY = 'pin_code';
/** Unified AsyncStorage key for the migrated pin. */
const PIN_CODE_STORAGE_KEY = 'pinCode';


/** Verify a pin value exists, then save it to AsyncStorage under `pinCode`. */
const savePinToAsyncStorage = async (pin: unknown): Promise<void> => {
  console.log('[findNativeDataFiles] Pin value from native source:', pin);
  if (pin == null || pin === '') {
    console.log('[findNativeDataFiles] Pin missing or empty — skipping AsyncStorage write');
    return;
  }

  const value = String(pin);
  console.log(`[findNativeDataFiles] Saving pin to AsyncStorage as ${PIN_CODE_STORAGE_KEY}`);
  await AsyncStorage.setItem(PIN_CODE_STORAGE_KEY, value);

  const verified = await AsyncStorage.getItem(PIN_CODE_STORAGE_KEY);
  console.log(`[findNativeDataFiles] AsyncStorage read-back ${PIN_CODE_STORAGE_KEY}:`, verified);
};


export async function findEukiDataFile() {
  const isIOS = Platform.OS === 'ios';

  if(isIOS) {
    await findCoreDataFiles();
  } else {
    await findAndroidDataFile();
  }
}


const ANDROID_LEGACY_DB_DIR = '/data/user/0/com.kollectivemobile.euki/databases';
const ANDROID_LEGACY_DB_NAME = 'euki';

export async function findAndroidDataFile() {
  console.log("Finding Android data file");
  let db: SQLite.SQLiteDatabase;
  try {
    db = await SQLite.openDatabaseAsync(ANDROID_LEGACY_DB_NAME, {}, ANDROID_LEGACY_DB_DIR);
  } catch (error) {
    console.log('[findNativeDataFiles] Android legacy DB not found — skipping PIN migration', error);
    return;
  }

  try {
    const tables = await db.getAllAsync<{ name: string }>(
      "SELECT name FROM sqlite_master WHERE type='table'",
    );
    if (!tables.some((t) => t.name === 'AppSettings')) {
      console.log('[findNativeDataFiles] AppSettings table not found — skipping Android PIN migration');
      return;
    }

    const appSettingsRows = await db.getAllAsync<{ pin_code?: string | null }>(
      'SELECT * FROM AppSettings;',
    );
    console.log('app setting rows:', appSettingsRows);
    console.log(`[findNativeDataFiles] Android AppSettings count: ${appSettingsRows.length}`);

    const pinFromSettings = appSettingsRows[0]?.[ANDROID_PIN_KEY];
    console.log(`[findNativeDataFiles] Read Android key ${ANDROID_PIN_KEY}:`, pinFromSettings);
    await savePinToAsyncStorage(pinFromSettings);
  } finally {
    await db.closeAsync().catch(() => {});
  }
}



export async function findCoreDataFiles() {
  const docPath = Paths.document.uri;
  const docDir = new Directory(docPath);

  const eukiDataFile = new File(docPath, 'euki.data');
  console.log('EUKI DATA FILE EXISTS', eukiDataFile.exists);

if (!eukiDataFile.exists) {
    console.log('[findNativeDataFiles] euki.data not found — skipping decrypt / PIN migration');
    return;
  }

  const ENCRYPTION_KEY = await getLegacyEncKey();
  if (ENCRYPTION_KEY.length !== 16) {
    console.error(
      `[findNativeDataFiles] Legacy userdata enc key missing or invalid (expected 16 chars, got ${ENCRYPTION_KEY.length}). Skipping euki.data PIN migration.`,
    );
    return;
  }

  const userData = eukiDataFile.textSync();
  const key = Buffer.from(ENCRYPTION_KEY, 'utf8');
  const keyArrayBuffer = key.buffer.slice(
    key.byteOffset,
    key.byteOffset + key.byteLength,
  );

  const iv = new Uint8Array(0);
  const decipher = crypto.createDecipheriv('aes-128-ecb', keyArrayBuffer, iv);
  decipher.setAutoPadding(true);

  const decrypted = Buffer.concat([
    decipher.update(userData, 'base64'),
    decipher.final(),
  ]);

  const decryptedData = decrypted.toString('utf8');
  console.log('DECRYPTED DATA :', decryptedData);

  // Migrate PinCodeKey from decrypted euki.data JSON → AsyncStorage.
  try {
    const parsed = JSON.parse(decryptedData) as Record<string, unknown>;
    console.log(`[findNativeDataFiles] Read iOS key ${IOS_PIN_KEY}:`, parsed[IOS_PIN_KEY]);
    await savePinToAsyncStorage(parsed[IOS_PIN_KEY]);
  } catch (error) {
    console.error('[findNativeDataFiles] Failed to parse decrypted euki.data JSON:', error);
  }
}


export async function deleteLegacyData() {
  const isIOS = Platform.OS === 'ios';

  if(isIOS) {
    await deleteCoreDataFiles();
  } else {
    await deleteAndroidDataFile();
  }
}


export async function deleteCoreDataFiles() {
  const docPath = Paths.document.uri;
  const coreDataDir = docPath.replace('/Documents/', '/Library/Application Support/');
  const coreDataFilePath = new Directory(coreDataDir + "Euki.sqlite");
  const calendarFile = new File(coreDataFilePath); // stores calendar data
  const eukiDataFile = new File(docPath, 'euki.data'); // stores PIN code
  console.log('CALENDAR FILE EXISTS', calendarFile.exists, 'EUKI DATA FILE EXISTS', eukiDataFile.exists);

  calendarFile.exists && calendarFile.delete();
  eukiDataFile.exists && eukiDataFile.delete();

  console.log('[findNativeDataFiles] Deleted legacy data files successfully:', !calendarFile.exists && !eukiDataFile.exists);
}

export async function deleteAndroidDataFile() {
  // Do not open the DB here — an open handle blocks deletion.
  try {
    await SQLite.deleteDatabaseAsync(ANDROID_LEGACY_DB_NAME, ANDROID_LEGACY_DB_DIR);
    console.log('[findNativeDataFiles] Deleted legacy Android euki database');
  } catch (error) {
    console.error('[findNativeDataFiles] Failed to delete legacy Android euki database:', error);
  }
}