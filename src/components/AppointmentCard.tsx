import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontWeight } from '@/src/theme/fonts';
import { getTranslation } from '@/src/translations/getTranslation';
import { formatAppointmentDateTime } from '@/src/utils/datesHelper';
import { Pressable, StyleSheet, View, type TextStyle, type ViewProps } from 'react-native';
import { Text } from './CustomText';

export type AppointmentCardProps = ViewProps & {
  title: string;
  /** ISO 8601 UTC, e.g. `2026-04-14T15:00:00.000Z` */
  dateTime: string;
  onPress?: () => void;
  /** Renders the Appointments section header above the card. */
  showSectionTitle?: boolean;
};

export const AppointmentCard = ({
  title,
  dateTime,
  onPress,
  showSectionTitle = false,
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

  const card = onPress ? (
    <Pressable
      style={[styles.container, style]}
      onPress={onPress}
      accessibilityRole="button"
      {...rest}
    >
      {content}
    </Pressable>
  ) : (
    <View style={[styles.container, style]} {...rest}>
      {content}
    </View>
  );

  if (!showSectionTitle) {
    return card;
  }

  return (
    <View>
      <View style={styles.sectionTitleRow}>
        <View
          style={styles.titleMarker}
          accessibilityElementsHidden
          importantForAccessibility="no"
        >
          <View style={styles.titleDot} />
        </View>
        <Text style={styles.sectionTitle}>
          {getTranslation('Global-Appointments_PageHeader')}
        </Text>
      </View>
      {card}
    </View>
  );
};

const styles = StyleSheet.create({
  sectionTitleRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    marginTop: 16,
    paddingHorizontal: 16,
  },
  titleMarker: {
    width: 12,
    height: 24,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  titleDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: lightColors.black,
  },
  sectionTitle: {
    flexShrink: 1,
    color: lightColors.black,
    fontSize: 20,
    lineHeight: 24,
    fontWeight: fontWeight.semibold as TextStyle['fontWeight'],
    fontFamily: fontFamily.semibold,
  },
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
