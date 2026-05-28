import { FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text } from '@/src/components/CustomText';
import { Button } from '@/src/components/button';
import Colors from '@/src/components/styles/colors';
import { getTranslation } from '@/src/translations/getTranslation';
import { KeyValueType } from '@/src/types/supportTypes';

type InitialFormQ0Props = {
  onNextPage?: (stepValue?: KeyValueType) => void;
  handleCancel?: () => void;
  handleNotNow?: () => void;
};

const InitialFormQ0: FC<InitialFormQ0Props> = ({
  handleNotNow,
  onNextPage,
}: InitialFormQ0Props) => {
  const handleNextClick = () => {
    onNextPage && onNextPage();
  };
  return (
    <View style={styles.sliderItem}>
      <View style={styles.sliderItemHeader}>
        <Text lineHeight={30} size={20}>
          {getTranslation('Info-Abortion-CareNav-Quiz_LaunchHeader')}
        </Text>
      </View>
      <View style={styles.sliderItemBody}>
        <Text>{getTranslation('Info-Abortion-CareNav-Quiz_LaunchDescription')}</Text>
      </View>
      <View style={styles.sliderItemFooter}>
        <Button onPress={handleNextClick}>
          <Text color={'white'}>
            {getTranslation('lets_start_button').toLocaleUpperCase()}
          </Text>
        </Button>
        <Button color="primaryInverse" onPress={handleNotNow}>
          <Text color={Colors.light.primary}>
            {getTranslation('triage_no_button').toLocaleUpperCase()}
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
