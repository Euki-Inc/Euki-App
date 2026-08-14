import * as T from '@/src/assets/images/svg/track';
import { BinaryIconGrid, type BinaryIconGridItem } from '@/src/components/track/BinaryIconGrid';
import {
  CountableIconGrid,
  type CountableIconGridItem,
} from '@/src/components/track/CountableIconGrid';
import { Icon } from '@/src/components/Icons';
import { lightColors } from '@/src/theme/colors';
import { getTranslation } from '@/src/translations/getTranslation';
import {
  BLEEDING_CLOT_LABELS,
  BLEEDING_PRODUCT_ICONS,
  BLEEDING_PRODUCT_KEYS,
  BLEEDING_PRODUCT_LABELS,
  BLEEDING_SECTION_LABELS,
  BLEEDING_SIZE_ICONS,
  BLEEDING_SIZE_LABELS,
} from '@/src/types/TrackIconTypes';
import type { BleedingProductKey, BleedingSize } from '@/src/types/calendarItemTypes';
import {
  hasBleedingFlowOrClots,
  type TrackFormDraft,
} from '@/src/utils/calendarDayFormUtils';
import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const BLEEDING_FLOW_SIZES = ['spotting', 'light', 'medium'] as const;

export type BleedingContentProps = {
  bleeding: TrackFormDraft['bleeding'];
  /** Persisted "Period bleeding" / include-in-cycle flag. */
  isPeriodBleeding: boolean;
  /** From AsyncStorage `isTrackPeriodOn`. When false, checkbox is empty + disabled. */
  isTrackPeriodOn: boolean;
  onPeriodBleedingChange: (checked: boolean) => void;
  onSizeChange: (size: BleedingSize) => void;
  onIncrementBloodClot: (type: 'small' | 'large') => void;
  onDecrementBloodClot: (type: 'small' | 'large') => void;
  onIncrementProduct: (key: BleedingProductKey) => void;
  onDecrementProduct: (key: BleedingProductKey) => void;
};

export const BleedingContent = ({
  bleeding,
  isPeriodBleeding,
  isTrackPeriodOn,
  onPeriodBleedingChange,
  onSizeChange,
  onIncrementBloodClot,
  onDecrementBloodClot,
  onIncrementProduct,
  onDecrementProduct,
}: BleedingContentProps) => {
  const showPeriodBleedingCheckbox = hasBleedingFlowOrClots(bleeding);
  const checkboxDisabled = !isTrackPeriodOn;
  const checkboxChecked = isTrackPeriodOn && isPeriodBleeding;

  const flowSizeItems = useMemo<BinaryIconGridItem[]>(
    () =>
      BLEEDING_FLOW_SIZES.map((size) => ({
        key: size,
        Icon: BLEEDING_SIZE_ICONS[size],
        label: getTranslation(BLEEDING_SIZE_LABELS[size]),
        selected: bleeding.size === size,
      })),
    [bleeding.size],
  );

  /** Heavy shares a row with small/large clots (design 2×3 grid). */
  const heavySizeItem = useMemo<BinaryIconGridItem>(
    () => ({
      key: 'heavy',
      Icon: BLEEDING_SIZE_ICONS.heavy,
      label: getTranslation(BLEEDING_SIZE_LABELS.heavy),
      selected: bleeding.size === 'heavy',
    }),
    [bleeding.size],
  );

  const clotItems = useMemo<CountableIconGridItem[]>(
    () => [
      {
        key: 'small',
        Icon: T.SmallClotsIcon,
        label: getTranslation(BLEEDING_CLOT_LABELS.small),
        count: bleeding.bloodClots.small,
      },
      {
        key: 'large',
        Icon: T.BigClotsIcon,
        label: getTranslation(BLEEDING_CLOT_LABELS.large),
        count: bleeding.bloodClots.large,
      },
    ],
    [bleeding.bloodClots],
  );

  const productItems = useMemo<CountableIconGridItem[]>(
    () =>
      BLEEDING_PRODUCT_KEYS.map((key) => ({
        key,
        Icon: BLEEDING_PRODUCT_ICONS[key],
        label: getTranslation(BLEEDING_PRODUCT_LABELS[key]),
        count: bleeding.productsUsed[key],
      })),
    [bleeding.productsUsed],
  );

  const handleSizeToggle = (key: string) => {
    const next = key as Exclude<BleedingSize, 'none'>;
    onSizeChange(bleeding.size === next ? 'none' : next);
  };

  return (
    <View>
      {showPeriodBleedingCheckbox ? (
        <Pressable
          style={[styles.checkboxRow, checkboxDisabled && styles.checkboxRowDisabled]}
          onPress={() => {
            if (checkboxDisabled) return;
            onPeriodBleedingChange(!checkboxChecked);
          }}
          disabled={checkboxDisabled}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: checkboxChecked, disabled: checkboxDisabled }}
          accessibilityLabel={getTranslation('Track-Bleeding_IncludeInCycleCheckbox')}>
          <View
            style={[
              styles.checkbox,
              checkboxChecked && styles.checkboxChecked,
              checkboxDisabled && styles.checkboxDisabled,
            ]}>
            {checkboxChecked ? (
              <Icon name="checkmark" size={14} color={lightColors.white} />
            ) : null}
          </View>
          <Text
            style={[
              styles.checkboxLabel,
              checkboxDisabled && styles.checkboxLabelDisabled,
            ]}>
            {getTranslation('Track-Bleeding_IncludeInCycleCheckbox')}
          </Text>
        </Pressable>
      ) : null}

      <BinaryIconGrid items={flowSizeItems} onToggle={handleSizeToggle} />

      {/* Row: Heavy flow | Small clots | Big/Large clots */}
      <CountableIconGrid
        binaryItems={[heavySizeItem]}
        onBinaryToggle={handleSizeToggle}
        items={clotItems}
        onIncrement={(k) => onIncrementBloodClot(k as 'small' | 'large')}
        onDecrement={(k) => onDecrementBloodClot(k as 'small' | 'large')}
      />

      <Text style={styles.sectionLabel}>
        {getTranslation(BLEEDING_SECTION_LABELS.productsUsed)}
      </Text>
      <CountableIconGrid
        items={productItems}
        onIncrement={(k) => onIncrementProduct(k as BleedingProductKey)}
        onDecrement={(k) => onDecrementProduct(k as BleedingProductKey)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4,
    paddingBottom: 4,
    gap: 10,
  },
  checkboxRowDisabled: {
    opacity: 0.55,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: lightColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: lightColors.primary,
  },
  checkboxDisabled: {
    borderColor: lightColors.primaryDisabled,
    backgroundColor: lightColors.white,
  },
  checkboxLabel: {
    color: lightColors.black,
    fontSize: 16,
    fontWeight: '400',
  },
  checkboxLabelDisabled: {
    color: lightColors.disabledColor,
  },
  sectionLabel: {
    marginTop: 12,
    marginBottom: 2,
    color: lightColors.primaryDarker,
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});
