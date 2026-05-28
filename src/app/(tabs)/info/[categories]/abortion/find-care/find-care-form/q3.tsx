import { FC, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/src/components/button';
import { Text } from '@/src/components/CustomText';
import { ExpandedText } from '@/src/components/ExpandedText';
import RadioButtons from '@/src/components/RadioButtons';
import { getTranslation } from '@/src/translations/getTranslation';
import { KeyValueType } from '@/src/types/supportTypes';

type InitialFormQ3Props = {
  onNextPage?: (stepValue?: KeyValueType) => void;
};

const InitialFormQ3: FC<InitialFormQ3Props> = ({
  onNextPage,
}: InitialFormQ3Props) => {
  
  const [finalValue, setFinalValue] = useState<string | undefined>();

  const handleOnSelectRadio = (itemValue: string) => {
    setFinalValue(itemValue);
  };

  const handleNextClick = () => {
    onNextPage && onNextPage({ areMinor: finalValue as string });
  };

  return (
    <View style={styles.sliderItem}>
      <View style={styles.sliderItemHeader}>
        <ExpandedText
          isInlineIcon
          icon={{ icon: 'info', iconExpanded: 'info-fill', size: 20 }}
          labelProps={{ size: 20, lineHeight: 30 }}
          label={getTranslation('Info-Abortion-CareNav-Quiz_Question3')}>
          <Text className="mt-3" size={16}>
            {getTranslation('Info-Abortion-CareNav-Quiz_Question3Tooltip')}
          </Text>
        </ExpandedText>
      </View>
      <View style={styles.sliderItemBody}>
        <View>
          <RadioButtons
            activeItem={finalValue}
            onSelectItem={handleOnSelectRadio}
            options={[
              {
                key: 'yes',
                label: getTranslation('Info-Abortion-CareNav-Quiz_Question3Option1'),
                value: 'yes',
              },
              {
                key: 'no',
                label: getTranslation('Info-Abortion-CareNav-Quiz_Question3Option2'),
                value: 'no',
              },
            ]}
          />
        </View>
      </View>
      <View style={styles.sliderItemFooter}>
        <Button disabled={!finalValue} onPress={handleNextClick}>
          <Text color={'white'}>{getTranslation('next').toUpperCase()}</Text>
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
    flex: 1,
  },
  sliderItemBody: {
    flex: 2,
  },
  sliderItemFooter: {
    marginBottom:0,
    // marginBottom: Platform.OS === 'android' ? 60 : 0,
    gap: 12,
    height: '15%',
  },
  paragraph: {
    marginLeft: 30,
    gap: 10,
  },
});

export default InitialFormQ3;
