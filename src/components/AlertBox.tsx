import { lightColors } from '@/src/theme/colors';
import { FC } from 'react';
import { StyleSheet, View, ViewProps } from 'react-native';
import { Text } from './CustomText';

export type AlertBoxProps = ViewProps & {
  title?: string;
  type?: 'warning' | 'success';
};

const AlertBox: FC<AlertBoxProps> = props => {
  const { style, title, type = 'warning', children, ...rest } = props;

  return (
    <View style={[style, styles[type], styles.container]} {...rest}>
      {title && <Text style={styles.title}>{title}</Text>}
      <View style={styles.content}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingLeft: 10,
    paddingVertical: 20,
  },
  warning: {
    backgroundColor: lightColors.warningYellowLight,
  },
  success: {
    backgroundColor: lightColors.successGreenLight,
  },
  title: {
    fontSize: 20,
    fontWeight: 400,
    textAlign: 'center',
  },
  content: {
    paddingTop: 5,
  },
});

export { AlertBox };
