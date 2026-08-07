import { BinaryIconGrid, type BinaryIconGridItem } from '@/src/components/track/BinaryIconGrid';
import {
  BODY_ICONS,
  BODY_LABELS,
  BODY_SYMPTOM_TRACK_KEYS,
  EMOTION_ICONS,
  EMOTION_KEYS,
  EMOTION_LABELS,
} from '@/src/types/TrackIconTypes';
import type {
  BodySymptomCounts,
  BodySymptomKey,
  EmotionCounts,
  EmotionKey,
} from '@/src/types/calendarItemTypes';
import React, { useMemo } from 'react';

export type BinaryIconContentProps =
  | {
      variant: 'emotions';
      counts: EmotionCounts;
      onToggle: (key: EmotionKey) => void;
    }
  | {
      variant: 'body';
      counts: BodySymptomCounts;
      onToggle: (key: BodySymptomKey) => void;
      /** Called when the user taps the basalTemperature icon. */
      onOpenBasalInput: () => void;
    };

export const BinaryIconContent = (props: BinaryIconContentProps) => {
  const items = useMemo<BinaryIconGridItem[]>(() => {
    if (props.variant === 'emotions') {
      return EMOTION_KEYS.map((key) => ({
        key,
        Icon: EMOTION_ICONS[key],
        label: EMOTION_LABELS[key],
        selected: props.counts[key],
      }));
    }
    return BODY_SYMPTOM_TRACK_KEYS.map((key) => {
      const val = props.counts[key as BodySymptomKey];
      const isBasalTemperature = key === 'basalTemperature';
      return {
        key,
        Icon: BODY_ICONS[key],
        label: BODY_LABELS[key],
        selected: isBasalTemperature ? typeof val === 'number' && val > 0 : (val as boolean),
        number: isBasalTemperature && typeof val === 'number' && val > 0 ? val : undefined,
      };
    });
  }, [props.variant, props.counts]);

  const handleToggle = (key: string) => {
    if (props.variant === 'emotions') {
      props.onToggle(key as EmotionKey);
      return;
    }
    if (key === 'basalTemperature') {
      props.onOpenBasalInput();
      return;
    }
    props.onToggle(key as BodySymptomKey);
  };

  return <BinaryIconGrid items={items} onToggle={handleToggle} />;
};
