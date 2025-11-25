import { ProviderDetailPageSchema } from '@/src/app/(tabs)/info/[categories]/abortion/provider/provider-detail';
import { ProvidersItemSchema } from '@/src/components/BoxProviderItem';
import { USA_STATES } from '@/src/constants/states';
import { StorageNotesSchema } from '@/src/hooks/useNotesLocalStorage';
import {
  ClinicSchema,
  ClinicsGroupByState,
  ProvidersFormatedList,
  ProvidersSchemaResponse,
} from '@/src/types/providerTypes';
import {
  TelehealthProviderSchema,
  TelehealthSchemaResponse,
} from '@/src/types/telehealthProviderTypes';
import { getRegionName } from '@/src/utils/stringHelpers';
import AsyncStorage from '@react-native-async-storage/async-storage';
  
  const formatProviders = async (
    response: ProvidersSchemaResponse,
  ): Promise<ProvidersFormatedList> => {
    const { clinics, next } = response;

    // Directly access AsyncStorage instead of using hook
    const storageKey = 'euky-notes-storage';
    const currentValue = await AsyncStorage.getItem(storageKey);
    const currentValueString: string = currentValue ? (currentValue as string) : '{}';
    const storageNotes = JSON.parse(currentValueString) as StorageNotesSchema;
    const clinicList: ProvidersItemSchema[] = clinics.map(clinic => {
      const [urlSlug] = clinic.url.split('/').slice(-1);
      const note = storageNotes[clinic.id] as string;
      return {
        id: clinic.id,
        location: `${clinic.formattedCityState}`,
        name: clinic.name,
        services: clinic.services,
        urlSlug: urlSlug,
        providerType: 'provider',
        state: [clinic.state as string],
        notes: note,
        latitude: clinic.latitude,
        longitude: clinic.longitude,
      };
    });
  
    return {
      next,
      clinics: clinicList,
    };
  };
  
  const formatTeleProviders = async (
    response: TelehealthSchemaResponse,
  ): Promise<ProvidersFormatedList> => {
    console.log("INSIDE formatTeleProviders")
    const { telehealthProviders, next } = response;
    // console.log("telehealthProviders ", telehealthProviders)

    // Directly access AsyncStorage instead of using hook
    const storageKey = 'euky-notes-storage';
    const currentValue = await AsyncStorage.getItem(storageKey);
    const currentValueString: string = currentValue ? (currentValue as string) : '{}';
    const storageNotes = JSON.parse(currentValueString) as StorageNotesSchema;
    const data ={
      zipCode: storageNotes.userResponse?.zipCode,
      howFarCanTravel: storageNotes.userResponse?.howFarCanTravel,
      weeksPregnant: storageNotes.userResponse?.weeksPregnant,
  }
    console.log("storageNotes ", storageNotes)
  
    const clinics: ProvidersItemSchema[] = telehealthProviders.map(clinic => {
      console.log("LOOP")
      const [urlSlug] = clinic.url.split('/').slice(-1);
      const note = storageNotes[clinic.id] as string;
      return {
        id: clinic.id,
        location: 'Online provider, no travel required',
        name: clinic.name,
        services: clinic.services,
        urlSlug: urlSlug,
        providerType: 'teleProvider',
        state: clinic.teleServiceStates,
        notes: note,
      };
    });
    console.log("clinics ", clinics)
  
    return {
      next,
      clinics: clinics,
    };
  };
  
  const formatSingleProviderDetailPage = (response: {
    clinic: ClinicSchema;
  }): ProviderDetailPageSchema => {
    const { clinic } = response;
    const result = {
      name: clinic.name,
      id: clinic.id,
      location: clinic.formattedCityState,
      isVirtual: false,
      services: clinic.services,
      paymentInfo: {
        financialSupport: clinic.pricelist
          ? 'Offers financial support'
          : undefined,
        medicaid: clinic.services.medicaid
          ? 'Accepts insurance and medicaid'
          : undefined,
      },
      providerInfo: {
        website: clinic.website,
        phone: clinic.phone,
      },
      address: clinic.streetAddress,
      hours: clinic.hours,
      about: clinic.services.additionalinfo,
      dateupdated: clinic.dateupdated,
      state: clinic.state as string,
      addressLink: clinic.addressLink,
    };
    return result;
  };
  
  const formatSingleTeleProviderDetailPage = (response: {
    telehealthProvider: TelehealthProviderSchema;
  }): ProviderDetailPageSchema => {
    const { telehealthProvider } = response;
    const result = {
      name: telehealthProvider.name,
      id: telehealthProvider.id,
      location: 'Online provider, no travel required',
      isVirtual: true,
      services: telehealthProvider.services,
      paymentInfo: {
        financialSupport: telehealthProvider.priceList
          ? 'Offers financial support'
          : undefined,
      },
      providerInfo: {
        website: telehealthProvider.website,
        phone: telehealthProvider.phone,
      },
      about: telehealthProvider.services.additionalInfo,
      dateupdated: telehealthProvider.dateUpdated,
      legalStatus: telehealthProvider.legalStatus,
    };
    return result;
  };
  
  // const groupClinicsByStates = (
  //   clinics: ProvidersItemSchema[],
  // ): ClinicsGroupByState[] => {
  //   return clinics.reduce<ClinicsGroupByState[]>((accumulator, currentClinic) => {
  //     if (!currentClinic) {
  //       return accumulator;
  //     }
  
  //     const { state = '' } = currentClinic;
  //     const existingStateGroup = accumulator.find(group => group.state === state);
  
  //     if (existingStateGroup) {
  //       existingStateGroup.data = [...existingStateGroup.data, currentClinic];
  //     } else {
  //       accumulator.push({
  //         state,
  //         data: [currentClinic],
  //       });
  //     }
  
  //     return accumulator;
  //   }, []);
  // };
  
  const groupClinicsByStates = (
    clinics: ProvidersItemSchema[],
  ): ClinicsGroupByState[] => {
    const groupedClinics: { [key: string]: ProvidersItemSchema[] } = {};
  
    clinics.forEach(clinic => {
      // Check if the clinic exists and if 'state' is an array
      if (!clinic || !Array.isArray(clinic.state)) {
        return;
      }
  
      // Iterate over all states associated with the clinic
      clinic.state.forEach(state => {
        // Skip if state is null
        if (!state) {
          return;
        }
  
        const stateName = state.length === 2 ? state : getRegionName(state);
        const stateNameFound = USA_STATES[stateName as keyof typeof USA_STATES];
  
        if (stateName && stateNameFound) {
          if (!groupedClinics[stateName]) {
            groupedClinics[stateName] = [];
          }
          // Add the clinic to the corresponding state group
          groupedClinics[stateName].push(clinic);
        }
      });
    });
  
    // Convert the grouped object into an array
    const groupedClinicsByStates = Object.entries(groupedClinics).map(
      ([state, data]) => {
        return {
          state,
          data,
        };
      },
    );
  
    // Sort the groups alphabetically by state
    groupedClinicsByStates.sort((a, b) => a.state.localeCompare(b.state));
  
    // Move 'National' (NA) to the beginning if it exists
    const nationalIndex = groupedClinicsByStates.findIndex(
      group => group.state === 'NA',
    );
    if (nationalIndex !== -1) {
      const [nationalGroup] = groupedClinicsByStates.splice(nationalIndex, 1);
      groupedClinicsByStates.unshift(nationalGroup);
    }
  
    return groupedClinicsByStates;
  };
  
  export {
  formatProviders, formatSingleProviderDetailPage,
  formatSingleTeleProviderDetailPage, formatTeleProviders, groupClinicsByStates
};
  