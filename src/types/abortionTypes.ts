export type UserLocation = {
    zip: string;
    lat: string;
    lng: string;
    city: string;
    state_name: string;
  };
  
  interface StateWaitingPeriod {
    waiting_period_hours?: number;
    counseling_visits?: number;
    counseling_waived_condition?: string;
    waiting_period_notes?: string;
    additional_context?: string;
    LastUpdated?: string;
  }
  
  interface WaitingPeriods {
    Kentucky?: StateWaitingPeriod;
    Oklahoma?: StateWaitingPeriod;
    Kansas?: StateWaitingPeriod;
    Ohio?: StateWaitingPeriod;
    Arizona?: StateWaitingPeriod;
    Mississippi?: StateWaitingPeriod;
    Tennessee?: StateWaitingPeriod;
    Wisconsin?: StateWaitingPeriod;
    Alabama?: StateWaitingPeriod;
    Missouri?: StateWaitingPeriod;
    Idaho?: StateWaitingPeriod;
    Virginia?: StateWaitingPeriod;
    Pennsylvania?: StateWaitingPeriod;
    Florida?: StateWaitingPeriod;
    SouthCarolina?: StateWaitingPeriod;
    Georgia?: StateWaitingPeriod;
    Minnesota?: StateWaitingPeriod;
    Indiana?: StateWaitingPeriod;
    Utah?: StateWaitingPeriod;
    NorthCarolina?: StateWaitingPeriod;
    Arkansas?: StateWaitingPeriod;
    NorthDakota?: StateWaitingPeriod;
    Iowa?: StateWaitingPeriod;
    Michigan?: StateWaitingPeriod;
    Nebraska?: StateWaitingPeriod;
    SouthDakota?: StateWaitingPeriod;
    Louisiana?: StateWaitingPeriod;
    Texas?: StateWaitingPeriod;
    Alaska?: StateWaitingPeriod;
    WestVirginia?: StateWaitingPeriod;
  }
  
  export interface WaitingPeriodsData {
    waiting_periods: WaitingPeriods;
  }
  
  interface GestationalLimit {
    exception_rape_or_incest?: boolean;
    exception_health?: string;
    banned_after_weeks_since_LMP?: number;
    exception_life?: boolean;
    exception_fetal?: string;
    no_restrictions?: boolean;
    LastUpdated?: string;
  }
  
  interface GestationalLimits {
    Idaho?: GestationalLimit;
    Pennsylvania?: GestationalLimit;
    Oklahoma?: GestationalLimit;
    Oregon?: GestationalLimit;
    Virginia?: GestationalLimit;
    Massachusetts?: GestationalLimit;
    Washington?: GestationalLimit;
    Michigan?: GestationalLimit;
    Vermont?: GestationalLimit;
    Delaware?: GestationalLimit;
    Illinois?: GestationalLimit;
    NewJersey?: GestationalLimit;
    Maryland?: GestationalLimit;
    Iowa?: GestationalLimit;
    Nebraska?: GestationalLimit;
    Kentucky?: GestationalLimit;
    California?: GestationalLimit;
    NorthDakota?: GestationalLimit;
    Kansas?: GestationalLimit;
    Georgia?: GestationalLimit;
    Wyoming?: GestationalLimit;
    Montana?: GestationalLimit;
    SouthCarolina?: GestationalLimit;
    Arizona?: GestationalLimit;
    Minnesota?: GestationalLimit;
    Hawaii?: GestationalLimit;
    Nevada?: GestationalLimit;
    Indiana?: GestationalLimit;
    NewMexico?: GestationalLimit;
    Utah?: GestationalLimit;
    NewYork?: GestationalLimit;
    Arkansas?: GestationalLimit;
    Tennessee?: GestationalLimit;
    Colorado?: GestationalLimit;
    Louisiana?: GestationalLimit;
    Alaska?: GestationalLimit;
    Connecticut?: GestationalLimit;
    SouthDakota?: GestationalLimit;
    Florida?: GestationalLimit;
    NewHampshire?: GestationalLimit;
    Ohio?: GestationalLimit;
    WestVirginia?: GestationalLimit;
    Wisconsin?: GestationalLimit;
    Texas?: GestationalLimit;
    RhodeIsland?: GestationalLimit;
    Maine?: GestationalLimit;
    NorthCarolina?: GestationalLimit;
    Alabama?: GestationalLimit;
    Mississippi?: GestationalLimit;
    Missouri?: GestationalLimit;
    DistrictOfColumbia?: GestationalLimit;
  }
  
  export interface GestationalLimitsData {
    gestational_limits: GestationalLimits;
  }
  
  interface ParentalConsentInfo {
    parental_consent_required?: boolean;
    judicial_bypass_available?: boolean;
    allows_minor_to_consent_to_abortion?: boolean;
    below_age?: number;
    parental_notification_required?: boolean;
    parents_required?: number;
    'Last Updated'?: string;
  }
  
  interface MinorsAbortionLaws {
    Kentucky: ParentalConsentInfo;
    Nevada: ParentalConsentInfo;
    Alaska: ParentalConsentInfo;
    'New Hampshire': ParentalConsentInfo;
    Nebraska: ParentalConsentInfo;
    Wisconsin: ParentalConsentInfo;
    Mississippi: ParentalConsentInfo;
    Maine: ParentalConsentInfo;
    Minnesota: ParentalConsentInfo;
    'New York': ParentalConsentInfo;
    Ohio: ParentalConsentInfo;
    Georgia: ParentalConsentInfo;
    Louisiana: ParentalConsentInfo;
    Alabama: ParentalConsentInfo;
    Wyoming: ParentalConsentInfo;
    Oregon: ParentalConsentInfo;
    California: ParentalConsentInfo;
    'New Jersey': ParentalConsentInfo;
    Massachusetts: ParentalConsentInfo;
    'North Dakota': ParentalConsentInfo;
    Delaware: ParentalConsentInfo;
    Iowa: ParentalConsentInfo;
    'South Dakota': ParentalConsentInfo;
    Maryland: ParentalConsentInfo;
    Connecticut: ParentalConsentInfo;
    Pennsylvania: ParentalConsentInfo;
    Colorado: ParentalConsentInfo;
    'District of Columbia': ParentalConsentInfo;
    Michigan: ParentalConsentInfo;
    Vermont: ParentalConsentInfo;
    Arizona: ParentalConsentInfo;
    Illinois: ParentalConsentInfo;
    Indiana: ParentalConsentInfo;
    'West Virginia': ParentalConsentInfo;
    Tennessee: ParentalConsentInfo;
    'New Mexico': ParentalConsentInfo;
    'North Carolina': ParentalConsentInfo;
    Texas: ParentalConsentInfo;
    Oklahoma: ParentalConsentInfo;
    Montana: ParentalConsentInfo;
    Hawaii: ParentalConsentInfo;
    Florida: ParentalConsentInfo;
    Arkansas: ParentalConsentInfo;
    Missouri: ParentalConsentInfo;
    Virginia: ParentalConsentInfo;
    'Rhode Island': ParentalConsentInfo;
    Washington: ParentalConsentInfo;
    Utah: ParentalConsentInfo;
    Idaho: ParentalConsentInfo;
    Kansas: ParentalConsentInfo;
    'South Carolina': ParentalConsentInfo;
  }
  
  export interface AbortionLawsData {
    minors: MinorsAbortionLaws;
  }
  