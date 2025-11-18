import { FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text } from '@/src/components/CustomText';
import { Button } from '@/src/components/button';
import Colors from '@/src/components/styles/colors';
import en from '@/src/lib/lang/en.json';
import es from '@/src/lib/lang/es.json';
import { KeyValueType } from '@/src/types/supportTypes';
import { getLocales } from 'expo-localization';
import { I18n } from 'i18n-js';

type InitialFormQ0Props = {
  onNextPage?: (stepValue?: KeyValueType) => void;
  handleCancel?: () => void;
  handleNotNow?: () => void;
};

const InitialFormQ0: FC<InitialFormQ0Props> = ({
  handleNotNow,
  onNextPage,
}: InitialFormQ0Props) => {
//   const { translations } = useContext(LocalizationContext);
  const i18n = new I18n({ en, es });
  i18n.locale = getLocales()[0].languageCode || 'en';
  const handleNextClick = () => {
    onNextPage && onNextPage();
  };
  return (
    <View style={styles.sliderItem}>
      <View style={styles.sliderItemHeader}>
        <Text lineHeight={30} size={20}>
          {i18n.t('carenav_question_1')}
        </Text>
      </View>
      <View style={styles.sliderItemBody}>
        <Text>{i18n.t('carenav_question_1_explanation')}</Text>
      </View>
      <View style={styles.sliderItemFooter}>
        <Button onPress={handleNextClick}>
          <Text color={'white'}>
            {i18n.t('lets_start_button').toLocaleUpperCase()}
          </Text>
        </Button>
        <Button color="primaryInverse" onPress={handleNotNow}>
          <Text color={Colors.light.primary}>
            {i18n.t('triage_no_button').toLocaleUpperCase()}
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
  sliderItemHeader: {
    // paddingRight: 50,
  },
  sliderItemBody: {
    marginTop: '70%',
    flex: 1,
    
  },
  sliderItemFooter: {
    marginBottom: 60,
    gap: 12,
  },
});

export default InitialFormQ0;
