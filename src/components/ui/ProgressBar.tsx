import Colors from '@/src/components/styles/colors';
import { FC, useEffect, useMemo } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';

type ProgressBarProps = {
  progress: number;
  containerStyle?: ViewStyle;
  barStyle?: ViewStyle;
};

export const ProgressBar: FC<ProgressBarProps> = ({
  progress,
  containerStyle,
  barStyle,
}) => {

  useEffect(() => {
    console.log('progress', progress);
  });

  const width = useMemo(() => {
    if (progress > 100) {
      return 100;
    }

    if (progress < 0) {
      return 0;
    }

    return progress;
  }, [progress]);

  return (
    <View>
      <View style={[style.container, containerStyle]}>
        <View style={[style.bar, barStyle, { width: `${width}%` }]} />
      </View>
    </View>
  );
};

const style = StyleSheet.create({
  container: {
    borderRadius: 100,
    height: 8,
    width: '100%',
    backgroundColor: `${Colors.light.primary}33`,
  },
  bar: {
    height: 8,
    borderRadius: 100,
    backgroundColor: `${Colors.light.primary}75`,
  },
});
