import { ToggleOffIcon } from '@/src/assets/images/svg/ToggleOffIcon';
import { ToggleOnIcon } from '@/src/assets/images/svg/ToggleOnIcon';
import { Text } from '@/src/components/CustomText';
import { DropdownComponent, type DropdownSchema } from '@/src/components/Dropdown';
import { HeaderLayout } from '@/src/components/layout/HeaderLayout';
import CustomPopup from '@/src/components/more/CustomPopup';
import { recalculateInsights } from '@/src/services/insightsCalculator';
import {
  deleteAllCalendarData,
  deleteCalendarDaysBefore,
} from '@/src/storage/calendarQueries';
import {
  DELETION_PERIOD_OPTIONS,
  getAutoDeletionPeriod,
  getDeletionPeriodLabel,
  isShorterPeriod,
  periodToCutoffDate,
  removeAutoDeletionPeriod,
  setAutoDeletionPeriod,
  type DeletionPeriod,
} from '@/src/storage/dataDeletionStorage';
import { clearInsightsMetrics } from '@/src/storage/insightsMetricsStorage';
import { LEGACY_MIGRATION_COMPLETE_KEY } from '@/src/storage/findNativeDataFiles';
import { notifyOnboardingRequired } from '@/src/storage/onboardingStorage';
import { removePinCode } from '@/src/storage/pinStorage';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import { spacing } from '@/src/theme/spacing';
import { getTranslation } from '@/src/translations/getTranslation';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextStyle, View } from 'react-native';

const DataDeletionScreen = () => {
  const [autoDeleteEnabled, setAutoDeleteEnabled] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState<DeletionPeriod>('1 year');
  const [turnOnPopupVisible, setTurnOnPopupVisible] = useState(false);
  const [changePopupVisible, setChangePopupVisible] = useState(false);
  const [deleteAllPopupVisible, setDeleteAllPopupVisible] = useState(false);
  const [pendingPeriod, setPendingPeriod] = useState<DeletionPeriod>('1 year');

  const periodDropdownOptions: DropdownSchema[] = DELETION_PERIOD_OPTIONS.map((p) => ({
    label: getDeletionPeriodLabel(p),
    value: p,
  }));

  useFocusEffect(
    useCallback(() => {
      (async () => {
        const period = await getAutoDeletionPeriod();
        if (period) {
          setAutoDeleteEnabled(true);
          setSelectedPeriod(period);
        } else {
          setAutoDeleteEnabled(false);
          setSelectedPeriod('1 year');
        }
      })();
    }, []),
  );

  // ── Toggle auto-delete ──
  const handleToggle = useCallback(
    (value: boolean) => {
      if (value) {
        setPendingPeriod(selectedPeriod);
        setTurnOnPopupVisible(true);
      } else {
        setAutoDeleteEnabled(false);
        void removeAutoDeletionPeriod();
      }
    },
    [selectedPeriod],
  );

  const handleTurnOnConfirm = useCallback(async () => {
    setTurnOnPopupVisible(false);
    setAutoDeleteEnabled(true);
    setSelectedPeriod(pendingPeriod);
    await setAutoDeletionPeriod(pendingPeriod);
    const cutoff = periodToCutoffDate(pendingPeriod);
    await deleteCalendarDaysBefore(cutoff);
    await recalculateInsights();
  }, [pendingPeriod]);

  const handleTurnOnCancel = useCallback(() => {
    setTurnOnPopupVisible(false);
  }, []);

  // ── Change period ──
  const handlePeriodChange = useCallback(
    (item: DropdownSchema) => {
      const newPeriod = item.value as DeletionPeriod;
      if (isShorterPeriod(selectedPeriod, newPeriod)) {
        setPendingPeriod(newPeriod);
        setChangePopupVisible(true);
      } else {
        setSelectedPeriod(newPeriod);
        void setAutoDeletionPeriod(newPeriod);
      }
    },
    [selectedPeriod],
  );

  const handleChangeConfirm = useCallback(async () => {
    setChangePopupVisible(false);
    setSelectedPeriod(pendingPeriod);
    await setAutoDeletionPeriod(pendingPeriod);
    const cutoff = periodToCutoffDate(pendingPeriod);
    await deleteCalendarDaysBefore(cutoff);
    await recalculateInsights();
  }, [pendingPeriod]);

  const handleChangeCancel = useCallback(() => {
    setChangePopupVisible(false);
  }, []);

  // ── Delete all data ──
  const handleDeleteAll = useCallback(async () => {
    setDeleteAllPopupVisible(false);
    await deleteAllCalendarData();
    await clearInsightsMetrics();
    await removePinCode();
    await AsyncStorage.clear();
    // Keep migration complete so relaunch does not re-import the old native PIN.
    await AsyncStorage.setItem(LEGACY_MIGRATION_COMPLETE_KEY, 'true');
    // AsyncStorage.clear() removes agreedToToS / path / step; notify root to show Path A.
    notifyOnboardingRequired();
  }, []);

  const currentDefault = periodDropdownOptions.find(
    (o) => o.value === selectedPeriod,
  );

  return (
    <HeaderLayout title={getTranslation('More-Settings-DataDeletion_Header')} backButton>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Auto-delete section */}
        <View style={styles.toggleRow}>
          <Text style={styles.toggleLabel}>{getTranslation('More-Settings-DataDeletion_Recurring')}</Text>
          <Pressable
            onPress={() => handleToggle(!autoDeleteEnabled)}
            accessibilityRole="switch"
            accessibilityState={{ checked: autoDeleteEnabled }}
            hitSlop={spacing.sm}
          >
            {autoDeleteEnabled ? <ToggleOnIcon /> : <ToggleOffIcon />}
          </Pressable>
        </View>
        <Text style={styles.description}>
          {getTranslation('More-Settings-DataDeletion_RecurringDescription.42')}
        </Text>

        {autoDeleteEnabled ? (
          <View style={styles.dropdownContainer}>
            <DropdownComponent
              options={periodDropdownOptions}
              defaultValue={currentDefault}
              onChange={handlePeriodChange}
            />
          </View>
        ) : null}

        <View style={styles.divider} />

        {/* Delete all data section */}
        <Text style={styles.sectionTitle}>{getTranslation('More-Settings-DataDeletion_Now')}</Text>
        <Text style={styles.description}>
          {getTranslation('More-Settings-DataDeletion_NowDescription')}
        </Text>
        <Pressable
          onPress={() => setDeleteAllPopupVisible(true)}
          accessibilityRole="button"
          style={styles.deleteLinkPressable}
        >
          <Text style={styles.deleteLink}>
            {getTranslation('More-Settings-DataDeletion_NowButton')}
          </Text>
        </Pressable>

        <View style={styles.divider} />
      </ScrollView>

      {/* Turn on auto-delete popup */}
      <CustomPopup
        visible={turnOnPopupVisible}
        title={getTranslation('More-Settings-DataDeletion-AutoDelete_TurnOnTitle')}
        body={getTranslation('More-Settings-DataDeletion-AutoDelete_ConfirmBody', {
          period: getDeletionPeriodLabel(pendingPeriod),
        })}
        buttons={[
          { label: getTranslation('Global_Cancel'), onPress: handleTurnOnCancel },
          {
            label: getTranslation('More-Settings-DataDeletion-AutoDelete_TurnOnButton'),
            onPress: handleTurnOnConfirm,
            bold: true,
          },
        ]}
      />

      {/* Change auto-delete popup */}
      <CustomPopup
        visible={changePopupVisible}
        title={getTranslation('More-Settings-DataDeletion-AutoDelete_ChangeTitle')}
        body={getTranslation('More-Settings-DataDeletion-AutoDelete_ConfirmBody', {
          period: getDeletionPeriodLabel(pendingPeriod),
        })}
        buttons={[
          { label: getTranslation('Global_Cancel'), onPress: handleChangeCancel },
          {
            label: getTranslation('More-Settings-DataDeletion-AutoDelete_UpdateButton'),
            onPress: handleChangeConfirm,
            bold: true,
          },
        ]}
      />

      {/* Delete all data popup */}
      <CustomPopup
        visible={deleteAllPopupVisible}
        title={getTranslation('More-Settings-DataDeletion_Alert-Header')}
        body={getTranslation('More-Settings-DataDeletion_Alert-Body')}
        buttons={[
          { label: getTranslation('Global_Cancel'), onPress: () => setDeleteAllPopupVisible(false) },
          {
            label: getTranslation('Global-Keypad_DeleteLabel'),
            onPress: handleDeleteAll,
            bold: true,
          },
        ]}
      />
    </HeaderLayout>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing['4xl'],
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.lg,
  },
  toggleLabel: {
    fontSize: fontSize.lg,
    lineHeight: lineHeight.md,
    fontFamily: fontFamily.semibold,
    fontWeight: fontWeight.medium as TextStyle['fontWeight'],
    color: lightColors.black,
    flex: 1,
    marginRight: spacing.md,
  },
  description: {
    fontSize: fontSize.sm,
    fontFamily: fontFamily.regular,
    color: lightColors.black,
    lineHeight: lineHeight.sm,
    marginBottom: spacing.md,
  },
  dropdownContainer: {
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: lightColors.gray,
    marginVertical: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.md,
    fontFamily: fontFamily.semibold,
    fontWeight: fontWeight.semibold as TextStyle['fontWeight'],
    color: lightColors.black,
    marginBottom: spacing.sm,
  },
  deleteLinkPressable: {
    alignSelf: 'center',
    marginTop: spacing.xs,
  },
  deleteLink: {
    fontSize: fontSize.md,
    fontFamily: fontFamily.semibold,
    fontWeight: fontWeight.semibold as TextStyle['fontWeight'],
    fontStyle: 'normal',
    lineHeight: lineHeight.sm,
    color: lightColors.primary,
    textAlign: 'center',
    textDecorationLine: 'none',
  },
});


export default DataDeletionScreen;
