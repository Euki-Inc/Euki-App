import { UserLocation } from '@/src/types/abortionTypes';
import { openDatabase } from './dbConfig';

export const getZipCodeByZip = async (zip: string): Promise<UserLocation | null> => {
  try {
    const db = await openDatabase();
    
    if (!db) {
      console.error('Database connection is null');
      return null;
    }

    // First, check if the table exists (for debugging)
    try {
      const tableCheck = await db.getFirstAsync<{ name: string }>(
        "SELECT name FROM sqlite_master WHERE type='table' AND name='zip_codes'"
      );

      if (!tableCheck) {
        console.error('zip_codes table does not exist in database');
        return null;
      }
    } catch (tableError) {
      console.error('Error checking for zip_codes table:', tableError);
      // Continue anyway, the query will fail if table doesn't exist
    }

    // Query the zip code
    const result = await db.getFirstAsync<{
      zip: string;
      lat: string;
      lng: string;
      city: string;
      state_name: string;
    }>(
      'SELECT zip, lat, lng, city, state_name FROM zip_codes WHERE zip = ? LIMIT 1',
      [zip]
    );
    
    if (result) {
      return {
        zip: result.zip,
        lat: result.lat,
        lng: result.lng,
        city: result.city,
        state_name: result.state_name,
      };
    }
    
    console.log(`No zip code found for: ${zip}`);
    return null;
  } catch (error) {
    console.error('Error querying zip code:', error);
    if (error instanceof Error) {
      console.error('Error message:', error.message);
      console.error('Error stack:', error.stack);
    }
    return null;
  }
};
