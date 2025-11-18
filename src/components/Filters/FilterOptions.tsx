import { Text } from '@/src/components/CustomText';
import { Icon } from '@/src/components/Icons';
import Colors from '@/src/components/styles/colors';
import { USA_STATES } from '@/src/constants/states';
import { View } from 'react-native';

export const GetAbortionTypeOptions = (translations: any) => {
  return [
    {
      key: 'medication-abortion',
      label: (
        <View className="flex-row items-center">
          <Icon
            size={20}
            color={Colors.light.secondary}
            name="medication-abortion"
          />
          <Text> {translations.filter_abortion_type_medication} </Text>
        </View>
      ),
      value: 'medication-abortion',
    },
    {
      key: 'procedural-abortion',
      label: (
        <View className="flex-row items-center">
          <Icon
            size={20}
            color={Colors.light.secondary}
            name="procedural-abortion"
          />
          <Text> {translations.filter_abortion_type_procedural} </Text>
        </View>
      ),
      value: 'procedural-abortion',
    },
  ];
};

export const GetModelOfCareOptions = (translations: any) => {
  return [
    {
      key: 'in-clinic',
      label: (
        <View className="flex-row items-center">
          <Icon size={20} color={Colors.light.secondary} name="in-clinic" />
          <Text> {translations.filter_model_in_clinic} </Text>
        </View>
      ),
      value: 'in-clinic',
    },
    {
      key: 'virtual-visit',
      label: (
        <View className="flex-row items-center">
          <Icon size={20} color={Colors.light.secondary} name="virtual-visit" />
          <Text> {translations.filter_model_virtual} </Text>
        </View>
      ),
      value: 'virtual-visit',
    },
    {
      key: 'no-visit-required',
      label: (
        <View className="flex-row items-center">
          <Icon size={20} color={Colors.light.secondary} name="pills-by-mail" />
          <Text> {translations.no_visit_required} </Text>
        </View>
      ),
      value: 'no-visit-required',
    },
  ];
};

export const GetDistanceOptions = (translations: any) => {
  return [
    { label: translations.carenav_question_5_distance_25, value: '25' },
    { label: translations.carenav_question_5_distance_50, value: '50' },
    { label: translations.carenav_question_5_distance_100, value: '100' },
    { label: translations.carenav_question_5_distance_250, value: '250' },
    { label: translations.carenav_question_5_distance_500, value: '500' },
  ];
};

export const GetSupportOptions = (translations: any) => {
  return [
    {
      key: 'financial-support',
      label: (
        <View className="flex-row items-center">
          <Icon
            size={20}
            color={Colors.light.secondary}
            name="financial-support"
          />
          <Text> {translations.filter_support_financial} </Text>
        </View>
      ),
      value: 'financial-support',
    },
    {
      key: 'legal-support',
      label: (
        <View className="flex-row items-center">
          <Icon size={20} color={Colors.light.secondary} name="legal-support" />
          <Text> {translations.filter_support_legal} </Text>
        </View>
      ),
      value: 'legal-support',
    },
    {
      key: 'emotional-support',
      label: (
        <View className="flex-row items-center">
          <Icon
            size={20}
            color={Colors.light.secondary}
            name="emotional-support"
          />
          <Text> {translations.filter_support_emotional} </Text>
        </View>
      ),
      value: 'emotional-support',
    },
    {
      key: 'logistic-support',
      label: (
        <View className="flex-row items-center">
          <Icon
            size={20}
            color={Colors.light.secondary}
            name="logistic-support"
          />
          <Text> {translations.filter_support_logistical} </Text>
        </View>
      ),
      value: 'logistic-support',
    },
  ];
};

export const GetNotesOptions = (translations: any) => {
  return [
    {
      key: 'notes',
      label: (
        <View className="flex-row items-center">
          <Icon size={20} color={Colors.light.primary} name="edit" />
          <Text> {translations.filter_notestaken_mynotes} </Text>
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
