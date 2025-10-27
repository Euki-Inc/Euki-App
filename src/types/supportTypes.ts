// import { SupportItemSchema } from '@/components/complex/BoxSupportItem';
import { USA_STATES } from '@/src/constants/states';

// type SupportServiceSchema = KeyValueType[];
export type KeyValueType = {
    [key: string]: any;
};

type SupportStatusSchema = {
    closure: string;
    display: string;
    preview: string;
};

export type SupportOrgSchema = {
    id: string;
    aka: string;
    name: string;
    regions: string[];
    website: string;
    url: string;
    reach: string;
    eligibility: string;
    helplinePhone: string;
    lastModified: string;
    intakeForm: string;
    status: SupportStatusSchema;
    services: any[];
};

export type SupportResponse = {
    supportOrgs: SupportOrgSchema[];
    next: string | null;
};

// FORMATED SCHEMAS //
// FORMATED SCHEMAS //

export type SupportsFormatedList = {
    supportOrgs: any; //TODO: update to support org schema
    next: string | null;
};

export type SupportsGroupByState = {
    state: keyof typeof USA_STATES;
    data: any; //TODO: update to support org schema
};
