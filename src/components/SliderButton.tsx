import Colors from '@/src/components/styles/colors';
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
    backgroundColor: Colors.light.primary,
  },
  minimumTrackStyle: {
    backgroundColor: Colors.light.primary,
  },
  thumbStyle: {
    backgroundColor: Colors.light.primary,
  },
});

export { SliderButton };
