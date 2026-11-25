import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { JSX, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import dayjs, { Dayjs } from 'dayjs';

import { FormMonthCalendar } from '@/src/components/appointments/FormMonthCalendar';
import { Button } from '@/src/components/button';
import { Text } from '@/src/components/CustomText';
import { DropdownComponent } from '@/src/components/Dropdown';
import { ExpandedText } from '@/src/components/ExpandedText';
import { Icon } from '@/src/components/Icons';
import RadioButtons from '@/src/components/RadioButtons';
import { RootContext } from '@/src/context/rootContext';
import { StorageSchema } from '@/src/hooks/useLocalStorage';
import { lightColors } from '@/src/theme/colors';
import { getTranslation } from '@/src/translations/getTranslation';
import { KeyValueType } from '@/src/types/supportTypes';
import { calculateGestationalAge } from '@/src/utils/datesHelper';

const YYYYMMDD = 'YYYY-MM-DD';

const PregnantTime = ({
  time,
}: {
  time: string;
}): JSX.Element | null => {
  const pregnantCalculated = calculateGestationalAge(time);
  if (!pregnantCalculated) {
    return null;
  }

  const translationsKey =
    pregnantCalculated.days === 1
      ? '[x]_weeks__[x]_day_pregnant'
      : '[x]_weeks__[x]_days_pregnant';

  let langs = getTranslation(translationsKey, {
    weeks: pregnantCalculated.weeks,
    days: pregnantCalculated.days,
  });

  if (pregnantCalculated.weeks === 1) {
    langs = langs.replace('semanas', 'semana').replace('weeks', 'week');
  }

  return (
    <Text style={styles.paragraph} size={14}>
      {langs}
    </Text>
  );
};

type InitialFormQ1Props = {
  onNextPage?: (stepValue?: KeyValueType) => void;
  formResponses?: StorageSchema['userResponse'];
};

const InitialFormQ1 = React.memo(({
  onNextPage,
}: InitialFormQ1Props) => {
  const [showDataPicker, setShowDataPicker] = useState<boolean>(false);
  const [selectedRadioItem, setSelectedRadioItem] = useState<string>('');
  const [finalValue, setFinalValue] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<Dayjs>(dayjs());
  const mountedRef = useRef(true);

  const { latestBleedingTracking } = useContext(RootContext);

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

  const handleOnChangeDatePicker = useCallback((dateString: string) => {
    setShowDataPicker(false);
    setSelectedDate(dayjs(dateString, YYYYMMDD));
    setFinalValue(dateString);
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

  const optionsSelect = useMemo(
    () => [
      { label: getTranslation('Info-Abortion-CareNav-Quiz_Question1Option3Less6Weeks'), value: '6' },
      { label: getTranslation('Info-Abortion-CareNav-Quiz_Question1Option36Weeks10Weeks'), value: '10' },
      { label: getTranslation('Info-Abortion-CareNav-Quiz_Question1Option310Weeks12Weeks'), value: '12' },
      { label: getTranslation('Info-Abortion-CareNav-Quiz_Question1Option3More12Weeks'), value: '1000' },
    ],
    [],
  );

  return (
    <View style={styles.sliderItem}>
      <View style={styles.sliderItemHeader}>
        <ExpandedText
          isInlineIcon
          icon={{ icon: 'info', iconExpanded: 'info-fill', size: 22 }}
          labelProps={{ size: 20, lineHeight: 30 }}
          label={getTranslation('Info-Abortion-CareNav-Quiz_Question1')}>
          <Text className="mt-3" size={16}>
            {getTranslation('Info-Abortion-CareNav-Quiz_Question1Option1Tooltip')}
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
                      getTranslation('Global_LastTrackedDate')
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
                      <Text>{getTranslation('Info-Abortion-CareNav-Quiz_Question1Option2')}</Text>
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
            <View style={styles.datePickerContainer}>
              {selectedRadioItem === 'date' && showDataPicker && (
                <FormMonthCalendar
                  selectedDate={selectedDate.format(YYYYMMDD)}
                  allowPastDates
                  disableFutureDates
                  onSelectDate={handleOnChangeDatePicker}
                />
              )}
            </View>
          </View>


          <View>
            <RadioButtons
              activeItem={selectedRadioItem}
              onSelectItem={handleOnSelectRadio}
              options={[
                {
                  key: 'estimate',
                  label: getTranslation('Info-Abortion-CareNav-Quiz_Question1Option3'),
                  value: 'estimate',
                },
              ]}
            />
          </View>

          <View>
            <View>
              {selectedRadioItem === 'estimate' && (
                <DropdownComponent
                  placeholder={getTranslation('select_range')}
                  onChange={value => {
                    setFinalValue(value.value);
                  }}
                  options={optionsSelect}
                />
              )}
              {selectedRadioItem === 'estimate' && finalValue && (
                <View className="mt-4" style={styles.paragraph}>
                  <Text size={14}>{getTranslation('Info-Abortion-CareNav-Quiz_Question1Option3AdditionalText')}</Text>
                </View>
              )}
            </View>
          </View>
        </View>
      </View>
      <View style={styles.sliderItemFooter}>
        <Button disabled={!finalValue} onPress={handleNextClick}>
          <Text color={'white'}>{getTranslation('next').toLocaleUpperCase()}</Text>
        </Button>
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
