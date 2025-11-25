import { EmotionalSupportIcon } from '@/src/assets/images/svg/EmotionalSupportIcon';
import { FinancialSupportIcon } from '@/src/assets/images/svg/FinancialSupportIcon';
import { InClinicIcon } from '@/src/assets/images/svg/InClinicIcon';
import { LegalSupportIcon } from '@/src/assets/images/svg/LegalSupportIcon';
import { LogisticalSupportIcon } from '@/src/assets/images/svg/LogisticalSupportIcon';
import { MedAbortionIcon } from '@/src/assets/images/svg/MedAbortionIcon';
import { PencilIcon } from '@/src/assets/images/svg/PencilIcon';
import { PillsByMailIcon } from '@/src/assets/images/svg/PillsByMailIcon';
import { ProceduralAbortionIcon } from '@/src/assets/images/svg/ProceduralAbortionIcon';
import { VirtualVisitIcon } from '@/src/assets/images/svg/VirtualVisitIcon';
import { Text } from '@/src/components/CustomText';
import { USA_STATES } from '@/src/constants/states';
import en from '@/src/lib/lang/en.json';
import es from '@/src/lib/lang/es.json';
import { getLocales } from 'expo-localization';
import { I18n } from 'i18n-js';
import { StyleSheet, View } from 'react-native';

export const GetAbortionTypeOptions = () => {
  const i18n = new I18n({ en, es });
  i18n.locale = getLocales()[0].languageCode || 'en';
  return [
    {
      key: 'medication-abortion',
      label: (
        <View style={styles.optionRow}>
          <MedAbortionIcon />
          <Text> {i18n.t('filter_abortion_type_medication')} </Text>
        </View>
      ),
      value: 'medication-abortion',
    },
    {
      key: 'procedural-abortion',
      label: (
        <View style={styles.optionRow}>
          <ProceduralAbortionIcon />
          <Text> {i18n.t('filter_abortion_type_procedural')} </Text>
        </View>
      ),
      value: 'procedural-abortion',
    },
  ];
};

export const GetModelOfCareOptions = () => {
  const i18n = new I18n({ en, es });

  return [
    {
      key: 'in-clinic',
      label: (
        <View style={styles.optionRow}>
          <InClinicIcon />
          <Text> {i18n.t('filter_model_in_clinic')} </Text>
        </View>
      ),
      value: 'in-clinic',
    },
    {
      key: 'virtual-visit',
      label: (
        <View style={styles.optionRow}>
          <VirtualVisitIcon />
          <Text> {i18n.t('filter_model_virtual')} </Text>
        </View>
      ),
      value: 'virtual-visit',
    },
    {
      key: 'no-visit-required',
      label: (
        <View style={styles.optionRow}>
          <PillsByMailIcon />
          <Text> {i18n.t('no_visit_required')} </Text>
        </View>
      ),
      value: 'no-visit-required',
    },
  ];
};

export const GetDistanceOptions = () => {
  const i18n = new I18n({ en, es });
  
  return [
    { label: i18n.t('carenav_question_5_distance_25'), value: '25' },
    { label: i18n.t('carenav_question_5_distance_50'), value: '50' },
    { label: i18n.t('carenav_question_5_distance_100'), value: '100' },
    { label: i18n.t('carenav_question_5_distance_250'), value: '250' },
    { label: i18n.t('carenav_question_5_distance_500'), value: '500' },
  ];
};

export const GetSupportOptions = () => {
  const i18n = new I18n({ en, es });

  return [
    {
      key: 'financial-support',
      label: (
        <View style={styles.optionRow}>
          <FinancialSupportIcon />
          <Text> {i18n.t('filter_support_financial')} </Text>
        </View>
      ),
      value: 'financial-support',
    },
    {
      key: 'legal-support',
      label: (
        <View style={styles.optionRow}>
          <LegalSupportIcon />
          <Text> {i18n.t('filter_support_legal')} </Text>
        </View>
      ),
      value: 'legal-support',
    },
    {
      key: 'emotional-support',
      label: (
        <View style={styles.optionRow}>
          <EmotionalSupportIcon />
          <Text> {i18n.t('filter_support_emotional')} </Text>
        </View>
      ),
      value: 'emotional-support',
    },
    {
      key: 'logistic-support',
      label: (
        <View style={styles.optionRow}>
          <LogisticalSupportIcon />
          <Text> {i18n.t('filter_support_logistical') } </Text>
        </View>
      ),
      value: 'logistic-support',
    },
  ];
};

export const GetNotesOptions = () => {
  const i18n = new I18n({ en, es });

  return [
    {
      key: 'notes',
      label: (
        <View style={styles.optionRow}>
          <PencilIcon />
          <Text> {i18n.t('filter_notestaken_mynotes') } </Text>
        </View>
      ),
      value: 'notes',
    },
  ];
};

export const GetstatesOptions = () => {
  return Object.keys(USA_STATES).map(key => {
    return {
      label: USA_STATES[key],
      value: key,
    };
  });
};

const styles = StyleSheet.create({
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
