import { lightColors } from '@/src/theme/colors';
import { formatAppointmentDateTime } from '@/src/utils/datesHelper';
import { Pressable, StyleSheet, View, type ViewProps } from 'react-native';
import { Text } from './CustomText';

export type AppointmentCardProps = ViewProps & {
  title: string;
  /** ISO 8601 UTC, e.g. `2026-04-14T15:00:00.000Z` */
  dateTime: string;
  onPress?: () => void;
};

export const AppointmentCard = ({
  title,
  dateTime,
  onPress,
  style,
  ...rest
}: AppointmentCardProps) => {
  const formattedDateTime = formatAppointmentDateTime(dateTime);

  const content = (
    <>
      <View style={styles.row}>
        <Text style={styles.title} color={lightColors.black}>
          {title}
        </Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.dateTime} color={lightColors.black}>
          {formattedDateTime}
        </Text>
      </View>
    </>
  );

  if (onPress) {
    return (
      <Pressable
        style={[styles.container, style]}
        onPress={onPress}
        accessibilityRole="button"
        {...rest}
      >
        {content}
      </Pressable>
    );
  }

  return (
    <View style={[styles.container, style]} {...rest}>
      {content}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignSelf: 'stretch',
    marginTop: 24,
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: lightColors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: lightColors.primaryLighter,
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  row: {
    alignSelf: 'stretch',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 30,
  },
  dateTime: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
  },
});

export default AppointmentCard;
