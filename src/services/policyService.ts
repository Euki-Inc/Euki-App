import { API_URL } from '@/src/constants/envConstants';
import {
    GestationalLimitsSchema,
    PolicyMinorsSchema,
    WaitingPeriodsSchema,
} from '@/src/services/policyServiceTypes';
import { getApiHeaders } from '@/src/storage/secureSecrets';

export const getGestationalLimits = async (): Promise<GestationalLimitsSchema> => {
    const url: string = `${API_URL}/policy/gestational-limits`;
    const response = await fetch(url, {
        method: 'GET',
        headers: await getApiHeaders(),
    });

    const jsonResponse = (await response.json()) as GestationalLimitsSchema;
    return jsonResponse;
};

export const getPolicyMinors = async (): Promise<PolicyMinorsSchema> => {
    const url: string = `${API_URL}/policy/minors`;
    const response = await fetch(url, {
        method: 'GET',
        headers: await getApiHeaders(),
    });

    const jsonResponse = (await response.json()) as PolicyMinorsSchema;
    return jsonResponse;
};

export const getWaitingPeriods = async (): Promise<WaitingPeriodsSchema[]> => {
    const url: string = `${API_URL}/policy/waiting-periods`;
    const response = await fetch(url, {
        method: 'GET',
        headers: await getApiHeaders(),
    });

    const jsonResponse = (await response.json()) as WaitingPeriodsSchema[];
    return jsonResponse;
};
