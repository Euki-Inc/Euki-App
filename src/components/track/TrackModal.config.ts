import type { ExpandableAccordionTitle } from '@/src/components/accordion/ExpandableAccordion';
import type { TrackCategory } from '@/src/types/TrackIconTypes';

export type TrackModalAccordionConfig = {
  title: ExpandableAccordionTitle;
  category: TrackCategory;
  labelKey: string;
  tooltipKey?: string;
};

export const TRACK_MODAL_ACCORDION_CONFIG: TrackModalAccordionConfig[] = [
  {
    title: 'Bleeding',
    category: 'bleeding',
    labelKey: 'Track-Bleeding_CategoryLabel', // ASK CC and update translation files.
    tooltipKey: 'Track-Bleeding_Tooltip', // ASK CC and update translation files.
  },
  {
    title: 'Emotions',
    category: 'emotions',
    labelKey: 'Track-Emotions_CategoryLabel',
  },
  {
    title: 'Body',
    category: 'body',
    labelKey: 'Track-Body_CategoryLabel',
  },
  {
    title: 'Sexual Activity',
    category: 'sexualActivity',
    labelKey: 'Track-SexualActivity_CategoryLabel',
    tooltipKey: 'track.sexual_activity.tooltip', // ASK CC and update translation files.
  },
  {
    title: 'Contraception',
    category: 'contraception',
    labelKey: 'Track-Contraception_CategoryLabel',
  },
  {
    title: 'Tests',
    category: 'tests',
    labelKey: 'Track-Tests_CategoryLabel',
  },
  {
    title: 'Notes',
    category: 'note',
    labelKey: 'Track-Notes_CategoryLabel',
  },
];
