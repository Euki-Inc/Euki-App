import { FC, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/src/components/button';
import { Text } from '@/src/components/CustomText';
import { DropdownComponent, DropdownSchema } from '@/src/components/Dropdown';
import RadioButtons from '@/src/components/RadioButtons';
import en from '@/src/lib/lang/2026en.json';
import es from '@/src/lib/lang/2026es.json';
import { KeyValueType } from '@/src/types/supportTypes';
import { getLocales } from 'expo-localization';
import { I18n } from 'i18n-js';

type InitialFormQ4Props = {
  onNextPage?: (stepValue?: KeyValueType) => void;
};

const InitialFormQ4: FC<InitialFormQ4Props> = ({
  onNextPage,
}: InitialFormQ4Props) => {
  const i18n = new I18n({ en, es });
  i18n.locale = getLocales()[0].languageCode || 'en';

  const [selectedRadioItem, setSelectedRadioItem] = useState<string>();
  const [finalValue, setFinalValue] = useState<string | DropdownSchema>();

  const handleOnSelectRadio = (itemValue: string) => {
    setFinalValue(undefined);
    setSelectedRadioItem(itemValue);
  };

  const handleOnChangeSelect = (option: DropdownSchema, index: number) => {
    setFinalValue(option);
  };

  const handleNextClick = () => {
    if (finalValue === 'canNottAll') {
      onNextPage &&
        onNextPage({
          howFarCanTravel: {
            label: 'canNottAll',
            value: '0',
          },
        });
    } else if (finalValue === 'anywhereWithinUS') {
      onNextPage &&
        onNextPage({
          howFarCanTravel: {
            label: 'anywhereWithinUS',
            value: '99999',
          },
        });
    } else {
      onNextPage && onNextPage({ howFarCanTravel: finalValue as string });
    }
  };

  const optionsSelect = useMemo(() => [
    { label: i18n.t('Info-Abortion-CareNav-Quiz_Question4Option2Within25'), value: '25' },
    { label: i18n.t('Info-Abortion-CareNav-Quiz_Question4Option2Within50'), value: '50' },
    { label: i18n.t('Info-Abortion-CareNav-Quiz_Question4Option2Within100'), value: '100' },
    { label: i18n.t('Info-Abortion-CareNav-Quiz_Question4Option2Within250'), value: '250' },
    { label: i18n.t('Info-Abortion-CareNav-Quiz_Question4Option2Within500'), value: '500' },
  ], [i18n]);

  return (
    <View style={styles.sliderItem}>
      <View style={styles.sliderItemHeader}>
        <Text size={20}>{i18n.t('Info-Abortion-CareNav-Quiz_Question4')}</Text>
        <Text className="mt-3">
          {i18n.t('Info-Abortion-CareNav-Quiz_Question4Description')}
        </Text>
      </View>
      <View style={styles.sliderItemBody}>
        <View>
          <RadioButtons
            activeItem={selectedRadioItem}
            onSelectItem={(option: string) => {
              handleOnSelectRadio(option);
              setFinalValue(option);
            }}
            options={[
              {
                key: 'anywhereWithinUS',
                label: i18n.t('Info-Abortion-CareNav-Quiz_Question4Option1'),
                value: 'anywhereWithinUS',
              },
            ]}
          />
        </View>
        <View className="relative z-20">
          <RadioButtons
            activeItem={selectedRadioItem}
            onSelectItem={handleOnSelectRadio}
            options={[
              {
                key: 'certainDistance',
                label: i18n.t('Info-Abortion-CareNav-Quiz_Question4Option2'),
                value: 'certainDistance',
              },
            ]}
          />
          {selectedRadioItem === 'certainDistance' && (
            <DropdownComponent
              placeholder={i18n.t('select_distance_dropdown')}
              onChange={handleOnChangeSelect}
              options={optionsSelect}
            />
          )}
        </View>
        <View>
          <RadioButtons
            activeItem={selectedRadioItem}
            onSelectItem={(option: string) => {
              handleOnSelectRadio(option);
              setFinalValue(option);
            }}
            options={[
              {
                key: 'canNottAll',
                label: i18n.t('Info-Abortion-CareNav-Quiz_Question4Option3'),
                value: 'canNottAll',
              },
            ]}
          />
        </View>
      </View>
      <View style={styles.sliderItemFooter}>
        <Button disabled={!finalValue} onPress={handleNextClick}>
          <Text color={'white'}>{i18n.t('next').toUpperCase()}</Text>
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
    marginTop: '30%',
    flex: 1,
  },
  sliderItemFooter: {
    gap: 12,
    marginBottom: 0,
    height: '15%',
    // marginBottom: Platform.OS === 'android' ? 60 : 0,
  },
  paragraph: {
    marginLeft: 30,
    gap: 10,
  },
});

export default InitialFormQ4;
