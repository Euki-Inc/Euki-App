import {
  NavigationProp,
  RouteProp
} from '@react-navigation/native';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import Colors from '@/src/components/styles/colors';
import { LANGUAGE_API } from '@/src/constants/envConstants';

import { useGetSupportBySlug } from '@/src/services/supportService';

import {
  convertToSentence,
  formatRegionsListAsShortName,
  transformToPhoneNumber,
} from '@/src/utils/stringHelpers';

import { PencilIcon } from '@/src/assets/images/svg/PencilIcon';
import { Button } from '@/src/components/button';
import CreateNotes from '@/src/components/CreateNotes';
import { Text } from '@/src/components/CustomText';
import { AppHeader } from '@/src/components/Header';
import LoadingScreen from '@/src/components/screens/LoadingScreen';
import { getCurrentLocale, getTranslation } from '@/src/translations/getTranslation';
import { router, useLocalSearchParams } from 'expo-router';
import HTMLView from 'react-native-htmlview';

type SupportDetailPageProps = {
  navigation: NavigationProp<any>;
  route: RouteProp<any, 'supportDetail'>;
};

const renderUpdatedText = (
  node: any,
  index: number,
  siblings: any,
  parent: any,
  defaultRenderer: any,
) => {
  if (node.name === 'p') {
    return (
      <Text size={12} key={index}>
        {defaultRenderer(node.children, parent)}
      </Text>
    );
  }
};

const SupportDetailPage = () => {
  const routerParams = useLocalSearchParams();

  const { data, isLoading } = useGetSupportBySlug(routerParams.urlSlug as string, {
    locale:
      LANGUAGE_API[getCurrentLocale() as keyof typeof LANGUAGE_API],
  });
  const regions: string = formatRegionsListAsShortName(data?.regions);

  const [showNotes, setShowNotes] = useState<boolean>(false);
  const handleOnOverlayClose = () => {
    setShowNotes(!showNotes);
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <View style={styles.container}>
      {showNotes && (
        <CreateNotes
          noteId={data?.id as string}
          onOverlayClose={handleOnOverlayClose}
        />
      )}
      <AppHeader title="Support" />
      <ScrollView>
        <View style={styles.content}>
          <View style={[styles.header]}>
            <View className="basis-11/12">
              <Text size={20}>{data?.name}</Text>
              <Text className="mt-2">{regions}</Text>
            </View>
            {/* <View className="basis-1/12">
              <Icon size={24} name="pin" color={Colors.light.primary} />
            </View> */}
          </View>

          <View>
            {data?.services && <CreateServices services={data?.services} />}
          </View>

          {data?.eligibility && (
            <View style={[styles.boxBorderTop]}>
              <Text className="text-center" size={20}>
                {getTranslation('support_eligibility_header')}
              </Text>
              <View className="mt-3">
                <Text>{data?.eligibility}</Text>
              </View>
            </View>
          )}

          <View style={[styles.boxBorderTop]}>
            <Text className="text-center" size={20}>
              {getTranslation('support_contact_info_header')}
            </Text>
            <View className="mt-3">
              <View style={styles.buttons}>
                {data?.website && (
                  <Button
                    style={styles.button}
                    linkingUrl={data?.website}
                    color="primaryInverse">
                    <Text color={Colors.light.primary}>
                      {getTranslation('visit_website_button')}
                    </Text>
                  </Button>
                )}

                {data?.helplinePhone && (
                  <Button
                    style={styles.button}
                    linkingUrl={transformToPhoneNumber(data.helplinePhone)}
                    color="primaryInverse">
                    <Text color={Colors.light.primary}>
                      {getTranslation('call_provider_button')}
                    </Text>
                  </Button>
                )}
              </View>

              {data?.website && (
                <View className="mt-3">
                  <Text size={14} color={Colors.Gray2}>
                    {getTranslation('support_website_header')}
                  </Text>
                  <Text
                    onPress={() => {
                      router.push(`/(tabs)/info/[categories]/abortion/provider/browse?url=${data?.website}`);
                    }}
                    color={Colors.light.primary}>
                    {data?.website}
                  </Text>
                </View>
              )}

              {data?.helplinePhone && (
                <View className="mt-3">
                  <Text size={14} color={Colors.Gray2}>
                    {getTranslation('provider_info_phone_number')}
                  </Text>
                  <Text color={Colors.light.primary}>{data.helplinePhone}</Text>
                </View>
              )}
            </View>
          </View>

          <View className="mt-4">
            <HTMLView
              renderNode={renderUpdatedText}
              value={`<p>${
                getTranslation('provider_info_last_updated')
                  .replace('{date}', data?.lastModified ?? '')
                  .replace('{{date}}', data?.lastModified ?? '')
                  .toLocaleString()
              }</p>`}
              onLinkPress={url => {
                //TODO: comeback to webview
                console.log("url ", url)
              }
              }
            />
          </View>
        </View>
      </ScrollView>
      <View style={styles.notesButtonContainer}>
        <Button
          onPress={handleOnOverlayClose}
          style={styles.notesButton}
          color="lightPrimary">
          <PencilIcon />
          <Text size={16} fontVariant="medium" color={Colors.black}>
            {getTranslation('note_button').toLocaleUpperCase()}
          </Text>
        </Button>
      </View>
    </View>
  );
};

const CreateServices = (props: { services: any[] }) => {
  const { services } = props;

  const renderServiceList = (
    filteredServices: any[],
    title: string,
    iconName: string,
  ) => (
    <View>
      <View style={styles.justifyBetween}>
        <View className="gap-2" style={[styles.inlineItems]}>
          
          {/* <Icon size={24} name={iconName} color={Colors.light.secondary} /> */}
          <Text>{title}</Text>
        </View>
      </View>
      <View className="pl-5">
        {filteredServices.map(service => (
          <View className="mb-2 mt-2" key={service.key}>
            <Text>
              <Text color={Colors.light.secondary}> • </Text>
              {convertToSentence(service.key)}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );

  const financialSupportServices = services.filter(service =>
    ['gasMoney', 'wageReplacement'].includes(service.key),
  );

  const legalSupportServices = services.filter(
    service => service.key === 'teenJudicialBypass',
  );

  const emotionalSupportServices = services.filter(
    service => service.key === 'emotionalSupport',
  );

  const logisticalSupportServices = services.filter(service =>
    ['childcare', 'foodAssistance', 'longDistanceTravel', 'lodging'].includes(
      service.key,
    ),
  );

  const hasSupportServices =
    financialSupportServices.length > 0 ||
    legalSupportServices.length > 0 ||
    emotionalSupportServices.length > 0 ||
    logisticalSupportServices.length > 0;

  return (
    <View>
      {hasSupportServices && (
        <View style={[styles.boxBorderTop]}>
          <Text className="text-center" size={20}>
            {getTranslation('support_services_header')}
          </Text>

          <View className="mt-3">
            {financialSupportServices.length > 0 &&
              renderServiceList(
                financialSupportServices,
                getTranslation('filter_support_financial'),
                'financial-support',
              )}

            {legalSupportServices.length > 0 &&
              renderServiceList(
                legalSupportServices,
                getTranslation('filter_support_legal'),
                'legal-support',
              )}

            {emotionalSupportServices.length > 0 &&
              renderServiceList(
                emotionalSupportServices,
                getTranslation('filter_support_emotional'),
                'emotional-support',
              )}

            {logisticalSupportServices.length > 0 &&
              renderServiceList(
                logisticalSupportServices,
                getTranslation('filter_support_logistical'),
                'logistic-support',
              )}
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    flex: 1,
  },
  content: {
    paddingHorizontal: 26,
    paddingVertical: 20,
  },
  boxBorderTop: {
    borderTopColor: Colors.light.primary,
    borderTopWidth: 1,
    marginTop: 32,
    paddingTop: 25,
  },
  header: {
    flexDirection: 'row',
    gap: 12,
  },
  justifyBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  buttons: {
    flex: 2,
    flexDirection: 'row',
    gap: 16,
    justifyContent: 'center',
    marginVertical: 15,
  },
  button: {
    flex: 1,
    maxWidth: '50%',
  },
  inlineItems: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  notesButtonContainer: {
    alignItems: 'flex-end',
    padding: 16,
  },
  notesButton: {
    flexDirection: 'row',
    gap: 4,
    justifyContent: 'center',
  },
});

export default SupportDetailPage;
