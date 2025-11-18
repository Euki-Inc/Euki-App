import { KeyValueType } from './supportTypes';

export type TelehealthServicesSchema = KeyValueType;

export type TelehealthProviderSchema = {
  acn: boolean;
  appointmentForm: string;
  costPills: number;
  currentStatus: string;
  dateUpdated: string;
  deliveryTimeInDays: number;
  displayOnSite: boolean;
  facebook: string;
  id: string;
  instagram: string;
  legalStatus: string;
  medLmp: number;
  minimumAge: number;
  naf: boolean;
  name: string;
  phone: string;
  priceList: string;
  quickLinkToUpdate: string;
  serviceEarliest: number;
  services: TelehealthServicesSchema;
  teleServiceStates: string[];
  twitter: string;
  url: string;
  website: string;
};

export type TelehealthSchemaResponse = {
  telehealthProviders: TelehealthProviderSchema[];
  next: string | null;
};
