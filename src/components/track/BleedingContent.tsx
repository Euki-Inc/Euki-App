import * as T from '@/src/assets/images/svg/track';
import { BinaryIconGrid, type BinaryIconGridItem } from '@/src/components/track/BinaryIconGrid';
import {
  CountableIconGrid,
  type CountableIconGridItem,
} from '@/src/components/track/CountableIconGrid';
import { lightColors } from '@/src/theme/colors';
import {
  BLEEDING_PRODUCT_ICONS,
  BLEEDING_PRODUCT_KEYS,
  BLEEDING_PRODUCT_LABELS,
  BLEEDING_SIZE_ICONS,
  BLEEDING_SIZE_LABELS,
} from '@/src/types/TrackIconTypes';
import type { BleedingProductKey, BleedingSize } from '@/src/types/calendarItemTypes';
import type { TrackFormDraft } from '@/src/utils/calendarDayFormUtils';
import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

const BLEEDING_SIZES: Exclude<BleedingSize, 'none'>[] = [
  'spotting',
  'light',
  'medium',
  'heavy',
];

export type BleedingContentProps = {
  bleeding: TrackFormDraft['bleeding'];
  onSizeChange: (size: BleedingSize) => void;
  onIncrementBloodClot: (type: 'small' | 'large') => void;
  onDecrementBloodClot: (type: 'small' | 'large') => void;
  onIncrementProduct: (key: BleedingProductKey) => void;
  onDecrementProduct: (key: BleedingProductKey) => void;
};

export const BleedingContent = ({
  bleeding,
  onSizeChange,
  onIncrementBloodClot,
  onDecrementBloodClot,
  onIncrementProduct,
  onDecrementProduct,
}: BleedingContentProps) => {
  const sizeItems = useMemo<BinaryIconGridItem[]>(
    () =>
      BLEEDING_SIZES.map((size) => ({
        key: size,
        Icon: BLEEDING_SIZE_ICONS[size],
        label: BLEEDING_SIZE_LABELS[size],
        selected: bleeding.size === size,
      })),
    [bleeding.size],
  );

  const clotItems = useMemo<CountableIconGridItem[]>(
    () => [
      {
        key: 'small',
        Icon: T.SmallClotsIcon,
        label: 'Small clots',
        count: bleeding.bloodClots.small,
      },
      {
        key: 'large',
        Icon: T.BigClotsIcon,
        label: 'Large clots',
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
        label: BLEEDING_PRODUCT_LABELS[key],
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
      {/* <Text style={styles.sectionLabel}>Flow</Text> */}
      <BinaryIconGrid items={sizeItems} onToggle={handleSizeToggle} />

      {/* <Text style={styles.sectionLabel}>Blood clots</Text> */}
      <CountableIconGrid
        items={clotItems}
        onIncrement={(k) => onIncrementBloodClot(k as 'small' | 'large')}
        onDecrement={(k) => onDecrementBloodClot(k as 'small' | 'large')}
      />

      <Text style={styles.sectionLabel}>Products used</Text>
      <CountableIconGrid
        items={productItems}
        onIncrement={(k) => onIncrementProduct(k as BleedingProductKey)}
        onDecrement={(k) => onDecrementProduct(k as BleedingProductKey)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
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
