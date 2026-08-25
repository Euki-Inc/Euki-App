import { FC } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Text } from '@/src/components/CustomText';
import { lightColors } from '@/src/theme/colors';
import { getTranslation } from '@/src/translations/getTranslation';
import { KeyValueType } from '@/src/types/supportTypes';
import { customRound } from '@/src/utils/datesHelper';
import { InClinicIcon } from '../assets/images/svg/InClinicIcon';
import { MedAbortionIcon } from '../assets/images/svg/MedAbortionIcon';
import { PencilIcon } from '../assets/images/svg/PencilIcon';
import { PillsByMailIcon } from '../assets/images/svg/PillsByMailIcon';
import { ProceduralAbortionIcon } from '../assets/images/svg/ProceduralAbortionIcon';
import { VirtualVisitIcon } from '../assets/images/svg/VirtualVisitIcon';

export type ProvidersItemSchema = {
  id: string;
  location: string;
  name: string;
  services: KeyValueType;
  urlSlug: string;
  providerType: 'provider' | 'teleProvider';
  state: string[];
  notes?: string;
  latitude?: number;
  longitude?: number;
  distance?: number;
  inDistanceRange?: boolean;
  stateName?: string;
};

interface BoxProviderItemProps {
  provider: ProvidersItemSchema;
  state?: string;
  onPress?: Function;
  note?: string;
  stateName?: string[];
}

const BoxProviderItem: FC<BoxProviderItemProps> = (
  props: BoxProviderItemProps,
) => {

  const { provider, onPress, note, state, stateName } = props;

  const handleOnpress = (): void => {
    console.log('providerxxx', provider.services.medLmp);
    onPress &&
      onPress(
        provider.urlSlug,
        provider.providerType,
        state,
        provider.distance,
        stateName,
        provider.services.medLmp,
      );
  };

  return (
    <Pressable onPress={handleOnpress} style={styles.container}>
      <View style={[styles.header]}>
        <View className="basis-11/12">
          <Text color={lightColors.primary}>{provider.name}</Text>
          <Text size={14}>
            {provider.providerType === 'teleProvider'
              ? getTranslation('online_provider')
              : provider.distance
              ? `${provider.location}, ${getTranslation('distance').replace('{{miles}}', customRound(provider.distance).toString())}`
              : provider.location}
          </Text>
        </View>
      </View>
      <View style={styles.body}>
        <CreateServices
          services={provider.services}
          providerType={provider.providerType}
        />
      </View>
      {note && (
        <View style={[styles.inlineItems, styles.footer]}>
          <PencilIcon />
          <Text style={styles.comments} color={lightColors.gray2}>
            {note}
          </Text>
        </View>
      )}
    </Pressable>
  );
};

const CreateServices = (props: {
  services: KeyValueType;
  providerType: string;
}) => {
  const { services, providerType } = props;
  const { surgical, medicalByMail, medLmp } = services;

  return (
    <View>
      {providerType === 'teleProvider' && (
        <View>
          <View style={[styles.inlineItems, styles.service]}>
            <MedAbortionIcon />
            <Text>{getTranslation('medication_abortion_preview')} </Text>
            <PillsByMailIcon />
          </View>
        </View>
      )}

      {providerType === 'provider' &&
        (surgical === true || medicalByMail === true || medLmp > 0) && (
          <View style={[styles.inlineItems, styles.service]}>
            <MedAbortionIcon />
            <Text>{getTranslation('medication_abortion_preview')}</Text>
            {(surgical || medLmp > 0) && (
              <InClinicIcon />
            )}
            {medicalByMail && (
              <View style={styles.virtualVisitIconStyle}>
              <Text style={{ paddingRight: 5}}>or</Text>
              <VirtualVisitIcon />
              </View>
            )}
          </View>
        )}

      {surgical === true && (
        <View style={[styles.inlineItems, styles.service]}>
          <ProceduralAbortionIcon />
          <Text>{getTranslation('procedural_abortion_preview')}</Text>
          <InClinicIcon />
        </View>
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
  justifyBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  inlineItems: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  comments: {
    paddingRight: 16,
    fontStyle: 'italic',
    overflow: 'hidden',
    flex: 1,
  },
  service: {
    gap: 5,
    marginBottom: 2,
    marginTop: 2,
  },
  header: {
    flexDirection: 'row',
    gap: 12,
  },
  body: {},
  footer: {
    position: 'relative',
    paddingTop: 13,
    borderColor: lightColors.primary,
    borderTopWidth: 1,
    gap: 12,
  },
  virtualVisitIconStyle : {
    display: 'flex',
    flexDirection: 'row'
  }
});

export default BoxProviderItem;
