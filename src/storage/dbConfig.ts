import { Directory, File, Paths } from 'expo-file-system';
import * as SQLite from 'expo-sqlite';
import { Platform } from 'react-native';

const EXPECTED_DB_SIZE = 1500000;

const copyDatabaseFile = async () => {
    // data.db file gets created when first time your app initializes and opens a SQLite database connection using expo-sqlite
    const iosLibraryPath = new Directory(
        Paths.document.parentDirectory.parentDirectory.parentDirectory.parentDirectory,
        'Library'
    );
    const androidDocumentsPath = Paths.document.parentDirectory.parentDirectory.parentDirectory.uri;

    const iosDbPath = `${iosLibraryPath.uri}LocalDatabase/data.db`;
    const androidDbPath = `${androidDocumentsPath}data.db`;

    const iosFile = new File(iosLibraryPath, 'LocalDatabase', 'data.db');
    const androidFile = new File(androidDocumentsPath, 'Documents', 'data.db');
    const targetedFile = Platform.OS === 'android' ? androidFile : iosFile;

    const targetDbPath = Platform.OS === 'android' ? androidDbPath : iosDbPath;

    //local db file exists
    if (targetedFile.exists) {
        if (targetedFile.size >= EXPECTED_DB_SIZE) {
            // comes here when app is already installed.
            console.log('here 1');

            return null;
        } else {
            console.log('here 2');

            targetedFile.delete();
        }
    }

    //comes here when app is opened for the first time after fresh install and no local db file exists
    try {
        const dbFile = new File(`${Paths.document.uri}/SQLite/data.db`);
        //TODO: verify this dbDir for ios and android
        console.log('db dir ', dbFile);
        // dbFile.copy(targetedFile);

        // const sourcePath =
        //   Platform.OS === 'android' ? 'data.db' : `${Paths.bundle}/data.db`;
        // /data/data/com.euki/databases

        const fileSize = targetedFile.size;
        console.log('file size ', fileSize);
        if (targetedFile.exists && fileSize < EXPECTED_DB_SIZE) {
            throw new Error(`Error: Tamaño de archivo incorrecto: ${fileSize}`);
        }

        return targetDbPath;
    } catch (error) {
        throw error;
    }
};

//create a SQLite database file
const openDatabase = async () => {
    try {
        return await SQLite.openDatabaseAsync('data.db');
    } catch (error) {
        throw error;
    }
};

export { copyDatabaseFile, openDatabase };
