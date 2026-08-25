import { Text } from '@/src/components/CustomText';
import { lightColors } from '@/src/theme/colors';
import { USA_STATES } from '@/src/constants/states';
import { KeyValueType } from '@/src/types/supportTypes';
import { formatRegionsListAsShortName } from '@/src/utils/stringHelpers';
import { FC } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { EmotionalSupportIcon } from '../assets/images/svg/EmotionalSupportIcon';
import { FinancialSupportIcon } from '../assets/images/svg/FinancialSupportIcon';
import { LegalSupportIcon } from '../assets/images/svg/LegalSupportIcon';
import { LogisticalSupportIcon } from '../assets/images/svg/LogisticalSupportIcon';
import { PinIcon } from '../assets/images/svg/PinIcon';

export type SupportItemSchema = {
  id: string;
  regions: string[];
  name: string;
  services: KeyValueType[];
  urlSlug: string;
  notes?: string;
  state?: keyof typeof USA_STATES;
  stateName?: string[];
};

interface BoxSuppportItemProps {
  support: SupportItemSchema;
  onPress?: Function;
  note: string;
}

const BoxSuppportItem: FC<BoxSuppportItemProps> = (
  props: BoxSuppportItemProps,
) => {
  const { support, onPress, note } = props;

  const handleOnpress = (): void => {
    onPress && onPress(support.urlSlug);
  };

  return (
    <Pressable onPress={handleOnpress} style={styles.container}>
      <View style={[styles.header]}>
        <View className="basis-11/12">
          <Text color={lightColors.primary}>{support.name}</Text>
          <Text size={14}>{formatRegionsListAsShortName(support.regions)}</Text>
        </View>
        {/* <View className="basis-1/12">
          <Icon size={24} name="pin" color={lightColors.primary} />
        </View> */}
      </View>
      <View style={styles.body}>
        <View style={styles.containerIcons}>
          {/* {support.services.map(service => (
            <Icon
              key={service}
              size={24}
              name="pills-by-mail"
              color={lightColors.secondary}
            />
          ))} */}
          <CreateServices services={support.services} />
        </View>
      </View>
      {note && (
        <View className="flex-row items-center" style={[styles.footer]}>
          <PinIcon />
          <Text style={styles.comments} color={lightColors.gray2}>
            {note}
          </Text>
        </View>
      )}
    </Pressable>
  );
};

const CreateServices = (props: { services: KeyValueType[] }) => {
  const { services } = props;

  const hasFinancialSupport = services.some(
    service => service.key === 'gasMoney' || service.key === 'wageReplacement',
  );

  const hasLegalSupport = services.some(
    service => service.key === 'teenJudicialBypass',
  );

  const hasEmotionalSupport = services.some(
    service => service.key === 'emotionalSupport',
  );

  const hasLogisticalSupport = services.some(
    service =>
      service.key === 'childcare' ||
      service.key === 'foodAssistance' ||
      service.key === 'longDistanceTravel' ||
      service.key === 'lodging',
  );

  return (
    <View style={styles.containerIcons}>
      {hasFinancialSupport && (
        <FinancialSupportIcon />
      )}
      {hasLegalSupport && (
        <LegalSupportIcon />
      )}
      {hasEmotionalSupport && (
        <EmotionalSupportIcon />
      )}
      {hasLogisticalSupport && (
        <LogisticalSupportIcon />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderTopColor: lightColors.black,
    borderTopWidth: 1,
    backgroundColor: lightColors.white,
    paddingVertical: 16,
    paddingHorizontal: 12,
    gap: 12,
  },
  containerIcons: {
    flexDirection: 'row',
    gap: 10,
  },
  header: {
    flexDirection: 'row',
    gap: 12,
  },
  comments: {
    paddingRight: 16,
    fontStyle: 'italic',
    overflow: 'hidden',
    flex: 1,
  },
  body: {},
  footer: {
    position: 'relative',
    paddingTop: 13,
    borderColor: lightColors.primary,
    borderTopWidth: 1,
    gap: 12,
  },
});

export default BoxSuppportItem;
