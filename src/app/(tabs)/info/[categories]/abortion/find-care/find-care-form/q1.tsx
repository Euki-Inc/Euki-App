import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { FC, JSX, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import DateType from 'react-native-date-picker';

import dayjs, { Dayjs } from 'dayjs';

import { lightColors } from '@/src/theme/colors';
import { StorageSchema } from '@/src/hooks/useLocalStorage';

import { Button } from '@/src/components/button';
import { Text } from '@/src/components/CustomText';
import { ExpandedText } from '@/src/components/ExpandedText';
import { Icon } from '@/src/components/Icons';
import RadioButtons from '@/src/components/RadioButtons';

import { RootContext } from '@/src/context/rootContext';
import { calculateGestationalAge } from '@/src/utils/datesHelper';

import { DropdownComponent } from '@/src/components/Dropdown';
import en from '@/src/lib/lang/2026en.json';
import es from '@/src/lib/lang/2026es.json';
import { KeyValueType } from '@/src/types/supportTypes';
import { getLocales } from 'expo-localization';
import { I18n } from 'i18n-js';

const YYYYMMDD = 'YYYY-MM-DD';


const PregnantTime = ({
  time,
}: {
  time: string;
}): JSX.Element | null => {
  const i18n = new I18n({ en, es });
  i18n.locale = getLocales()[0].languageCode || 'en';

  const pregnantCalculated = calculateGestationalAge(time);
  const keySingle = '[x]_weeks__[x]_day_pregnant';
  const keyPlural = '[x]_weeks__[x]_days_pregnant';
  if (pregnantCalculated) {
    const translationsKey =
      pregnantCalculated.days === 1 ? keySingle : keyPlural;

    let langs: string = i18n.t(translationsKey, {
      weeks: pregnantCalculated.weeks,
      days: pregnantCalculated.days,
    });

    if (pregnantCalculated.weeks === 1) {
      langs = langs.replace('semanas', 'semana');
      langs = langs.replace('weeks', 'week');
    }
    return (
      <Text style={styles.paragraph} size={14}>
        {langs}
      </Text>
    );
  } else {
    return null;
  }
};

type InitialFormQ1Props = {
  onNextPage?: (stepValue?: KeyValueType) => void;
  formResponses?: StorageSchema['userResponse'];
};

const InitialFormQ1: FC<InitialFormQ1Props> = React.memo(({
  onNextPage,
}: InitialFormQ1Props) => {
  const [showDataPicker, setShowDataPicker] = useState<boolean>(false);
  const [selectedRadioItem, setSelectedRadioItem] = useState<string>('');
  const [finalValue, setFinalValue] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<Dayjs>(dayjs());
  const mountedRef = useRef(true);

  const { latestBleedingTracking } = useContext(RootContext);
  const i18n = new I18n({ en, es });
  i18n.locale = getLocales()[0].languageCode || 'en';

  // Cleanup al desmontar
  useEffect(() => {
    return () => {
      mountedRef.current = false;
    };
  }, []);

  // Limpiar estado si no hay datos en storage
  useEffect(() => {
    if (!mountedRef.current) return;
    
    const checkStorage = async () => {
      try {
        const value = await AsyncStorage.getItem('euky-storage');
        if (!value) {
          setSelectedRadioItem('');
          setFinalValue('');
          setSelectedDate(dayjs());
          setShowDataPicker(false);
        }
      } catch (error) {
        console.error('❌ Error checking storage:', error);
      }
    };
    checkStorage();
  }, []);

  const handleOnSelectRadio = useCallback((itemValue: string) => {
    setFinalValue('');
    setShowDataPicker(true);
    setSelectedRadioItem(itemValue);
  }, []);

  const handleOnChangeDatePicker = useCallback((date: DateType) => {
    setShowDataPicker(false);
    setSelectedDate(dayjs(date.toString(), YYYYMMDD));
    setFinalValue(dayjs(date.toString(), YYYYMMDD).format(YYYYMMDD));
  }, []);

  const handleNextClick = useCallback(() => {
    const weeksPregnant =
      calculateGestationalAge(finalValue)?.weeks ?? finalValue;
    onNextPage &&
      onNextPage({
        weeksPregnant: String(weeksPregnant),
      });
  }, [finalValue, onNextPage]);

  //TODO: Comeback here after calendar is completed
  const lastTrakedDate = useMemo(() => dayjs(latestBleedingTracking), [latestBleedingTracking]);

  const optionsSelect = useMemo(() => [
    { label: i18n.t('Info-Abortion-CareNav-Quiz_Question1Option3Less6Weeks'), value: '6' },
    { label: i18n.t('Info-Abortion-CareNav-Quiz_Question1Option36Weeks10Weeks'), value: '10' },
    { label: i18n.t('Info-Abortion-CareNav-Quiz_Question1Option310Weeks12Weeks'), value: '12' },
    { label: i18n.t('Info-Abortion-CareNav-Quiz_Question1Option3More12Weeks'), value: '1000' },
  ], [i18n]);

  return (
    <View style={styles.sliderItem}>
      <View style={styles.sliderItemHeader}>
        <ExpandedText
          isInlineIcon
          icon={{ icon: 'info', iconExpanded: 'info-fill', size: 22 }}
          labelProps={{ size: 20, lineHeight: 30 }}
          label={i18n.t('Info-Abortion-CareNav-Quiz_Question1')}>
          <Text className="mt-3" size={16}>
            {i18n.t('Info-Abortion-CareNav-Quiz_Question1Option1Tooltip')}
          </Text>
        </ExpandedText>
      </View>
      <View style={styles.sliderItemBody}>
        <View style={styles.sliderItemBodyContent}>
          {latestBleedingTracking !== 0 && (
            <View>
              <RadioButtons
                activeItem={selectedRadioItem}
                onSelectItem={value => {
                  handleOnSelectRadio(value);
                  setFinalValue(value);
                }}
                options={[
                  {
                    key: 'lastTracked',
                    label: `${
                      i18n.t('last_tracked_date')
                    } ${lastTrakedDate.format('MMM DD YYYY')} `,
                    value: lastTrakedDate.format(YYYYMMDD),
                  },
                ]}
              />
              {selectedRadioItem === lastTrakedDate.format(YYYYMMDD) && (
                <PregnantTime
                  time={lastTrakedDate.format(YYYYMMDD)}
                />
              )}
            </View>
          )}

          <View>
            <RadioButtons
              activeItem={selectedRadioItem}
              onSelectItem={handleOnSelectRadio}
              options={[
                {
                  key: 'date',
                  label: (
                    <View className="items-center flex-row gap-2">
                      <Text>{i18n.t('Info-Abortion-CareNav-Quiz_Question1Option2')}</Text>
                      <Icon
                        size={20}
                        color={lightColors.primary}
                        name="calendar"
                      />
                    </View>
                  ),
                  value: 'date',
                },
              ]}
            />
            {selectedRadioItem === 'date' && (
              <PregnantTime time={finalValue} />
            )}
          </View>

          <View>
            <RadioButtons
              activeItem={selectedRadioItem}
              onSelectItem={handleOnSelectRadio}
              options={[
                {
                  key: 'estimate',
                  label: i18n.t('Info-Abortion-CareNav-Quiz_Question1Option3'),
                  value: 'estimate',
                },
              ]}
            />
          </View>

          <View>
            <View style={styles.datePickerContainer}>
              {selectedRadioItem === 'date' && showDataPicker && (
                <View style={styles.datePickerContainer}>
                    
                  {//TODO: Replace Date Picker library and update the code to use the new library
                  /* <DatePicker
                    date={selectedDate}
                    mode="single"
                    maxDate={dayjs()}
                    onChange={params => handleOnChangeDatePicker(params.date)}
                  /> */}
                </View>
              )}
            </View>

            <View>
              {selectedRadioItem === 'estimate' && (
                <DropdownComponent
                  placeholder={i18n.t('select_range')}
                  onChange={value => {
                    setFinalValue(value.value);
                  }}
                  options={optionsSelect}
                />
              )}
              {selectedRadioItem === 'estimate' && finalValue && (
                <View className="mt-4" style={styles.paragraph}>
                  <Text size={14}>{i18n.t('Info-Abortion-CareNav-Quiz_Question1Option3AdditionalText')}</Text>
                </View>
              )}
            </View>
          </View>
        </View>
      </View>
      <View style={styles.sliderItemFooter}>
        {/* <Text>HELOOO</Text> */}
        <Button disabled={!finalValue} onPress={handleNextClick}>
          <Text color={'white'}>{i18n.t('next').toLocaleUpperCase()}</Text>
        </Button>
        {/* <Button><Text>NExt</Text></Button> */}
      </View>
    </View>
  );
}, (prevProps, nextProps) => {
  // Solo re-renderizar si las props realmente cambiaron
  return prevProps.onNextPage === nextProps.onNextPage;
});

const styles = StyleSheet.create({
  sliderItem: {
    flex: 1,
    justifyContent: 'space-between',
  },
  datePickerContainer: {
    backgroundColor: lightColors.white,
  },
  sliderItemHeader: {
    flex: 1,
  },
  sliderItemBody: {
    flex: 3,
    // marginTop: Platform.OS === 'ios' ? -40 : 0,
  },
  sliderItemBodyContent: {
    position: 'relative',
  },
  sliderItemFooter: {
    height: 100,
    marginBottom: 0,
    // marginBottom: Platform.OS === 'android' ? 60 : 0,
    // gap: 12,
  },
  paragraph: {
    marginLeft: 30,
    marginTop: 10,
    gap: 10,
  },
});

export default InitialFormQ1;
