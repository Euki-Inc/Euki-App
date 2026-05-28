import { AlertBox } from '@/src/components/AlertBox';
import { Text } from '@/src/components/CustomText';
import { Icon } from '@/src/components/Icons';
import Colors from '@/src/components/styles/colors';
import useLocalStorage from '@/src/hooks/useLocalStorage';
import { getTranslation } from '@/src/translations/getTranslation';
import { dateExtract } from '@/src/utils/datesHelper';

import {
  AbortionLawsData,
  GestationalLimitsData,
  WaitingPeriodsData,
} from '@/src/types/abortionTypes';
import { HtmlRenderBySizeFN } from '@/src/utils/htmlRenderUtils';
import { useNavigation } from '@react-navigation/native';
import {
  FC,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { Linking, StyleSheet, TouchableOpacity, View } from 'react-native';
import HTMLView from 'react-native-htmlview';

  
  type LawsBoxProps = {
    state: string;
    telemedicine?: {
      legal: boolean;
    };
    fromZipCode?: boolean;
    providerDateUpdated?: string;
  };
  
  const LawsBox: FC<LawsBoxProps> = ({
    state,
    telemedicine,
    fromZipCode = false,
    providerDateUpdated,
  }) => {
    const navigation = useNavigation();
    const RenderNodeSize16 = HtmlRenderBySizeFN(16, navigation);
  
    const [limit, setLimit] = useState<{ week: number; day: number } | null>(
      null,
    );
    const [waitingPeriod, setWaitingPeriod] = useState<number | null>(null);
    const [parentConsentRequired, setParentConsentRequired] = useState<
      boolean | null
    >(null);
    const [dateUpdated, setDateUpdated] = useState<string | null>(null);


    const { getByKey } = useLocalStorage();
    const isFetchingData = useRef(false);
    const fetchLawsData = useCallback(async () => {
      if (isFetchingData.current) {
        return;
      }
      isFetchingData.current = true;
  
      try {
        const gestationalLimitList = (await getByKey(
          'gestationalLimits',
        )) as GestationalLimitsData;
        const waitingPeriodsList = (await getByKey(
          'waitingPeriods',
        )) as WaitingPeriodsData;
        const minorsAbortionLawsList = (await getByKey(
          'policyMinors',
        )) as AbortionLawsData;
  
        if (
          gestationalLimitList &&
          gestationalLimitList.gestational_limits &&
          waitingPeriodsList &&
          waitingPeriodsList.waiting_periods &&
          minorsAbortionLawsList &&
          minorsAbortionLawsList.minors
        ) {
          const gestationalLimitResult = Object.entries(
            gestationalLimitList.gestational_limits,
          ).find(
            ([stateName]) => stateName.toLowerCase() === state.toLowerCase(),
          );
  
          const waitingPeriodResult = Object.entries(
            waitingPeriodsList.waiting_periods,
          ).find(
            ([stateName]) => stateName.toLowerCase() === state.toLowerCase(),
          );
  
          const minorsResult = Object.entries(minorsAbortionLawsList.minors).find(
            ([stateName]) => stateName.toLowerCase() === state.toLowerCase(),
          );
  
          if (gestationalLimitResult) {
            const [, data] = gestationalLimitResult;
            setLimit({
              week: data.banned_after_weeks_since_LMP,
              day: 0,
            });
            setDateUpdated(dateExtract(data));
          } else {
            setLimit(null);
          }
  
          if (waitingPeriodResult) {
            const [, data] = waitingPeriodResult;
            setWaitingPeriod(data.waiting_period_hours || 0);
          } else {
            setWaitingPeriod(null);
          }
  
          if (minorsResult) {
            const [, data] = minorsResult;
            setParentConsentRequired(
              data.parental_notification_required ||
                data.parental_consent_required ||
                false,
            );
            console.log("minorsResult LAST UPDATED", minorsResult)
          } else {
            setParentConsentRequired(null);
          }
        } else {
          setLimit(null);
          setWaitingPeriod(null);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        setLimit(null);
        setWaitingPeriod(null);
      } finally {
        isFetchingData.current = false;
      }
    }, [getByKey, state]);
  
    useEffect(() => {
      if (state && !isFetchingData.current) {
        fetchLawsData();
      }
    }, [state, fetchLawsData]);
  
    const getTitleText = () => {
      let title = '';
      if (!telemedicine) {
        title = `${state} state laws`;
      }
  
      if (telemedicine && telemedicine.legal) {
        title = `${state} state laws`;
      }
  
      if (telemedicine && !telemedicine.legal) {
        title = getTranslation('some_legal_risks_header');
      }
  
      return title;
    };
  
    const extractMainText = (htmlString: string): string => {
      const regex = /<[^>]*>|[0-9.]+/g;
      return htmlString.replace(regex, '').trim();
    };
  
    const extractPhone = (input: string): string => {
      const phoneRegex = /<a href="tel:(.*?)">/;
      const phoneMatch = input.match(phoneRegex);
      return phoneMatch ? phoneMatch[1] : '';
    };
  
    const gestationalLimitText = (): string => {
      const weeksParsedTonumber = Number(limit?.week || undefined);
  
      if (weeksParsedTonumber !== 99) {
        return `${getTranslation('some_legal_risks_state_GA_limit_viability')
          .replace('{weeks}', limit?.week?.toString() || '0')
          .replace('{days}', '0')}`;
      } else {
        return getTranslation('some_legal_risks_viability');
      }
    };

  
    return (
      <View>
        {fromZipCode && (
          <Text>{getTranslation('Info-Abortion-CareNav-Quiz_Question2Restrictions')}</Text>
        )}
        <AlertBox className="mt-5" title={getTitleText()}>
          {telemedicine && !telemedicine.legal && (
            <View style={styles.warningItem}>
              <View style={styles.warningIcon}>
                <Icon
                  icon="warning"
                  size={16}
                  color={Colors.light.warningYellow}
                />
              </View>
              <Text>{getTranslation('some_legal_risks_shield_laws_copy')}</Text>
            </View>
          )}
          {((telemedicine && telemedicine.legal && limit?.week !== undefined) ||
            (!telemedicine && limit?.week !== undefined)) && (
            <View style={styles.warningItem}>
              <View style={styles.warningIcon}>
                <Icon
                  name="warning"
                  size={16}
                  color={Colors.light.warningYellow}
                />
              </View>
              <Text>{gestationalLimitText()}</Text>
            </View>
          )}
          {((telemedicine && telemedicine.legal && limit?.week !== undefined) ||
            (!telemedicine && limit?.week !== undefined)) &&
            limit?.week !== 0 &&
            limit?.day !== 0 &&
            waitingPeriod !== null && (
              <View style={styles.warningItem}>
                <View style={styles.warningIcon}>
                  <Icon
                    name="warning"
                    size={16}
                    color={Colors.light.warningYellow}
                  />
                </View>
                <HTMLView
                  renderNode={RenderNodeSize16}
                  value={`<p>${ getTranslation('some_legal_risks_waiting_copy')
                    .replace('{{hours}}', waitingPeriod ? waitingPeriod.toString() : '0')
                    .replace('{hours}', waitingPeriod ? waitingPeriod.toString() : '0')}</p>`}
                />
              </View>
            )}
          {((telemedicine && telemedicine.legal) || !telemedicine) &&
            limit?.week === undefined && (
              <View style={styles.warningItem}>
                <View style={styles.warningIcon}>
                  <Icon
                    name="warning"
                    size={16}
                    color={Colors.light.warningYellow}
                  />
                </View>
  
                <View style={styles.phoneContainer}>
                  <Text>
                    {extractMainText(
                      getTranslation('some_legal_risks_norestrictions'),
                    )}
                  </Text>
                </View>
              </View>
            )}
          {parentConsentRequired && limit?.week !== 0 && (
            <View style={styles.warningItem}>
              <View style={styles.warningIcon}>
                <Icon
                  name="warning"
                  size={16}
                  color={Colors.light.warningYellow}
                />
              </View>
  
              <HTMLView
                renderNode={RenderNodeSize16}
                value={`<p>${getTranslation('some_legal_risks_parental_consent_copy')
                }</p>`}
              />
            </View>
          )}
          <View style={styles.warningItem}>
            <View style={styles.warningIcon}>
              <Icon name="warning" size={16} color={Colors.light.warningYellow} />
            </View>
  
            <View style={styles.phoneContainer}>
              <Text>
                {extractMainText(getTranslation('some_legal_risks_helpline_copy'))}
              </Text>
  
              <TouchableOpacity
                onPress={() => {
                  Linking.openURL(
                    `tel: +1 ${extractPhone(
                      getTranslation('some_legal_risks_helpline_copy'),
                    )}`,
                  );
                }}>
                <Text style={styles.phoneText}>
                  {extractPhone(getTranslation('some_legal_risks_helpline_copy'))}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.updateText}>
            <Text>
              {(dateUpdated != null || providerDateUpdated != null)
                ? `${getTranslation('Info-Abortion-CareNav-Providers_LastUpdated')} ${dateUpdated || providerDateUpdated}`
                : getTranslation('Info-Abortion-CareNav-Providers_LastUpdatedEmpty')}
            </Text>
          </View>
        </AlertBox>
      </View>
    );
  };
  
  export default LawsBox;
  
  const styles = StyleSheet.create({
    warningItem: {
      marginVertical: 8,
      marginRight: 35,
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'flex-start',
      gap: 6,
    },
    warningIcon: {
      marginTop: 1,
    },
  
    updateText: {
      marginLeft: 25,
      marginTop: 5,
      color: Colors.light.primary,
    },
  
    phoneContainer: {
      flexDirection: 'column',
      alignItems: 'flex-start',
      justifyContent: 'flex-start',
    },
  
    phoneText: {
      textDecorationLine: 'underline',
    },
  });
  