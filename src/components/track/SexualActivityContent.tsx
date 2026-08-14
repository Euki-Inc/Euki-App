import * as T from '@/src/assets/images/svg/track';
import {
  CountableIconGrid,
  type CountableIconGridItem,
} from '@/src/components/track/CountableIconGrid';
import { lightColors } from '@/src/theme/colors';
import { getTranslation } from '@/src/translations/getTranslation';
import {
  SEXUAL_ACTIVITY_SECTION_LABELS,
  SEXUAL_OTHER_DISPLAY_ORDER,
  SEXUAL_OTHER_ICONS,
  SEXUAL_OTHER_LABELS,
  SEXUAL_PROTECTION_LABELS,
} from '@/src/types/TrackIconTypes';
import type { SexualActivityOtherKey } from '@/src/types/calendarItemTypes';
import type { TrackFormDraft } from '@/src/utils/calendarDayFormUtils';
import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export type SexualActivityContentProps = {
  sexualActivity: TrackFormDraft['sexualActivity'];
  onIncrementOther: (key: SexualActivityOtherKey) => void;
  onDecrementOther: (key: SexualActivityOtherKey) => void;
  onIncrementPregnancy: (type: 'protected' | 'unprotected') => void;
  onDecrementPregnancy: (type: 'protected' | 'unprotected') => void;
  onIncrementSti: (type: 'protected' | 'unprotected') => void;
  onDecrementSti: (type: 'protected' | 'unprotected') => void;
};

export const SexualActivityContent = ({
  sexualActivity,
  onIncrementOther,
  onDecrementOther,
  onIncrementPregnancy,
  onDecrementPregnancy,
  onIncrementSti,
  onDecrementSti,
}: SexualActivityContentProps) => {
  const activityItems = useMemo<CountableIconGridItem[]>(
    () =>
      SEXUAL_OTHER_DISPLAY_ORDER.map((key) => ({
        key,
        Icon: SEXUAL_OTHER_ICONS[key],
        label: getTranslation(SEXUAL_OTHER_LABELS[key]),
        count: sexualActivity.other[key],
      })),
    [sexualActivity.other],
  );

  const pregnancyItems = useMemo<CountableIconGridItem[]>(
    () => [
      {
        key: 'protected',
        Icon: T.PregnancyProtectionIcon,
        label: getTranslation(SEXUAL_PROTECTION_LABELS.pregnancyProtected),
        count: sexualActivity.pregnancyProtection.protected,
      },
      {
        key: 'unprotected',
        Icon: T.PregnancyProtectionIcon,
        label: getTranslation(SEXUAL_PROTECTION_LABELS.pregnancyUnprotected),
        count: sexualActivity.pregnancyProtection.unprotected,
      },
    ],
    [sexualActivity.pregnancyProtection],
  );

  const stiItems = useMemo<CountableIconGridItem[]>(
    () => [
      {
        key: 'protected',
        Icon: T.STIProtectionIcon,
        label: getTranslation(SEXUAL_PROTECTION_LABELS.stiProtected),
        count: sexualActivity.stiProtection.protected,
      },
      {
        key: 'unprotected',
        Icon: T.NoSTIProtectionIcon,
        label: getTranslation(SEXUAL_PROTECTION_LABELS.stiUnprotected),
        count: sexualActivity.stiProtection.unprotected,
      },
    ],
    [sexualActivity.stiProtection],
  );

  return (
    <View>
      <Text style={styles.sectionLabel}>
        {getTranslation(SEXUAL_ACTIVITY_SECTION_LABELS.sex)}
      </Text>
      <CountableIconGrid
        items={activityItems}
        onIncrement={(k) => onIncrementOther(k as SexualActivityOtherKey)}
        onDecrement={(k) => onDecrementOther(k as SexualActivityOtherKey)}
      />

      <Text style={styles.sectionLabel}>
        {getTranslation(SEXUAL_ACTIVITY_SECTION_LABELS.protection)}
      </Text>
      <CountableIconGrid
        items={stiItems}
        onIncrement={(k) => onIncrementSti(k as 'protected' | 'unprotected')}
        onDecrement={(k) => onDecrementSti(k as 'protected' | 'unprotected')}
      />
      <CountableIconGrid
        items={pregnancyItems}
        onIncrement={(k) => onIncrementPregnancy(k as 'protected' | 'unprotected')}
        onDecrement={(k) => onDecrementPregnancy(k as 'protected' | 'unprotected')}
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
