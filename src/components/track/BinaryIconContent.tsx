import { BinaryIconGrid, type BinaryIconGridItem } from '@/src/components/track/BinaryIconGrid';
import { getTranslation } from '@/src/translations/getTranslation';
import {
  BODY_ICONS,
  BODY_LABELS,
  BODY_SYMPTOM_DISPLAY_ORDER,
  EMOTION_DISPLAY_ORDER,
  EMOTION_ICONS,
  EMOTION_LABELS,
} from '@/src/types/TrackIconTypes';
import type {
  BodySymptomBoolKey,
  BodySymptomCounts,
  BodySymptomKey,
  BodySymptomNumericKey,
  EmotionCounts,
  EmotionKey,
} from '@/src/types/calendarItemTypes';
import { BODY_SYMPTOM_NUMERIC_KEYS } from '@/src/types/calendarItemTypes';
import React, { useMemo } from 'react';

const isBodyNumericKey = (key: string): key is BodySymptomNumericKey =>
  (BODY_SYMPTOM_NUMERIC_KEYS as readonly string[]).includes(key);

export type BinaryIconContentProps =
  | {
      variant: 'emotions';
      counts: EmotionCounts;
      onToggle: (key: EmotionKey) => void;
    }
  | {
      variant: 'body';
      counts: BodySymptomCounts;
      onToggle: (key: BodySymptomBoolKey) => void;
      /** Called when the user taps a numeric body icon (basal temp / fever). */
      onOpenNumericInput: (key: BodySymptomNumericKey) => void;
    };

export const BinaryIconContent = (props: BinaryIconContentProps) => {
  const items = useMemo<BinaryIconGridItem[]>(() => {
    if (props.variant === 'emotions') {
      return EMOTION_DISPLAY_ORDER.map((key) => ({
        key,
        Icon: EMOTION_ICONS[key],
        label: getTranslation(EMOTION_LABELS[key]),
        selected: props.counts[key],
      }));
    }
    return BODY_SYMPTOM_DISPLAY_ORDER.map((key) => {
      const val = props.counts[key as BodySymptomKey];
      const isNumeric = isBodyNumericKey(key);
      const numericVal = isNumeric && typeof val === 'number' && val > 0 ? val : undefined;
      return {
        key,
        Icon: BODY_ICONS[key],
        label: getTranslation(BODY_LABELS[key]),
        selected: isNumeric ? numericVal !== undefined : Boolean(val),
        number: numericVal,
      };
    });
  }, [props.variant, props.counts]);

  const handleToggle = (key: string) => {
    if (props.variant === 'emotions') {
      props.onToggle(key as EmotionKey);
      return;
    }
    if (isBodyNumericKey(key)) {
      props.onOpenNumericInput(key);
      return;
    }
    props.onToggle(key as BodySymptomBoolKey);
  };

  return <BinaryIconGrid items={items} onToggle={handleToggle} />;
};
