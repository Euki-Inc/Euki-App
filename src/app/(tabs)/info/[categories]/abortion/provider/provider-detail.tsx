import Colors from '@/src/components/styles/colors';
import {
  NavigationProp,
  RouteProp
} from '@react-navigation/native';
import {
  AppState,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View
} from 'react-native';

import { HoursSchema } from '@/src/types/providerTypes';
import { KeyValueType } from '@/src/types/supportTypes';

import { ProvidersItemSchema } from '@/src/components/BoxProviderItem';
import CreateNotes from '@/src/components/CreateNotes';
import { Text } from '@/src/components/CustomText';
import { AppHeader } from '@/src/components/Header';
// import { Icon } from '@/src/components/Icons';
import { CheckmarkIcon } from '@/src/assets/images/svg/CheckmarkIcon';
import { FinancialSupportIcon } from '@/src/assets/images/svg/FinancialSupportIcon';
import { InClinicIcon } from '@/src/assets/images/svg/InClinicIcon';
import { MedAbortionIcon } from '@/src/assets/images/svg/MedAbortionIcon';
import { PencilIcon } from '@/src/assets/images/svg/PencilIcon';
import { PillsByMailIcon } from '@/src/assets/images/svg/PillsByMailIcon';
import { ProceduralAbortionIcon } from '@/src/assets/images/svg/ProceduralAbortionIcon';
import { VirtualVisitIcon } from '@/src/assets/images/svg/VirtualVisitIcon';
import LawsBox from '@/src/components/LawsBox';
import ModalComponent from '@/src/components/Modal';
import OverlayCare from '@/src/components/Overlay/OverlayCare';
import OverlayReadMore from '@/src/components/Overlay/OverlayReadmore';
import { Button } from '@/src/components/button';
import LoadingScreen from '@/src/components/screens/LoadingScreen';
import { LANGUAGE_API } from '@/src/constants/envConstants';
import { USA_STATES } from '@/src/constants/states';
import useLocalStorage from '@/src/hooks/useLocalStorage';
import { useGetProviderBySlug, useGetTeleProviderBySlug } from '@/src/services/providersService';
import { customRound } from '@/src/utils/datesHelper';
import { HtmlRenderBySizeFN } from '@/src/utils/htmlRenderUtils';
import { transformToPhoneNumber } from '@/src/utils/stringHelpers';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getCurrentLocale, getTranslation } from '@/src/translations/getTranslation';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import HTMLView from 'react-native-htmlview';

export type ProviderDetailPageSchema = {
  name: string;
  id: string;
  location: string;
  isVirtual: boolean;
  services: KeyValueType;
  paymentInfo: {
    financialSupport?: string;
    medicaid?: string;
  };
  providerInfo: {
    website: string;
    phone: string;
  };
  address?: string;
  hours?: HoursSchema;
  about: string;
  dateupdated: string;
  legalStatus?: string;
  state?: string;
  maxCostPills?: number;
  costPills?: number;
  priceList?: string;
  addressLink?: string;
};

type ProviderDetailPageProps = {
  navigation: NavigationProp<any>;
  route: RouteProp<any, 'providerDetail'>;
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

const ProviderDetailPage = (props: ProviderDetailPageProps) => {
  const { urlSlug, providerType, state, distance, stateName, medLmpOverride } = useLocalSearchParams();


  const [showNotes, setShowNotes] = useState<boolean>(false);
  const [stateNameText, setStateNameText] = useState('');
  const [isOverlayMapVisible, setIsOverlayMapVisible] = useState(false);
  const [isOverlayCallVisible, setIsOverlayCallVisible] = useState(false);
  const [isOverlayBrowserVisible, setIsOverlayBrowserVisible] = useState(false);
  const [isOverlayReadMoreVisible, setIsOverlayReadMoreVisible] =
    useState(false);

  const getProviderFn =
    providerType === 'provider'
      ? useGetProviderBySlug
      : useGetTeleProviderBySlug;
  const { data, isLoading } = getProviderFn(urlSlug as string, {
    locale:
      LANGUAGE_API[getCurrentLocale() as keyof typeof LANGUAGE_API],
  });
  console.log("PROVIDER INFO ", data?.addressLink )
  const stateFullName = USA_STATES[state as keyof typeof USA_STATES];
  const abortionCost = data?.maxCostPills ?? data?.costPills;

  const { dataStorage, getStoredData, getByKey } = useLocalStorage();

  const storedClinic = dataStorage?.providers?.clinics?.find((clinic: ProvidersItemSchema) => {
    console.log("clinic.urlSlug ", clinic.urlSlug, urlSlug)
    return clinic.urlSlug === urlSlug; 
  });

  

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [modalLabel, setModalLabel] = useState('');
  const [appState, setAppState] = useState(AppState.currentState);

  useEffect(() => {
    const handleAppStateChange = (nextAppState: any) => {
      if (appState.match(/inactive|background/) && nextAppState === 'active') {
      }

      if (appState === 'active' && nextAppState.match(/inactive|background/)) {
        console.log('La app pasó al segundo plano');
        if (Platform.OS === 'ios') {
          console.log('handleAppStateChange yeah');
          setIsOverlayMapVisible(false);
          setIsOverlayCallVisible(false);
          setIsOverlayBrowserVisible(false);
          setIsOverlayReadMoreVisible(false);
        }
      }
      setAppState(nextAppState);
    };

    const subscription = AppState.addEventListener(
      'change',
      handleAppStateChange,
    );

    return () => {
      subscription.remove();
    };
  }, [appState]);


  useEffect(() => {
    // useCallback(() => {
      console.log("USE EFFECT KEEP coming back ")
      getStoredData();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    // }, []),
}, []);

  useEffect(() => {
    const getData = async () => {
      if (providerType === 'teleProvider') {
        if (stateFullName) {
          setStateNameText(stateFullName);
          return;
        }
        if (stateName) {
          const userLocation = await getByKey('userLocation');
          const stateMatched = state === userLocation.state_name.toLowerCase()
          setStateNameText(stateName[0]);
          return;
        }
      }
      setStateNameText(
        USA_STATES[data?.state as keyof typeof USA_STATES] || '',
      );
    };

    getData();
  }, [providerType, stateFullName, stateName, data, getByKey]);

  const handleOnOverlayClose = () => {
    setShowNotes(!showNotes);
  };

  const handleModalLinkPress = () => {
    handleToggleModal();
  };

  const handleToggleModal = (): void => {
    setIsModalVisible(!isModalVisible);
  };

  const openModal = (titleKey: string, titleLabel: string): void => {
    handleToggleModal();
    setModalTitle(titleKey);
    setModalLabel(titleLabel);
  };

  const handleToggleOverlay = async (
    overlayType: 'map' | 'call' | 'browse' | 'readMore',
  ) => {
    switch (overlayType) {
      case 'map': {
        const dontShowMap = await getByKey('dontShowOverlay:map');
        //await AsyncStorage.removeItem('dontShowOverlay:map');
        if (dontShowMap) {
          router.push(`/(tabs)/info/[categories]/abortion/provider/navigate?url=${data?.addressLink}`);
        }
        setIsOverlayMapVisible(prev => !prev);
        break;
      }
      case 'call': {
        const dontShowCall = await getByKey('dontShowOverlay:call');
        if (dontShowCall) {
          Linking.openURL(
            transformToPhoneNumber(data?.providerInfo.phone as string),
          );
          return;
        }
        setIsOverlayCallVisible(prev => !prev);
        break;
      }
      case 'browse': {
        const dontShowBrowse = await getByKey('dontShowOverlay:browse');
        if (dontShowBrowse) {
          router.push(`/(tabs)/info/[categories]/abortion/provider/browse?url=${data?.providerInfo.website as string}`);
          return;
        }
        setIsOverlayBrowserVisible(prev => !prev);
        break;
      }
      case 'readMore': {
        setIsOverlayBrowserVisible(false);

        setIsOverlayReadMoreVisible(prev => !prev);
        break;
      }
      default:
        break;
    }
  };

  const handleDontShowAgain = async (
    overlayType: 'map' | 'call' | 'browse',
    checked: boolean,
  ) => {
    try {
      console.log('handleDontShowAgain', overlayType, checked);
      if (checked) {
        await AsyncStorage.setItem(`dontShowOverlay:${overlayType}`, 'true');
      } else {
        await AsyncStorage.removeItem(`dontShowOverlay:${overlayType}`);
      }
    } catch (error) {
      console.error('Error saving overlay preference:', error);
    }
  };

  const handleGoToOverlayAction = (overlayType: 'map' | 'call' | 'browse') => {
    switch (overlayType) {
      case 'map':
        setIsOverlayMapVisible(false);
        router.push(`/(tabs)/info/[categories]/abortion/provider/navigate?url=${data?.addressLink}`);
        break;
      case 'call':
        setIsOverlayCallVisible(false);
        Linking.openURL(
          transformToPhoneNumber(data?.providerInfo.phone as string),
        );
        break;
      case 'browse':
        setIsOverlayBrowserVisible(false);
        setIsOverlayReadMoreVisible(false);
        router.push(`/(tabs)/info/[categories]/abortion/provider/browse?url=${data?.providerInfo.website as string}`);
        break;
      default:
        console.warn('Tipo de overlay no reconocido');
    }
  };

  const RenderNodeSize16 = HtmlRenderBySizeFN(
    16,
    // navigation,
    handleModalLinkPress,
  );

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <View style={styles.container}>
      <ModalComponent onClose={handleToggleModal} isVisible={isModalVisible}>
        <Text size={20}>{modalTitle}</Text>
        <HTMLView
          renderNode={RenderNodeSize16}
          value={`<p>${modalLabel}</p>`}
        />
      </ModalComponent>
      {showNotes && (
        <CreateNotes
          noteId={data?.id as string}
          onOverlayClose={handleOnOverlayClose}
        />
      )}
      <AppHeader title={getTranslation('nav_bar_providers')} />
      <ScrollView>
        <View style={styles.content}>
          <View style={[styles.header]}>
            <View className="basis-11/12">
              <Text size={20}>{storedClinic?.name ?? data?.name}</Text>
              <Text>
                {storedClinic?.providerType === 'teleProvider'
                  ? getTranslation('online_provider')
                  : storedClinic?.location ?? data?.location}
                {typeof distance === 'number' &&
                  !isNaN(distance) &&
                  distance !== 99999 && (
                    <Text
                      color={Colors.light.primary}
                      onPress={() => {
                        openModal(
                          getTranslation('definition_overlay_distancecalc_header'),
                          getTranslation('definition_overlay_distancecalc_copy'),
                        );
                      }}>
                      {' '}
                      {getTranslation('distance_calc')
                        .replace('{miles}', customRound(distance).toString())
                        .replace('{{miles}}', customRound(distance).toString())}
                    </Text>
                  )}
              </Text>
            </View>
          </View>

          <View className="pt-5 mt-4">
            <LawsBox
              state={stateNameText}
              telemedicine={
                providerType !== 'provider'
                  ? { legal: data?.legalStatus === 'legal' }
                  : undefined
              }
            />
          </View>

          {storedClinic && (
            <View style={[styles.boxBorderTop]}>
              <Text className="text-center" size={20}>
                {getTranslation('abortion_services_header_provider_page')}
              </Text>
              <View className="mt-3">
                <CreateServices
                  services={data?.services ?? {}}
                  providerType={providerType as string}
                  medLmpOverride={parseInt(medLmpOverride as string)}
                />
              </View>
            </View>
          )}

          {(data?.paymentInfo.financialSupport ||
            data?.paymentInfo.medicaid ||
            data?.priceList ||
            abortionCost) && (
            <View style={[styles.boxBorderTop]}>
              <Text className="text-center" size={20}>
                {getTranslation('payment_info_header')}
              </Text>
              <View className="mt-3">
                {data?.paymentInfo.financialSupport && (
                  <View style={styles.justifyBetween}>
                    <View className="flex-row gap-1">
                      <FinancialSupportIcon />
                      <Pressable
                        onPress={() => {
                          openModal(
                            getTranslation('definition_overlay_abortionfunds_header'),
                            getTranslation('definition_overlay_abortionfund'),
                          );
                        }}>
                        <HTMLView
                          renderNode={RenderNodeSize16}
                          value={`<p>${getTranslation('payment_info_4')}</p>`}
                        />
                      </Pressable>
                    </View>
                  </View>
                )}
                {data?.paymentInfo.medicaid && (
                  <View style={styles.justifyBetween}>
                    <View style={[styles.inlineItems]}>
                      <CheckmarkIcon />
                      <HTMLView
                        renderNode={RenderNodeSize16}
                        value={`<p>${getTranslation('payment_info_3')}</p>`}
                      />
                    </View>
                  </View>
                )}
                {abortionCost && (
                  <View style={styles.justifyBetween}>
                    <View style={[styles.inlineItems]}>
                      <MedAbortionIcon />
                      <HTMLView
                        renderNode={RenderNodeSize16}
                        value={`<p>${getTranslation('payment_info_1')
                          .replace('{dollars}', abortionCost.toString())
                          .replace('{{dollars}}', abortionCost.toString())}</p>`}
                      />
                    </View>
                  </View>
                )}

                {data?.priceList && (
                  <View style={styles.justifyBetween}>
                    <View style={[styles.inlineItems]}>
                      <CheckmarkIcon />
                      <Text
                        color={Colors.light.primary}
                        onPress={() =>
                          router.push(`/(tabs)/info/[categories]/abortion/provider/browse?url=${data.priceList}`)
                        }>
                        {getTranslation('payment_info_2')}
                      </Text>
                    </View>
                  </View>
                )}
              </View>
            </View>
          )}

          <View style={[styles.boxBorderTop]}>
            <Text className="text-center" size={20}>
              {getTranslation('provider_info_provider_page')}
            </Text>
            <View className="mt-3">
              <View style={styles.buttons}>
                {data?.providerInfo.website && (
                  <Button
                    style={styles.button}
                    onPress={() => handleToggleOverlay('browse')}
                    color="primaryInverse">
                    <Text color={Colors.light.primary}>
                      {getTranslation('visit_website_button')}
                    </Text>
                  </Button>
                )}

                {data?.providerInfo.phone && (
                  <Button
                    style={styles.button}
                    onPress={() => handleToggleOverlay('call')}
                    color="primaryInverse">
                    <Text color={Colors.light.primary}>
                      {getTranslation('call_provider_button')}
                    </Text>
                  </Button>
                )}
              </View>

              {data?.address && (
                <View className="mt-4">
                  <Text size={14} color={Colors.Gray2}>
                    {getTranslation('provider_info_address')}
                  </Text>
                  <Pressable onPress={() => handleToggleOverlay('map')}>
                    <Text color={Colors.light.primary} className="underline">
                      {data?.address}
                    </Text>
                    <Text color={Colors.light.primary} className="underline">
                      {data?.location}
                    </Text>
                  </Pressable>
                </View>
              )}

              {data?.hours && (
                <View className="mt-4">
                  <View>
                    <Text size={14} color={Colors.Gray2}>
                      {getTranslation('provider_info_hours')}
                    </Text>
                    <Text fontVariant="medium">{data?.hours.timeZone}</Text>
                  </View>
                  <View className="mt-1" style={styles.inlineItems}>
                    <View className="w-1/3 mt-1">
                      <Text>Monday</Text>
                    </View>
                    <Text>{data?.hours.Monday}</Text>
                  </View>
                  <View style={styles.inlineItems}>
                    <View className="w-1/3 mt-1">
                      <Text>Tuesday</Text>
                    </View>
                    <Text>{data?.hours.Tuesday}</Text>
                  </View>
                  <View style={styles.inlineItems}>
                    <View className="w-1/3 mt-1">
                      <Text>Wednesday</Text>
                    </View>
                    <Text>{data?.hours.Wednesday}</Text>
                  </View>
                  <View style={styles.inlineItems}>
                    <View className="w-1/3 mt-1">
                      <Text>Thursday</Text>
                    </View>
                    <Text>{data?.hours.Thursday}</Text>
                  </View>
                  <View style={styles.inlineItems}>
                    <View className="w-1/3 mt-1">
                      <Text>Friday</Text>
                    </View>
                    <Text>{data?.hours.Friday}</Text>
                  </View>
                  <View style={styles.inlineItems}>
                    <View className="w-1/3 mt-1">
                      <Text>Saturday</Text>
                    </View>
                    <Text>{data?.hours.Saturday}</Text>
                  </View>
                  <View style={styles.inlineItems}>
                    <View className="w-1/3 mt-1">
                      <Text>Sunday</Text>
                    </View>
                    <Text>{data?.hours.Sunday}</Text>
                  </View>
                </View>
              )}

              {data?.about && (
                <View className="mt-4">
                  <Text size={14} color={Colors.Gray2}>
                    {getTranslation('about_provider_header')}
                  </Text>
                  <Text>{data?.about}</Text>
                </View>
              )}
            </View>
          </View>

          <View className="mt-4">
            <HTMLView
              renderNode={renderUpdatedText}
              value={`<p>${getTranslation('provider_info_last_updated')
                .replace('{date}', data?.dateupdated ?? '')
                .replace('{{date}}', data?.dateupdated ?? '')}</p>`}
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
      <OverlayCare
        isVisible={isOverlayMapVisible}
        onClose={() => {
          setIsOverlayMapVisible(false);
        }}
        modalType={'MAP'}
        message={getTranslation('overlay_map')}
        subMessage=""
        iconName="lock"
        primaryAction={{
          label: getTranslation('open_map_button').toLocaleUpperCase(),

          onPress: () => {
            handleGoToOverlayAction('map');
          },
        }}
        showCheckbox={true}
        onCheckboxToggle={checked => handleDontShowAgain('map', checked)}
      />

      <OverlayCare
        isVisible={isOverlayBrowserVisible}
        onClose={() => {
          setIsOverlayBrowserVisible(false);
        }}
        modalType={'BROWSE'}
        message={getTranslation('overlay_secure_browser')}
        subMessage=""
        iconName="lock"
        primaryAction={{
          label: getTranslation('got_it_button').toLocaleUpperCase(),

          onPress: () => {
            handleGoToOverlayAction('browse');
          },
        }}
        secondaryAction={{
          label: getTranslation('read_more_button').toLocaleUpperCase(),
          onPress: () => {
            handleToggleOverlay('readMore');
          },
        }}
        showCheckbox={true}
        onCheckboxToggle={checked => handleDontShowAgain('browse', checked)}
      />

      <OverlayCare
        isVisible={isOverlayCallVisible}
        onClose={() => {
          setIsOverlayCallVisible(false);
        }}
        modalType={'CALL'}
        message={getTranslation('overlay_call')}
        subMessage=""
        iconName="lock"
        primaryAction={{
          label: getTranslation('makecall_button').toLocaleUpperCase(),

          onPress: () => {
            handleGoToOverlayAction('call');
          },
        }}
        secondaryAction={{
          label: getTranslation('cancel').toLocaleUpperCase(),
          onPress: () => setIsOverlayCallVisible(false),
        }}
        showCheckbox={true}
        onCheckboxToggle={checked => handleDontShowAgain('call', checked)}
      />

      <OverlayReadMore
        isVisible={isOverlayReadMoreVisible}
        onClose={() => handleToggleOverlay('readMore')}
        htmlContent={getTranslation('overlay_map_read_more')}
        showCheckbox={true}
        onCheckboxToggle={checked => handleDontShowAgain('browse', checked)}
        primaryAction={{
          label: getTranslation('got_it_button').toLocaleUpperCase(),
          onPress: () => {
            handleGoToOverlayAction('browse');
          },
        }}
      />
    </View>
  );
};

const CreateServices = (props: {
  services: KeyValueType;
  providerType: string;
  medLmpOverride?: number;
}) => {
  const { services, providerType } = props;
  const RenderNodeSize16 = HtmlRenderBySizeFN(16);

  const { medical, surgical, surgicalLmp, medicalByMail, legalstatus, medLmp } =
    services;

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [modalLabel, setModalLabel] = useState('');

  const handleToggleModal = (): void => {
    setIsModalVisible(!isModalVisible);
  };

  const openModal = (titleKey: string, titleLabel: string): void => {
    handleToggleModal();
    setModalTitle(titleKey);
    setModalLabel(titleLabel);
  };

  return (
    <View>
      <ModalComponent onClose={handleToggleModal} isVisible={isModalVisible}>
        <Text size={20}>{modalTitle}</Text>
        <Text className="mt-4">{modalLabel}</Text>
      </ModalComponent>

      {(medical === true || providerType === 'teleProvider') && (
        <View>
          <View style={[styles.inlineItems]}>
            <MedAbortionIcon />
            <Pressable
              onPress={() => {
                openModal(
                  getTranslation('filter_abortion_type_medication'),
                  getTranslation('definition_overlay_medication_abortion_copy'),
                );
              }}>
              <HTMLView
                renderNode={RenderNodeSize16}
                value={`<p>${getTranslation('medication_abortion_GA_limit_[x] wk')
                  .replace('{weeks}', (medLmp ?? props.medLmpOverride)?.toString() ?? '')
                  .replace('{{weeks}}', (medLmp ?? props.medLmpOverride)?.toString() ?? '')
                  .replace('[x]', (medLmp ?? props.medLmpOverride)?.toString() ?? '')}</p>`}
              />
            </Pressable>
          </View>
          {medical === true && (
            <View className="ml-5" style={[styles.inlineItems]}>
              <InClinicIcon />
              <Text
                color={Colors.light.primary}
                onPress={() => {
                  openModal(
                    getTranslation('filter_model_in_clinic'),
                    getTranslation('definition_overlay_in_clinic_copy'),
                  );
                }}>
                {getTranslation('filter_model_in_clinic')}
              </Text>
            </View>
          )}
          {(medicalByMail === true || legalstatus === 'legal') && (
            <View className="ml-5" style={[styles.inlineItems]}>
              <VirtualVisitIcon />
              <Text
                color={Colors.light.primary}
                onPress={() => {
                  openModal(
                    getTranslation('filter_model_virtual'),
                    getTranslation('definition_overlay_virtual_visit_copy'),
                  );
                }}>
                {getTranslation('filter_model_virtual')}
              </Text>
            </View>
          )}
        </View>
      )}

      {providerType === 'teleProvider' && (
        <View>
          <View className="ml-5" style={[styles.inlineItems]}>
            <PillsByMailIcon />
            <Text
              onPress={() => {
                openModal(
                  getTranslation('no_visit_required'),
                  getTranslation('definition_overlay_no_visit_copy'),
                );
              }}
              color={Colors.light.primary}>
              {getTranslation('no_visit_required')}
            </Text>
          </View>
        </View>
      )}

      {surgical === true && (
        <View>
          <Pressable
            onPress={() => {
              openModal(
                getTranslation('filter_abortion_type_procedural'),
                getTranslation('definition_overlay_procedural_abortion_copy'),
              );
            }}
            className="mt-5"
            style={[styles.inlineItems]}>
            <ProceduralAbortionIcon />
            <HTMLView
              renderNode={RenderNodeSize16}
              value={`<p>${getTranslation('procedural_abortion_GA_limit_[x] wk')
                .replace('{weeks}', surgicalLmp?.toString() ?? '')
                .replace('{{weeks}}', surgicalLmp?.toString() ?? '')
                .replace('[x]', surgicalLmp?.toString() ?? '')}</p>`}
              onLinkPress={url =>
                router.push(`/(tabs)/info/[categories]/abortion/provider/browse?url=${url}`)
              }
            />
          </Pressable>

          <View className="ml-7" style={[styles.inlineItems]}>
            <InClinicIcon />
            <Text
              onPress={() => {
                openModal(
                  getTranslation('filter_model_in_clinic'),
                  getTranslation('definition_overlay_in_clinic_copy'),
                );
              }}
              color={Colors.light.primary}>
              {getTranslation('filter_model_in_clinic')}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    display: 'flex',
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
    gap: 3,
  },
  overlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    height: '100%',
    left: 0,
    position: 'absolute',
    top: 0,
    width: '100%',
    zIndex: 1000,
  },
  notesButtonContainer: {
    height: 150,
    alignItems: 'flex-end',
    padding: 16,
  },
  notesButton: {
    flexDirection: 'row',
    gap: 4,
    justifyContent: 'center',
  },
});

export default ProviderDetailPage;
