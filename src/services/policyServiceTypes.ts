export type GestationalLimitsSchema = {
    gestational_limits: {
        [state: string]: {
            banned_after_weeks_since_LMP: number;
            exception_life: boolean;
            exception_fetal: string;
            exception_health: string;
            'Last Updated': string;
        };
    };
};

export type PolicyMinorsSchema = {
    minors: {
        [state: string]: {
            below_age: number;
            parental_consent_required: boolean;
            parental_notification_required: boolean;
            parents_required: number;
            judicial_bypass_available: boolean;
            allows_minor_to_consent: boolean;
            additional_context: string;
            'Last Updated': string;
        };
    };
};

export type WaitingPeriodsSchema = {
    waiting_periods: {
        [state: string]: {
            waiting_period_hours: number;
            counseling_visits: number;
            exception_health: string;
            waiting_period_notes: string;
            additional_context: string;
            'Last Updated': string;
        };
    };
};
