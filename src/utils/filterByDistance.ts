import { ProvidersItemSchema } from '@/src/components/BoxProviderItem';
import type { UserLocation } from '@/src/types/abortionTypes';
import { ClinicsGroupByState } from '@/src/types/providerTypes';

type FilterParams = {
  userLocation: UserLocation;
  distanceInMiles: number;
  statesClinicsData: ClinicsGroupByState[];
  zipCode: string;
};

interface Coordinates {
    lat: string;
    lon: string;
  }
  
  export const getDistanceInMiles = (
    point1: Coordinates,
    point2: Coordinates,
  ): number => {
    const toRadians = (degrees: number): number => degrees * (Math.PI / 180);
  
    const lat1 = parseFloat(point1.lat);
    const lon1 = parseFloat(point1.lon);
    const lat2 = parseFloat(point2.lat);
    const lon2 = parseFloat(point2.lon);
  
    const R = 3958.8;
    const dLat = toRadians(lat2 - lat1);
    const dLon = toRadians(lon2 - lon1);
  
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRadians(lat1)) *
        Math.cos(toRadians(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
  
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  
    let distance = R * c * 1.2;
  
    if (distance < 10) {
      distance = distance < 7.5 ? 5 : 10;
    } else {
      distance = Math.ceil(distance / 10) * 10;
    }
  
    return distance;
  };
  


const filterClinicsByDistance = async ({
  userLocation,
  distanceInMiles,
  statesClinicsData,
  zipCode,
}: FilterParams): Promise<ProvidersItemSchema[]> => {
  // const userLocation: UserLocation | null = await getZipCodeByZip(zipCode);

  if (!userLocation) {
    return statesClinicsData.flatMap(stateData => stateData.data);
  }

  let allClinics: ProvidersItemSchema[] = [];

  const teleProvidersSetting = { distance: 0, inDistanceRange: true };

  statesClinicsData.forEach(stateData => {
    const clinicsWithDistance = stateData.data
      .map(clinic => {
        if (clinic.providerType === 'teleProvider') {
          const isInUserState = clinic.state.includes(userLocation.state_name);
          if (!isInUserState) {
            return null; // Retira los teleProviders fuera del estado.
          }
          return {
            ...clinic,
            ...teleProvidersSetting,
          };
        }

        const clinicDistance = getDistanceInMiles(
          {
            lat: userLocation.lat,
            lon: userLocation.lng,
          },
          {
            lat: clinic.latitude?.toString() || '',
            lon: clinic.longitude?.toString() || '',
          },
        );

        return {
          ...clinic,
          distance: clinicDistance,
          inDistanceRange: clinicDistance <= distanceInMiles,
        };
      })
      .filter((clinic): clinic is ProvidersItemSchema => clinic !== null); // Filtrar los valores nulos.

    allClinics = [...allClinics, ...clinicsWithDistance];
  });

  const uniqueClinics = Array.from(
    new Map(allClinics.map(clinic => [clinic.id, clinic])).values(),
  );

  return uniqueClinics.sort((a, b) => a.distance! - b.distance!);
};

export default filterClinicsByDistance;
