// import { ProvidersItemSchema } from '@/components/complex/BoxProviderItem';
import { USA_STATES } from '@/src/constants/states';
// import { KeyValueType } from './commonShemas';

export type HoursSchema = {
    source: string;
    Monday: string;
    Tuesday: string;
    Wednesday: string;
    Thursday: string;
    Friday: string;
    Saturday: string;
    Sunday: string;
    timeZone: string;
};

// export type ServicesSchema = KeyValueType;

export type ClinicSchema = {
    acn: boolean;
    addressLink: string;
    appointmentForm: string;
    canWaiveWaitingPeriod: boolean;
    city: string;
    dateupdated: string;
    distance: string;
    driveTime: number | null;
    formattedCityState: string;
    fundingAssistance: string[];
    hours: HoursSchema;
    id: string;
    latitude: number;
    longitude: number;
    maxCostPills: number;
    naf: boolean;
    name: string;
    phone: string;
    pricelist: string;
    services: ServicesSchema;
    state: keyof typeof USA_STATES;
    streetAddress: string;
    teleServiceStates: string[];
    url: string;
    urlSlug: string;
    website: string;
    yelp: string;
    zipcode: string;
};

export type ProvidersSchemaResponse = {
    clinics: ClinicSchema[];
    next: string | null;
};

// FORMATED SCHEMAS //
// FORMATED SCHEMAS //

export type ProvidersFormatedList = {
    clinics: any; //TODO: update to clinic schema
    next: string | null;
};

export type ClinicsGroupByState = {
    state: 'Nearest' | keyof typeof USA_STATES;
    data: any; //TODO: update to clinic schema
};
