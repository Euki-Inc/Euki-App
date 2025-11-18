import { FC, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/src/components/button';
import { Text } from '@/src/components/CustomText';
import { SliderButton } from '@/src/components/SliderButton';
import Colors from '@/src/components/styles/colors';
import en from '@/src/lib/lang/en.json';
import es from '@/src/lib/lang/es.json';
import { KeyValueType } from '@/src/types/supportTypes';
import { YYYYMMDD } from '@/src/utils/datesHelper';
import dayjs from 'dayjs';
import { getLocales } from 'expo-localization';
import { I18n } from 'i18n-js';

type InitialFormQ5Props = {
  onNextPage?: (stepValue?: KeyValueType) => void;
};

const InitialFormQ5: FC<InitialFormQ5Props> = ({
  onNextPage,
}: InitialFormQ5Props) => {
  const i18n = new I18n({ en, es });
  i18n.locale = getLocales()[0].languageCode || 'en';

  const [finalValue, setFinalValue] = useState<number>(14);
  const todayDate = dayjs();

  const onValueChange = (value: Array<number>) => {
    const [slideValue] = value;
    setFinalValue(slideValue);
  };

  const handleFinishButton = (): void => {
    const finalValueFormat = todayDate.add(finalValue, 'd').format(YYYYMMDD);
    onNextPage && onNextPage({ deleteDataOn: finalValueFormat });
  };

  const amountLabel = finalValue < 7 ? finalValue : Math.floor(finalValue / 7);
  const pluralLabel = amountLabel === 1 ? '' : 's';

  return (
    <View style={styles.sliderItem}>
      <View style={styles.sliderItemHeader}>
        <Text size={20}>{i18n.t('carenav_delete_results_header')}</Text>
        <Text style={styles.paragraph}>
          {i18n.t('carenav_delete_results_copy')}
        </Text>
      </View>
      <View style={styles.sliderItemBody}>
        <View>
          <Text style={[styles.bold, styles.weeks]}>
            {amountLabel}{' '}
            {finalValue < 7 ? `Day${pluralLabel}` : `Week${pluralLabel}`}
          </Text>
          <SliderButton
            onValueChange={onValueChange}
            value={finalValue}
            step={finalValue <= 7 ? 1 : 7}
            minimumValue={1}
            maximumValue={42}
          />
          <Text size={12} style={styles.weeks}>
            {todayDate.add(finalValue, 'd').format('MMM DD YYYY')}
          </Text>
        </View>
      </View>
      <View style={styles.sliderItemFooter}>
        <Button onPress={handleFinishButton}>
          <Text color={Colors.white}>
            {i18n.t('filter_show_results_button').toUpperCase()}
          </Text>
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  sliderItem: {
    flex: 1,
    justifyContent: 'space-between',
  },
  sliderItemHeader: {},
  sliderItemBody: {
    marginTop: '40%',
    flex: 1,
  },
  sliderItemFooter: {
    gap: 12,
    marginBottom: 0,
    height: '15%',
  },
  paragraph: {
    marginTop: 12,
  },
  bold: {
    fontWeight: '500',
  },
  weeks: {
    textAlign: 'center',
    marginVertical: 16,
  },
});

export default InitialFormQ5;
