import { Buffer } from 'buffer';
import { Directory, File, Paths } from 'expo-file-system';
import * as SQLite from 'expo-sqlite';
import { Platform } from 'react-native';
import crypto from 'react-native-quick-crypto';

const DB_NAME = 'calendar.sqlite';
const ENCRYPTION_KEY = process.env.EXPO_PUBLIC_ENC_KEY || '';

console.log("ENCRYPTION KEY", ENCRYPTION_KEY);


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
  console.log('CalendarItem rows:', rows);

  const appSettingsRows = await db.getAllAsync('SELECT * FROM AppSettings;');
  console.log('app setting rows:', appSettingsRows);

  const remindersRows = await db.getAllAsync('SELECT * FROM ReminderItem;');
  console.log('reminder rows:', remindersRows);
  // console.log("DATE", rows[0]?.date)
  console.log("DATE ", new Date(1752217200000).toLocaleString())
}



export async function findCoreDataFiles() {;
  const docPath = Paths.document.uri;
  const docDir = new Directory(docPath);

  const coreDataDir = docPath.replace('/Documents/', '/Library/Application Support/');
  const coreDataFilePath = new Directory(coreDataDir + "Euki.sqlite");
  const appSupportDir = new Directory(coreDataDir);


  // Searching for Euki.sqlite file that stores user's calendar data from previous app version and moving to Documents directory
  console.log("Looking for Euki.sqlite in Application Support directory...", appSupportDir.list());
  const calendarFile = new File(coreDataFilePath); //dont change this. should be a file.
  console.log("CALENDAR sqlite data found ? :", calendarFile.info());

  if(calendarFile.exists) {
    try {
      console.log("COPYING CALENDAR FILE");
      const oldFile = new File(docPath + DB_NAME);
      // const oldFile = new File(docPath + 'Euki.sqlite');
      console.log("OLD FILE INFO", oldFile.info());
      // if(oldFile.exists) {
      //   console.log("DELETING OLD FILE");
      //   oldFile.delete();
      // }

      // const targetDir = new File(docPath + DB_NAME);

      // const test = new Directory(docPath);
      // console.log("TARGET DIR LIST BEFORE COPYING", test.list());
      // calendarFile.copy(targetDir);

      // const test2 = new Directory(docPath);
      // console.log("TARGET DIR LIST AFTER COPYING", test2.list());
    } catch (error) {
      console.error("ERROR COPYING CALENDAR FILE", error);
    }
  } else {
    console.log("CALENDAR DATA DOES NOT EXIST inside Application Support directory");
  } 

// Decrypting euki.data file inside Documents directory
const userData = new File(docPath, "euki.data").textSync();
const key = Buffer.from(ENCRYPTION_KEY, 'utf8')
const keyArrayBuffer = key.buffer.slice(
  key.byteOffset,
  key.byteOffset + key.byteLength
);

const iv = new Uint8Array(0);
console.log("READ HERE", docDir.list());

const decipher =  crypto.createDecipheriv('aes-128-ecb', keyArrayBuffer, iv);
decipher.setAutoPadding(true); 

const decrypted = Buffer.concat([
  decipher.update(userData, 'base64'),
  decipher.final(),
]);

const decryptedData = decrypted.toString('utf8');
console.log("DECRYPTED DATA :", decryptedData);
}
