import * as T from '@/src/assets/images/svg/track';
import { BinaryIconGrid, type BinaryIconGridItem } from '@/src/components/track/BinaryIconGrid';
import { lightColors } from '@/src/theme/colors';
import {
  BARRIER_AND_DAILY_METHOD_KEYS,
  BARRIER_ICONS,
  BARRIER_LABELS,
} from '@/src/types/TrackIconTypes';
import type {
  BarrierAndDailyMethodKey,
  ContraceptionPatchStatus,
  IUDStatus,
  PillStatus,
} from '@/src/types/calendarItemTypes';
import type { TrackFormDraft } from '@/src/utils/calendarDayFormUtils';
import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

export type ContraceptionContentProps = {
  contraception: TrackFormDraft['contraception'];
  onSetPill: (pill: PillStatus | undefined) => void;
  onToggleBarrier: (key: BarrierAndDailyMethodKey) => void;
  onSetIud: (iud: IUDStatus | undefined) => void;
  onSetImplant: (implant: ContraceptionPatchStatus | undefined) => void;
  onSetPatch: (patch: ContraceptionPatchStatus | undefined) => void;
  onSetRing: (ring: ContraceptionPatchStatus | undefined) => void;
  onSetShot: (shot: boolean) => void;
};

export const ContraceptionContent = ({
  contraception,
  onSetPill,
  onToggleBarrier,
  onSetIud,
  onSetImplant,
  onSetPatch,
  onSetRing,
  onSetShot,
}: ContraceptionContentProps) => {
  const pillItems = useMemo<BinaryIconGridItem[]>(
    () => [
      {
        key: 'taken',
        Icon: T.PillTookIcon,
        label: 'Pill taken',
        selected: contraception.pill === 'taken',
      },
      {
        key: 'not taken',
        Icon: T.PillMissedIcon,
        label: 'Pill not taken',
        selected: contraception.pill === 'not taken',
      },
      {
        key: 'double',
        Icon: T.PillDoubleIcon,
        label: 'Pill double',
        selected: contraception.pill === 'double',
      },
    ],
    [contraception.pill],
  );

  const barrierItems = useMemo<BinaryIconGridItem[]>(
    () =>
      BARRIER_AND_DAILY_METHOD_KEYS.map((key) => ({
        key,
        Icon: BARRIER_ICONS[key],
        label: BARRIER_LABELS[key],
        selected: contraception.dailyOther[key],
      })),
    [contraception.dailyOther],
  );

  /** IUD (3 states) + Implant / Patch / Ring (2 states each) + Shot (1) in one grid. */
  const longTermItems = useMemo<BinaryIconGridItem[]>(
    () => [
      { key: 'iud-new', Icon: T.IUDNewIcon, label: 'IUD new', selected: contraception.iud === 'new' },
      { key: 'iud-checked', Icon: T.IUDCheckedStringsIcon, label: 'IUD checked', selected: contraception.iud === 'checked' },
      { key: 'iud-removed', Icon: T.IUDRemovedIcon, label: 'IUD removed', selected: contraception.iud === 'removed' },
      { key: 'implant-new', Icon: T.ImplantNewIcon, label: 'Implant new', selected: contraception.implant === 'new' },
      { key: 'implant-removed', Icon: T.ImplantRemovedIcon, label: 'Implant removed', selected: contraception.implant === 'removed' },
      { key: 'patch-new', Icon: T.PatchNewIcon, label: 'Patch new', selected: contraception.patch === 'new' },
      { key: 'patch-removed', Icon: T.PatchRemovedIcon, label: 'Patch removed', selected: contraception.patch === 'removed' },
      { key: 'ring-new', Icon: T.RingNewIcon, label: 'Ring new', selected: contraception.ring === 'new' },
      { key: 'ring-removed', Icon: T.RingRemovedIcon, label: 'Ring removed', selected: contraception.ring === 'removed' },
      { key: 'shot', Icon: T.ShotIcon, label: 'Shot', selected: contraception.shot },
    ],
    [contraception.iud, contraception.implant, contraception.patch, contraception.ring, contraception.shot],
  );

  const handlePillToggle = (key: string) => {
    const next = key as PillStatus;
    onSetPill(contraception.pill === next ? undefined : next);
  };

  const handleLongTermToggle = (key: string) => {
    if (key.startsWith('iud-')) {
      const status = key.slice(4) as IUDStatus;
      onSetIud(contraception.iud === status ? undefined : status);
    } else if (key.startsWith('implant-')) {
      const status = key.slice(8) as ContraceptionPatchStatus;
      onSetImplant(contraception.implant === status ? undefined : status);
    } else if (key.startsWith('patch-')) {
      const status = key.slice(6) as ContraceptionPatchStatus;
      onSetPatch(contraception.patch === status ? undefined : status);
    } else if (key.startsWith('ring-')) {
      const status = key.slice(5) as ContraceptionPatchStatus;
      onSetRing(contraception.ring === status ? undefined : status);
    } else if (key === 'shot') {
      onSetShot(!contraception.shot);
    }
  };

  return (
    <View>
      {/* <Text style={styles.sectionLabel}>Pill</Text> */}
      <BinaryIconGrid items={pillItems} onToggle={handlePillToggle} />

      {/* <Text style={styles.sectionLabel}>Barrier methods</Text> */}
      <BinaryIconGrid
        items={barrierItems}
        onToggle={(k) => onToggleBarrier(k as BarrierAndDailyMethodKey)}
      />

      {/* <Text style={styles.sectionLabel}>Long-term methods</Text> */}
      <BinaryIconGrid items={longTermItems} onToggle={handleLongTermToggle} />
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
