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


export async function findAndroidDataFile() {
  console.log("Finding Android data file");
  const db = await SQLite.openDatabaseAsync('euki', {}, '/data/user/0/com.kollectivemobile.euki/databases');
  console.log('Resolved DB path:', db.databasePath);

  const tables = await db.getAllAsync(
    "SELECT name FROM sqlite_master WHERE type='table';"
  );
  console.log("Tables:", tables);
  const rows = await db.getAllAsync('SELECT * FROM CalendarItem;');
  // console.log('CalendarItem rows:', rows);

  const appSettingsRows = await db.getAllAsync<{ pin_code?: string | null }>(
    'SELECT * FROM AppSettings;',
  );
  console.log('app setting rows:', appSettingsRows);
  console.log(`[findNativeDataFiles] Android AppSettings count: ${appSettingsRows.length}`);

  const pinFromSettings = appSettingsRows[0]?.[ANDROID_PIN_KEY];
  console.log(`[findNativeDataFiles] Read Android key ${ANDROID_PIN_KEY}:`, pinFromSettings);
  await savePinToAsyncStorage(pinFromSettings);

  const remindersRows = await db.getAllAsync('SELECT * FROM ReminderItem;');
  console.log('reminder rows:', remindersRows);
}



export async function findCoreDataFiles() {
  const docPath = Paths.document.uri;
  const docDir = new Directory(docPath);

  const coreDataDir = docPath.replace('/Documents/', '/Library/Application Support/');
  const coreDataFilePath = new Directory(coreDataDir + "Euki.sqlite");
  const appSupportDir = new Directory(coreDataDir);


  // Searching for Euki.sqlite file that stores user's calendar data from previous app version and moving to Documents directory
  console.log("Looking for Euki.sqlite in Application Support directory...", appSupportDir.list());
  const calendarFile = new File(coreDataFilePath); //dont change this. should be a file.
  console.log("CALENDAR sqlite data found ? :", calendarFile.info());

  if (calendarFile.exists) {
    try {
      // Remove legacy Application Support copy after migration attempt.
      // calendarFile.delete();
      console.log('[findNativeDataFiles] Deleted legacy calendarFile successfully:', !calendarFile.exists);
      const test = new File(coreDataFilePath);
      console.log("TEST FILE EXISTS", test.info());
    } catch (error) {
      console.error('ERROR COPYING CALENDAR FILE', error);
    } 
  } else {
    console.log('CALENDAR DATA DOES NOT EXIST inside Application Support directory');
  } 

  // Decrypting euki.data file inside Documents directory (legacy installs only).
  const eukiDataFile = new File(docPath, 'euki.data');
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
  console.log('READ HERE', docDir.list());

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
    console.log('[findNativeDataFiles] Decrypted JSON keys:', Object.keys(parsed));
    console.log(
      `[findNativeDataFiles] Has ${IOS_PIN_KEY}?`,
      Object.prototype.hasOwnProperty.call(parsed, IOS_PIN_KEY),
    );
    console.log(`[findNativeDataFiles] Read iOS key ${IOS_PIN_KEY}:`, parsed[IOS_PIN_KEY]);
    await savePinToAsyncStorage(parsed[IOS_PIN_KEY]);
  } catch (error) {
    console.error('[findNativeDataFiles] Failed to parse decrypted euki.data JSON:', error);
  }

  // TODO: Move decrypted data (LatestBleedingTrackingKey) to AsyncStorage.
}
