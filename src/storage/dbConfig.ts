import { useSQLiteContext } from 'expo-sqlite';

const EXPECTED_DB_SIZE = 1500000;

const copyDatabaseFile = async () => {
//   if (!FileSystem.documentDirectory) {
//     throw new Error('Document directory is not available');
//   }
  
//   const dbPath = `${FileSystem.documentDirectory}LocalDatabase/data.db`;
//   const androidDbPath = `${FileSystem.documentDirectory}data.db`;
//   console.log('dbPath', dbPath);
//   console.log('androidDbPath', androidDbPath);

// const targetDbPath = `@/src/data/data.db`;



//   const targetDbPath = Platform.OS === 'android' ? androidDbPath : dbPath;

//   const fileInfo = await FileSystem.getInfoAsync(targetDbPath);
//   const fileExists = fileInfo.exists;
//   console.log('fileExists ', fileExists);
  
//   if (fileExists && !fileInfo.isDirectory && 'size' in fileInfo) {
//     if (fileInfo.size >= EXPECTED_DB_SIZE) {
//       console.log("here 1");
//       return null;
//     } else {
//       console.log("here 2");
//       await FileSystem.deleteAsync(targetDbPath, { idempotent: true });
//     }
//   }

  try {
    // comes here when app is freshly installed
    // console.log("here 3");

    // Ensure the directory exists
    // const dirPath = Platform.OS === 'android' 
    //   ? FileSystem.documentDirectory 
    //   : `${FileSystem.documentDirectory}LocalDatabase/`;
    
    // const dirInfo = await FileSystem.getInfoAsync(dirPath);
    // if (!dirInfo.exists) {
    //   await FileSystem.makeDirectoryAsync(dirPath, { intermediates: true });
    // }

    // In Expo, bundle files are not directly readable via FileSystem
    // If you need to copy a pre-populated database:
    // 1. Add the database file to src/assets/ directory
    // 2. Import it at the top: import databaseAsset from '../assets/data.db';
    // 3. Use Asset.fromModule(databaseAsset) to get a readable URI
    // 
    // For now, we'll skip the copy and let expo-sqlite create the database
    // The database will be created when openDatabaseAsync is called
    // console.log('Skipping database copy from bundle (not accessible in Expo). Database will be created by expo-sqlite if needed.');
    // return null;
  } catch (error) {
    // console.error('Error in copyDatabaseFile:', error);
    // // Don't throw - allow the app to continue and create database if needed
    // return null;
  }
};

const openDatabase = async () => {
  try {

    const db = useSQLiteContext();
    
    // await copyDatabaseFile();

    // const dbName = 'data.db' 

    
    // const db = await SQLite.openDatabaseAsync(dbName);
    return db;
  } catch (error) {
    throw error;
  }
};

export { copyDatabaseFile, openDatabase };
