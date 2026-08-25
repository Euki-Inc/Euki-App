import { lightColors } from '@/src/theme/colors';
import { Slider, SliderProps } from '@miblanchard/react-native-slider';
import { StyleSheet } from 'react-native';

type SliderButtonProps = Partial<SliderProps> & {
  animationType?: SliderProps['animationType'];
};

const SliderButton = (props: SliderButtonProps) => {
  const { animationType = 'spring', ...rest } = props;
  return <Slider animationType={animationType} {...styles} {...rest} />;
};

const styles = StyleSheet.create({
  trackStyle: {
    backgroundColor: lightColors.primary,
  },
  minimumTrackStyle: {
    backgroundColor: lightColors.primary,
  },
  thumbStyle: {
    backgroundColor: lightColors.primary,
  },
});

export { SliderButton };
