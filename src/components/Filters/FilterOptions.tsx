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
import { getTranslation } from '@/src/translations/getTranslation';
import { StyleSheet, View } from 'react-native';

export const GetAbortionTypeOptions = () => {
  return [
    {
      key: 'medication-abortion',
      label: (
        <View style={styles.optionRow}>
          <MedAbortionIcon />
          <Text> {getTranslation('filter_abortion_type_medication')} </Text>
        </View>
      ),
      value: 'medication-abortion',
    },
    {
      key: 'procedural-abortion',
      label: (
        <View style={styles.optionRow}>
          <ProceduralAbortionIcon />
          <Text> {getTranslation('filter_abortion_type_procedural')} </Text>
        </View>
      ),
      value: 'procedural-abortion',
    },
  ];
};

export const GetModelOfCareOptions = () => {
  return [
    {
      key: 'in-clinic',
      label: (
        <View style={styles.optionRow}>
          <InClinicIcon />
          <Text> {getTranslation('filter_model_in_clinic')} </Text>
        </View>
      ),
      value: 'in-clinic',
    },
    {
      key: 'virtual-visit',
      label: (
        <View style={styles.optionRow}>
          <VirtualVisitIcon />
          <Text> {getTranslation('filter_model_virtual')} </Text>
        </View>
      ),
      value: 'virtual-visit',
    },
    {
      key: 'no-visit-required',
      label: (
        <View style={styles.optionRow}>
          <PillsByMailIcon />
          <Text> {getTranslation('no_visit_required')} </Text>
        </View>
      ),
      value: 'no-visit-required',
    },
  ];
};

export const GetDistanceOptions = () => {
  return [
    { label: getTranslation('Info-Abortion-CareNav-Quiz_Question4Option2Within25'), value: '25' },
    { label: getTranslation('Info-Abortion-CareNav-Quiz_Question4Option2Within50'), value: '50' },
    { label: getTranslation('Info-Abortion-CareNav-Quiz_Question4Option2Within100'), value: '100' },
    { label: getTranslation('Info-Abortion-CareNav-Quiz_Question4Option2Within250'), value: '250' },
    { label: getTranslation('Info-Abortion-CareNav-Quiz_Question4Option2Within500'), value: '500' },
  ];
};

export const GetSupportOptions = () => {
  return [
    {
      key: 'financial-support',
      label: (
        <View style={styles.optionRow}>
          <FinancialSupportIcon />
          <Text> {getTranslation('filter_support_financial')} </Text>
        </View>
      ),
      value: 'financial-support',
    },
    {
      key: 'legal-support',
      label: (
        <View style={styles.optionRow}>
          <LegalSupportIcon />
          <Text> {getTranslation('filter_support_legal')} </Text>
        </View>
      ),
      value: 'legal-support',
    },
    {
      key: 'emotional-support',
      label: (
        <View style={styles.optionRow}>
          <EmotionalSupportIcon />
          <Text> {getTranslation('filter_support_emotional')} </Text>
        </View>
      ),
      value: 'emotional-support',
    },
    {
      key: 'logistic-support',
      label: (
        <View style={styles.optionRow}>
          <LogisticalSupportIcon />
          <Text> {getTranslation('filter_support_logistical') } </Text>
        </View>
      ),
      value: 'logistic-support',
    },
  ];
};

export const GetNotesOptions = () => {
  return [
    {
      key: 'notes',
      label: (
        <View style={styles.optionRow}>
          <PencilIcon />
          <Text> {getTranslation('filter_header_my_notes') } </Text>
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
