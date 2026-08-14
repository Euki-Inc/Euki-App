import * as T from '@/src/assets/images/svg/track';
import { BinaryIconGrid, type BinaryIconGridItem } from '@/src/components/track/BinaryIconGrid';
import { getTranslation } from '@/src/translations/getTranslation';
import {
  BARRIER_AND_DAILY_METHOD_KEYS,
  BARRIER_ICONS,
  BARRIER_LABELS,
  CONTRACEPTION_LONG_TERM_LABELS,
  CONTRACEPTION_PILL_LABELS,
} from '@/src/types/TrackIconTypes';
import type {
  BarrierAndDailyMethodKey,
  ContraceptionPatchStatus,
  IUDStatus,
  PillStatus,
} from '@/src/types/calendarItemTypes';
import type { TrackFormDraft } from '@/src/utils/calendarDayFormUtils';
import React, { useMemo } from 'react';
import { View } from 'react-native';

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
        label: getTranslation(CONTRACEPTION_PILL_LABELS.taken),
        selected: contraception.pill === 'taken',
      },
      {
        key: 'not taken',
        Icon: T.PillMissedIcon,
        label: getTranslation(CONTRACEPTION_PILL_LABELS['not taken']),
        selected: contraception.pill === 'not taken',
      },
      {
        key: 'double',
        Icon: T.PillDoubleIcon,
        label: getTranslation(CONTRACEPTION_PILL_LABELS.double),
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
        label: getTranslation(BARRIER_LABELS[key]),
        selected: contraception.dailyOther[key],
      })),
    [contraception.dailyOther],
  );

  /** Each long-term method on its own row (design: IUD / Implant / Patch / Ring / Shot). */
  const longTermRows = useMemo<BinaryIconGridItem[][]>(
    () => [
      [
        {
          key: 'iud-new',
          Icon: T.IUDNewIcon,
          label: getTranslation(CONTRACEPTION_LONG_TERM_LABELS['iud-new']),
          selected: contraception.iud === 'new',
        },
        {
          key: 'iud-checked',
          Icon: T.IUDCheckedStringsIcon,
          label: getTranslation(CONTRACEPTION_LONG_TERM_LABELS['iud-checked']),
          selected: contraception.iud === 'checked',
        },
        {
          key: 'iud-removed',
          Icon: T.IUDRemovedIcon,
          label: getTranslation(CONTRACEPTION_LONG_TERM_LABELS['iud-removed']),
          selected: contraception.iud === 'removed',
        },
      ],
      [
        {
          key: 'implant-new',
          Icon: T.ImplantNewIcon,
          label: getTranslation(CONTRACEPTION_LONG_TERM_LABELS['implant-new']),
          selected: contraception.implant === 'new',
        },
        {
          key: 'implant-removed',
          Icon: T.ImplantRemovedIcon,
          label: getTranslation(CONTRACEPTION_LONG_TERM_LABELS['implant-removed']),
          selected: contraception.implant === 'removed',
        },
      ],
      [
        {
          key: 'patch-new',
          Icon: T.PatchNewIcon,
          label: getTranslation(CONTRACEPTION_LONG_TERM_LABELS['patch-new']),
          selected: contraception.patch === 'new',
        },
        {
          key: 'patch-removed',
          Icon: T.PatchRemovedIcon,
          label: getTranslation(CONTRACEPTION_LONG_TERM_LABELS['patch-removed']),
          selected: contraception.patch === 'removed',
        },
      ],
      [
        {
          key: 'ring-removed',
          Icon: T.RingRemovedIcon,
          label: getTranslation(CONTRACEPTION_LONG_TERM_LABELS['ring-removed']),
          selected: contraception.ring === 'removed',
        },
        {
          key: 'ring-new',
          Icon: T.RingNewIcon,
          label: getTranslation(CONTRACEPTION_LONG_TERM_LABELS['ring-new']),
          selected: contraception.ring === 'new',
        },
      ],
      [
        {
          key: 'shot',
          Icon: T.ShotIcon,
          label: getTranslation(CONTRACEPTION_LONG_TERM_LABELS.shot),
          selected: contraception.shot,
        },
      ],
    ],
    [
      contraception.iud,
      contraception.implant,
      contraception.patch,
      contraception.ring,
      contraception.shot,
    ],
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
      <BinaryIconGrid items={pillItems} onToggle={handlePillToggle} />

      <BinaryIconGrid
        items={barrierItems}
        onToggle={(k) => onToggleBarrier(k as BarrierAndDailyMethodKey)}
      />

      <BinaryIconGrid rows={longTermRows} onToggle={handleLongTermToggle} />
    </View>
  );
};
