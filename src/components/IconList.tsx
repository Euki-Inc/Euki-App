import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontWeight } from '@/src/theme/fonts';
import { getTranslation } from '@/src/translations/getTranslation';
import type { CalendarDay } from '@/src/types/calendarItemTypes';
import React, { useMemo, useState } from 'react';
import { LayoutChangeEvent, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import * as T from '@/src/assets/images/svg/track';
import {
  BARRIER_DISPLAY_ORDER,
  BARRIER_ICONS,
  BARRIER_LABELS,
  BLEEDING_CLOT_LABELS,
  BLEEDING_PRODUCT_DISPLAY_ORDER,
  BLEEDING_PRODUCT_ICONS,
  BLEEDING_PRODUCT_LABELS,
  BLEEDING_SIZE_ICONS,
  BLEEDING_SIZE_LABELS,
  BODY_ICONS,
  BODY_LABELS,
  BODY_SYMPTOM_DISPLAY_ORDER,
  CONTRACEPTION_LONG_TERM_LABELS,
  CONTRACEPTION_PILL_LABELS,
  EMOTION_DISPLAY_ORDER,
  EMOTION_ICONS,
  EMOTION_LABELS,
  SEXUAL_OTHER_DISPLAY_ORDER,
  SEXUAL_OTHER_ICONS,
  SEXUAL_OTHER_LABELS,
  SEXUAL_PROTECTION_LABELS,
  TEST_RESULT_LABELS,
  type TrackIconComponent,
} from '@/src/types/TrackIconTypes';

type IconListEntry = {
  key: string;
  label: string;
  Icon: TrackIconComponent;
  number?: number;
  selected?: boolean;
};

/** Extra height reserved below each icon for the translated text label. */
const LABEL_AREA_H = 32;

/**
 * Clip height (in artboard Y) that clears the circular illustration / selected ring
 * and hides baked-in SVG wordmarks. Matches BinaryIconGrid.
 */
const ILLUSTRATION_CLIP_Y = 84;

/** Design-time track artboard width (108); actual slot scales down so 3 columns always fit. */
const SLOT_DESIGN_W = 108;
const GRID_COLUMNS = 3;

/** Vertical inset (~18pt at ~390pt ref). */
export const VIEWPORT_MARGIN_RATIO = 23 / 390;
export const VIEWPORT_MARGIN_MIN = 12;

/** Horizontal inset — smaller than vertical so the grid can use more width. */
const VIEWPORT_MARGIN_H_RATIO = 10 / 390;
const VIEWPORT_MARGIN_H_MIN = 8;

/** Gaps between icon columns/rows (~12pt at ~390pt ref), matching grid mockup. */
const GRID_GAP_RATIO = 12 / 390;
const GRID_GAP_MIN = 10;

function pushUnique(out: IconListEntry[], entry: IconListEntry) {
  if (!out.some((e) => e.key === entry.key)) {
    out.push(entry);
  }
}

export function calendarDayToIconEntries(day?: CalendarDay): IconListEntry[] {
  const out: IconListEntry[] = [];
  if (!day) {
    return out;
  }

  // Category order matches TrackModal: bleeding → emotions → body → sexual
  // activity → contraception → tests. Within each category, use Track modal
  // DISPLAY_ORDER arrays (not storage key order).

  if (day.bleeding) {
    const { size, bloodClots, productsUsed } = day.bleeding;
    // Flow sizes: spotting → light → medium → heavy (same as BleedingContent).
    for (const flowSize of ['spotting', 'light', 'medium', 'heavy'] as const) {
      if (size === flowSize) {
        pushUnique(out, {
          key: `bleeding-size-${flowSize}`,
          label: getTranslation(BLEEDING_SIZE_LABELS[flowSize]),
          Icon: BLEEDING_SIZE_ICONS[flowSize],
        });
      }
    }
    if (bloodClots?.small && bloodClots.small > 0) {
      pushUnique(out, {
        key: 'bleeding-clots-small',
        label: getTranslation(BLEEDING_CLOT_LABELS.small),
        Icon: T.SmallClotsIcon,
        number: bloodClots.small,
      });
    }
    if (bloodClots?.large && bloodClots.large > 0) {
      pushUnique(out, {
        key: 'bleeding-clots-large',
        label: getTranslation(BLEEDING_CLOT_LABELS.large),
        Icon: T.BigClotsIcon,
        number: bloodClots.large,
      });
    }
    if (productsUsed) {
      for (const key of BLEEDING_PRODUCT_DISPLAY_ORDER) {
        const n = productsUsed[key];
        if (n > 0) {
          pushUnique(out, {
            key: `bleeding-product-${key}`,
            label: getTranslation(BLEEDING_PRODUCT_LABELS[key]),
            Icon: BLEEDING_PRODUCT_ICONS[key],
            number: n,
          });
        }
      }
    }
  }

  if (day.emotions) {
    for (const key of EMOTION_DISPLAY_ORDER) {
      if (day.emotions[key]) {
        pushUnique(out, {
          key: `emotion-${key}`,
          label: getTranslation(EMOTION_LABELS[key]),
          Icon: EMOTION_ICONS[key],
        });
      }
    }
  }

  if (day.body) {
    for (const key of BODY_SYMPTOM_DISPLAY_ORDER) {
      const val = day.body[key];
      if (key === 'basalTemperature' || key === 'fever') {
        if (typeof val === 'number' && val > 0) {
          pushUnique(out, {
            key: `body-${key}`,
            label: getTranslation(BODY_LABELS[key]),
            Icon: BODY_ICONS[key],
            number: val,
          });
        }
        continue;
      }
      if (val) {
        pushUnique(out, {
          key: `body-${key}`,
          label: getTranslation(BODY_LABELS[key]),
          Icon: BODY_ICONS[key],
        });
      }
    }
  }

  if (day.sexualActivity) {
    const { other, pregnancyProtection, stiProtection } = day.sexualActivity;
    if (other) {
      for (const key of SEXUAL_OTHER_DISPLAY_ORDER) {
        const n = other[key];
        if (n > 0) {
          pushUnique(out, {
            key: `sexual-other-${key}`,
            label: getTranslation(SEXUAL_OTHER_LABELS[key]),
            Icon: SEXUAL_OTHER_ICONS[key],
            number: n,
          });
        }
      }
    }
    // Protection section in TrackModal: STI first, then pregnancy.
    if (stiProtection?.protected && stiProtection.protected > 0) {
      pushUnique(out, {
        key: 'sexual-sti-protected',
        label: getTranslation(SEXUAL_PROTECTION_LABELS.stiProtected),
        Icon: T.STIProtectionIcon,
        number: stiProtection.protected,
      });
    }
    if (stiProtection?.unprotected && stiProtection.unprotected > 0) {
      pushUnique(out, {
        key: 'sexual-sti-unprotected',
        label: getTranslation(SEXUAL_PROTECTION_LABELS.stiUnprotected),
        Icon: T.NoSTIProtectionIcon,
        number: stiProtection.unprotected,
      });
    }
    if (pregnancyProtection.protected > 0) {
      pushUnique(out, {
        key: 'sexual-pregnancy-protected',
        label: getTranslation(SEXUAL_PROTECTION_LABELS.pregnancyProtected),
        Icon: T.PregnancyProtectionIcon,
        number: pregnancyProtection.protected,
      });
    }
    if (pregnancyProtection.unprotected > 0) {
      pushUnique(out, {
        key: 'sexual-pregnancy-unprotected',
        label: getTranslation(SEXUAL_PROTECTION_LABELS.pregnancyUnprotected),
        Icon: T.NoPregnancyProtectionIcon,
        number: pregnancyProtection.unprotected,
      });
    }
  }

  if (day.contraception) {
    const c = day.contraception;
    if (c.pill === 'taken') {
      pushUnique(out, {
        key: 'pill-taken',
        label: getTranslation(CONTRACEPTION_PILL_LABELS.taken),
        Icon: T.PillTookIcon,
      });
    } else if (c.pill === 'not taken') {
      pushUnique(out, {
        key: 'pill-missed',
        label: getTranslation(CONTRACEPTION_PILL_LABELS['not taken']),
        Icon: T.PillMissedIcon,
      });
    } else if (c.pill === 'double') {
      pushUnique(out, {
        key: 'pill-double',
        label: getTranslation(CONTRACEPTION_PILL_LABELS.double),
        Icon: T.PillDoubleIcon,
      });
    }

    for (const key of BARRIER_DISPLAY_ORDER) {
      if (c.dailyOther?.[key]) {
        pushUnique(out, {
          key: `barrier-${key}`,
          label: getTranslation(BARRIER_LABELS[key]),
          Icon: BARRIER_ICONS[key],
        });
      }
    }

    if (c.iud === 'new') {
      pushUnique(out, {
        key: 'iud-new',
        label: getTranslation(CONTRACEPTION_LONG_TERM_LABELS['iud-new']),
        Icon: T.IUDNewIcon,
      });
    } else if (c.iud === 'checked') {
      pushUnique(out, {
        key: 'iud-checked',
        label: getTranslation(CONTRACEPTION_LONG_TERM_LABELS['iud-checked']),
        Icon: T.IUDCheckedStringsIcon,
      });
    } else if (c.iud === 'removed') {
      pushUnique(out, {
        key: 'iud-removed',
        label: getTranslation(CONTRACEPTION_LONG_TERM_LABELS['iud-removed']),
        Icon: T.IUDRemovedIcon,
      });
    }

    if (c.implant === 'new') {
      pushUnique(out, {
        key: 'implant-new',
        label: getTranslation(CONTRACEPTION_LONG_TERM_LABELS['implant-new']),
        Icon: T.ImplantNewIcon,
      });
    } else if (c.implant === 'removed') {
      pushUnique(out, {
        key: 'implant-removed',
        label: getTranslation(CONTRACEPTION_LONG_TERM_LABELS['implant-removed']),
        Icon: T.ImplantRemovedIcon,
      });
    }

    if (c.patch === 'new') {
      pushUnique(out, {
        key: 'patch-new',
        label: getTranslation(CONTRACEPTION_LONG_TERM_LABELS['patch-new']),
        Icon: T.PatchNewIcon,
      });
    } else if (c.patch === 'removed') {
      pushUnique(out, {
        key: 'patch-removed',
        label: getTranslation(CONTRACEPTION_LONG_TERM_LABELS['patch-removed']),
        Icon: T.PatchRemovedIcon,
      });
    }

    // TrackModal ring row: removed then new.
    if (c.ring === 'removed') {
      pushUnique(out, {
        key: 'ring-removed',
        label: getTranslation(CONTRACEPTION_LONG_TERM_LABELS['ring-removed']),
        Icon: T.RingRemovedIcon,
      });
    } else if (c.ring === 'new') {
      pushUnique(out, {
        key: 'ring-new',
        label: getTranslation(CONTRACEPTION_LONG_TERM_LABELS['ring-new']),
        Icon: T.RingNewIcon,
      });
    }

    if (c.shot) {
      pushUnique(out, {
        key: 'shot',
        label: getTranslation(CONTRACEPTION_LONG_TERM_LABELS.shot),
        Icon: T.ShotIcon,
      });
    }
  }

  if (day.tests) {
    const t = day.tests;
    if (t.ovulation === 'positive') {
      pushUnique(out, {
        key: 'test-ovulation-pos',
        label: getTranslation(TEST_RESULT_LABELS['ovulation-positive']),
        Icon: T.PositiveOvulationTestIcon,
      });
    } else if (t.ovulation === 'negative') {
      pushUnique(out, {
        key: 'test-ovulation-neg',
        label: getTranslation(TEST_RESULT_LABELS['ovulation-negative']),
        Icon: T.NegativeOvulationTestIcon,
      });
    }
    if (t.pregnancy === 'positive') {
      pushUnique(out, {
        key: 'test-pregnancy-pos',
        label: getTranslation(TEST_RESULT_LABELS['pregnancy-positive']),
        Icon: T.PositivePregnancyTestIcon,
      });
    } else if (t.pregnancy === 'negative') {
      pushUnique(out, {
        key: 'test-pregnancy-neg',
        label: getTranslation(TEST_RESULT_LABELS['pregnancy-negative']),
        Icon: T.NegativePregnancyTestIcon,
      });
    }
    if (t.sti === 'positive') {
      pushUnique(out, {
        key: 'test-sti-pos',
        label: getTranslation(TEST_RESULT_LABELS['sti-positive']),
        Icon: T.PositiveSTITestIcon,
      });
    } else if (t.sti === 'negative') {
      pushUnique(out, {
        key: 'test-sti-neg',
        label: getTranslation(TEST_RESULT_LABELS['sti-negative']),
        Icon: T.NegativeSTITestIcon,
      });
    }
  }

  return out;
}

export type IconListProps = {
  day?: CalendarDay;
};

export const IconList: React.FC<IconListProps> = ({ day }) => {
  const { width: vw, height: vh } = useWindowDimensions();
  const entries = useMemo(() => calendarDayToIconEntries(day), [day]);

  /** Measured width of the grid's actual container (accounts for parent padding). */
  const [measuredWidth, setMeasuredWidth] = useState<number | null>(null);
  const handleLayout = (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    setMeasuredWidth(prev => (prev === w ? prev : w));
  };

  const edgeMarginV = Math.max(
    VIEWPORT_MARGIN_MIN,
    Math.round(Math.min(vw, vh) * VIEWPORT_MARGIN_RATIO),
  );

  const edgeMarginH = Math.max(
    VIEWPORT_MARGIN_H_MIN,
    Math.round(Math.min(vw, vh) * VIEWPORT_MARGIN_H_RATIO),
  );

  const gridGap = Math.max(
    GRID_GAP_MIN,
    Math.round(Math.min(vw, vh) * GRID_GAP_RATIO),
  );

  /**
   * Size slots to the actual container width so the grid always fits 3 columns,
   * even when a parent applies additional horizontal padding.
   */
  const baseWidth = measuredWidth ?? vw;
  const contentWidth = Math.max(0, baseWidth - 2 * edgeMarginH);
  const innerForSlots = Math.max(0, contentWidth - (GRID_COLUMNS - 1) * gridGap);
  const slotW = Math.max(
    1,
    Math.min(SLOT_DESIGN_W, Math.floor(innerForSlots / GRID_COLUMNS)),
  );
  const clippedIllustrationH = Math.round((slotW * ILLUSTRATION_CLIP_Y) / SLOT_DESIGN_W);
  const cellH = clippedIllustrationH + LABEL_AREA_H;

  if (entries.length === 0) {
    return <View onLayout={handleLayout} />;
  }

  return (
    <View onLayout={handleLayout}>
      <View
        style={[
          styles.grid,
          {
            marginTop: edgeMarginV,
            marginBottom: 0,
            marginHorizontal: edgeMarginH,
            columnGap: gridGap,
            rowGap: gridGap,
          },
        ]}
      >
        {entries.map(({ key, label, Icon, number, selected }) => (
          <View
            key={key}
            style={[styles.cell, { width: slotW, height: cellH }]}
            accessibilityLabel={label}
            accessibilityRole="image"
          >
            {/* Clip hides baked-in English SVG wordmarks; translated Text label is shown below. */}
            <View
              style={[
                styles.illustrationClip,
                { width: slotW, height: clippedIllustrationH },
              ]}>
              <Icon size={slotW} number={number} selected={selected} />
            </View>
            <Text style={styles.entryLabel} numberOfLines={2} ellipsizeMode="tail">
              {label}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    // marginBottom: 24,
  },
  cell: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexShrink: 0,
    // Keep TrackIconNumberBadge visible when it sits near the illustration edge.
    overflow: 'visible',
  },
  illustrationClip: {
    overflow: 'hidden',
    alignItems: 'center',
  },
  entryLabel: {
    marginTop: 4,
    width: '100%',
    textAlign: 'center',
    color: lightColors.primaryDarker,
    fontFamily: fontFamily.medium,
    fontStyle: 'normal',
    fontWeight: fontWeight.medium as '500',
    fontSize: 12,
    lineHeight: 14,
  },
});
