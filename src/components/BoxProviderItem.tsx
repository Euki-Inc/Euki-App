import { FC } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Text } from '@/src/components/CustomText';
import { Icon } from '@/src/components/Icons';
import Colors from '@/src/components/styles/colors';
import * as en from '@/src/lib/lang/en.json';
import * as es from '@/src/lib/lang/es.json';
import { KeyValueType } from '@/src/types/supportTypes';
import { customRound } from '@/src/utils/datesHelper';
import { getLocales } from 'expo-localization';
import { I18n } from 'i18n-js';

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

    const i18n = new I18n({ en, es });
    i18n.locale = getLocales()[0].languageCode || 'en';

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
          <Text color={Colors.light.primary}>{provider.name}</Text>
          <Text size={14}>
            {provider.providerType === 'teleProvider'
              ? i18n.t('online_provider')
              : provider.distance
              ? `${provider.location}, ${i18n.t('distance', { miles: customRound(provider.distance) })}`
              : provider.location}
          </Text>
        </View>
        {/* <View className="basis-1/12">
          <Icon size={24} name="pin" color={Colors.light.primary} />
        </View> */}
      </View>
      <View style={styles.body}>
        <CreateServices
          services={provider.services}
          providerType={provider.providerType}
        />
      </View>
      {note && (
        <View style={[styles.inlineItems, styles.footer]}>
          <Icon size={24} name="edit" color={Colors.light.primary} />
          <Text style={styles.comments} color={Colors.Gray2}>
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
    const i18n = new I18n({ en, es });

  const { services, providerType } = props;
  const { surgical, medicalByMail, medLmp } = services;

  return (
    <View>
      {providerType === 'teleProvider' && (
        <View>
          <View style={[styles.inlineItems, styles.service]}>
            <Icon
              size={24}
              name="medication-abortion"
              color={Colors.light.secondary}
            />
            <Text>{i18n.t('medication_abortion_preview')} </Text>
            <Icon
              size={24}
              name="pills-by-mail"
              color={Colors.light.secondary}
            />
          </View>
          {/* <View className="ml-5" style={[styles.inlineItems, styles.service]}>
            <Icon
              size={24}
              name="pills-by-mail"
              color={Colors.light.secondary}
            />
            <Text>{translations.no_visit_required} </Text>
          </View> */}
        </View>
      )}

      {providerType === 'provider' &&
        (surgical === true || medicalByMail === true || medLmp > 0) && (
          <View style={[styles.inlineItems, styles.service]}>
            <Icon
              size={24}
              name="medication-abortion"
              color={Colors.light.secondary}
            />
            <Text>{i18n.t('medication_abortion_preview')}</Text>
            {(surgical || medLmp > 0) && (
              <Icon size={24} name="in-clinic" color={Colors.light.secondary} />
            )}
            {medicalByMail && (
              <Icon
                size={24}
                name="virtual-visit"
                color={Colors.light.secondary}
              />
            )}
          </View>
        )}

      {surgical === true && (
        <View style={[styles.inlineItems, styles.service]}>
          <Icon
            size={24}
            name="procedural-abortion"
            color={Colors.light.secondary}
          />
          <Text>{i18n.t('procedural_abortion_preview')}</Text>
          <Icon size={24} name="in-clinic" color={Colors.light.secondary} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderTopColor: Colors.black,
    borderTopWidth: 1,
    backgroundColor: Colors.white,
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
    borderColor: Colors.light.primary,
    borderTopWidth: 1,
    gap: 12,
  },
});

export default BoxProviderItem;
