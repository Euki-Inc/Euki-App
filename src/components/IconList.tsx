import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontWeight } from '@/src/theme/fonts';
import type { CalendarDay } from '@/src/types/calendarItemTypes';
import {
  BARRIER_AND_DAILY_METHOD_KEYS,
  BLEEDING_PRODUCT_KEYS,
  BODY_SYMPTOM_TRACK_KEYS,
  EMOTION_KEYS,
} from '@/src/types/calendarItemTypes';
import React, { useMemo, useState } from 'react';
import { LayoutChangeEvent, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import * as T from '@/src/assets/images/svg/track';
import {
  BARRIER_ICONS,
  BARRIER_LABELS,
  BLEEDING_PRODUCT_ICONS,
  BLEEDING_PRODUCT_LABELS,
  BLEEDING_SIZE_ICONS,
  BLEEDING_SIZE_LABELS,
  BODY_ICONS,
  BODY_LABELS,
  EMOTION_ICONS,
  EMOTION_LABELS,
  SEXUAL_OTHER_DISPLAY_ORDER,
  SEXUAL_OTHER_ICONS,
  SEXUAL_OTHER_LABELS,
  type TrackIconComponent,
} from '@/src/types/TrackIconTypes';

type IconListEntry = {
  key: string;
  label: string;
  Icon: TrackIconComponent;
  number?: number;
  selected?: boolean;
  /** Renders `label` as text below the icon (unlike most icons, whose wordmark is baked into the SVG). */
  showLabel?: boolean;
};

/** Extra height reserved below each icon when any entry needs a visible text label. */
const LABEL_AREA_H = 20;

/** Design-time track artboard (108×113); actual slot scales down so 3 columns always fit. */
const SLOT_DESIGN_W = 108;
const SLOT_DESIGN_H = 113;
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

  if (day.bleeding) {
    const { size, bloodClots, productsUsed } = day.bleeding;
    if (size && size !== 'none') {
      const Icon = BLEEDING_SIZE_ICONS[size];
      pushUnique(out, {
        key: `bleeding-size-${size}`,
        label: BLEEDING_SIZE_LABELS[size],
        Icon,
      });
    }
    if (bloodClots?.small && bloodClots.small > 0) {
      pushUnique(out, {
        key: 'bleeding-clots-small',
        label: 'Small clots',
        Icon: T.SmallClotsIcon,
        number: bloodClots.small > 1 ? bloodClots.small : undefined,
      });
    }
    if (bloodClots?.large && bloodClots.large > 0) {
      pushUnique(out, {
        key: 'bleeding-clots-large',
        label: 'Large clots',
        Icon: T.BigClotsIcon,
        number: bloodClots.large > 1 ? bloodClots.large : undefined,
      });
    }
    if (productsUsed) {
      for (const key of BLEEDING_PRODUCT_KEYS) {
        const n = productsUsed[key];
        if (n > 0) {
          pushUnique(out, {
            key: `bleeding-product-${key}`,
            label: BLEEDING_PRODUCT_LABELS[key],
            Icon: BLEEDING_PRODUCT_ICONS[key],
            number: n,
          });
        }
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
            label: SEXUAL_OTHER_LABELS[key],
            Icon: SEXUAL_OTHER_ICONS[key],
            number: n > 1 ? n : undefined,
          });
        }
      }
    }
    if (pregnancyProtection.protected > 0) {
      pushUnique(out, {
        key: 'sexual-pregnancy-protected',
        label: 'Pregnancy (protected)',
        Icon: T.PregnancyProtectionIcon,
        number: pregnancyProtection.protected,
      });
    }
    if (pregnancyProtection.unprotected > 0) {
      pushUnique(out, {
        key: 'sexual-pregnancy-unprotected',
        label: 'Pregnancy (unprotected)',
        Icon: T.PregnancyProtectionIcon,
        number: pregnancyProtection.unprotected,
      });
    }
    if (stiProtection?.protected && stiProtection.protected > 0) {
      pushUnique(out, {
        key: 'sexual-sti-protected',
        label: 'STI (protected)',
        Icon: T.STIProtectionIcon,
        number: stiProtection.protected,
      });
    }
    if (stiProtection?.unprotected && stiProtection.unprotected > 0) {
      pushUnique(out, {
        key: 'sexual-sti-unprotected',
        label: 'STI (unprotected)',
        Icon: T.STIProtectionIcon,
        number: stiProtection.unprotected,
      });
    }
  }

  if (day.emotions) {
    for (const key of EMOTION_KEYS) {
      if (day.emotions[key]) {
        pushUnique(out, {
          key: `emotion-${key}`,
          label: EMOTION_LABELS[key],
          Icon: EMOTION_ICONS[key],
        });
      }
    }
  }

  if (day.body) {
    for (const key of BODY_SYMPTOM_TRACK_KEYS) {
      const val = day.body[key];
      if (key === 'basalTemperature') {
        if (typeof val === 'number' && val > 0) {
          pushUnique(out, {
            key: `body-${key}`,
            label: BODY_LABELS[key],
            Icon: BODY_ICONS[key],
            number: val,
            selected: true,
            showLabel: true,
          });
        }
        continue;
      }
      if (val) {
        pushUnique(out, {
          key: `body-${key}`,
          label: BODY_LABELS[key],
          Icon: BODY_ICONS[key],
        });
      }
    }
  }

  if (day.contraception) {
    const c = day.contraception;
    if (c.pill === 'taken') {
      pushUnique(out, { key: 'pill-taken', label: 'Pill (taken)', Icon: T.PillTookIcon });
    } else if (c.pill === 'not taken') {
      pushUnique(out, { key: 'pill-missed', label: 'Pill (missed)', Icon: T.PillMissedIcon });
    } else if (c.pill === 'double') {
      pushUnique(out, { key: 'pill-double', label: 'Pill (double)', Icon: T.PillDoubleIcon });
    }

    for (const key of BARRIER_AND_DAILY_METHOD_KEYS) {
      if (c.dailyOther?.[key]) {
        pushUnique(out, {
          key: `barrier-${key}`,
          label: BARRIER_LABELS[key],
          Icon: BARRIER_ICONS[key],
        });
      }
    }

    if (c.iud === 'new') {
      pushUnique(out, { key: 'iud-new', label: 'IUD (new)', Icon: T.IUDNewIcon });
    } else if (c.iud === 'checked') {
      pushUnique(out, { key: 'iud-checked', label: 'IUD (checked)', Icon: T.IUDCheckedStringsIcon });
    } else if (c.iud === 'removed') {
      pushUnique(out, { key: 'iud-removed', label: 'IUD (removed)', Icon: T.IUDRemovedIcon });
    }

    if (c.implant === 'new') {
      pushUnique(out, { key: 'implant-new', label: 'Implant (new)', Icon: T.ImplantNewIcon });
    } else if (c.implant === 'removed') {
      pushUnique(out, { key: 'implant-removed', label: 'Implant (removed)', Icon: T.ImplantRemovedIcon });
    }

    if (c.patch === 'new') {
      pushUnique(out, { key: 'patch-new', label: 'Patch (new)', Icon: T.PatchNewIcon });
    } else if (c.patch === 'removed') {
      pushUnique(out, { key: 'patch-removed', label: 'Patch (removed)', Icon: T.PatchRemovedIcon });
    }

    if (c.ring === 'new') {
      pushUnique(out, { key: 'ring-new', label: 'Ring (new)', Icon: T.RingNewIcon });
    } else if (c.ring === 'removed') {
      pushUnique(out, { key: 'ring-removed', label: 'Ring (removed)', Icon: T.RingRemovedIcon });
    }

    if (c.shot) {
      pushUnique(out, { key: 'shot', label: 'Shot', Icon: T.ShotIcon });
    }
  }

  if (day.tests) {
    const t = day.tests;
    if (t.ovulation === 'positive') {
      pushUnique(out, { key: 'test-ovulation-pos', label: 'Ovulation test +', Icon: T.PositiveOvulationTestIcon });
    } else if (t.ovulation === 'negative') {
      pushUnique(out, { key: 'test-ovulation-neg', label: 'Ovulation test −', Icon: T.NegativeOvulationTestIcon });
    }
    if (t.pregnancy === 'positive') {
      pushUnique(out, { key: 'test-pregnancy-pos', label: 'Pregnancy test +', Icon: T.PositivePregnancyTestIcon });
    } else if (t.pregnancy === 'negative') {
      pushUnique(out, { key: 'test-pregnancy-neg', label: 'Pregnancy test −', Icon: T.NegativePregnancyTestIcon });
    }
    if (t.sti === 'positive') {
      pushUnique(out, { key: 'test-sti-pos', label: 'STI test +', Icon: T.PositiveSTITestIcon });
    } else if (t.sti === 'negative') {
      pushUnique(out, { key: 'test-sti-neg', label: 'STI test −', Icon: T.NegativeSTITestIcon });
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
  const baseSlotH = Math.round((slotW * SLOT_DESIGN_H) / SLOT_DESIGN_W);
  const hasAnyLabel = entries.some((e) => e.showLabel);
  const slotH = baseSlotH + (hasAnyLabel ? LABEL_AREA_H : 0);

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
        {entries.map(({ key, label, Icon, number, selected, showLabel }) => (
          <View
            key={key}
            style={[styles.cell, { width: slotW, height: slotH }]}
            accessibilityLabel={label}
            accessibilityRole="image"
          >
            <Icon size={slotW} number={number} selected={selected} />
            {showLabel ? (
              <Text style={styles.entryLabel} numberOfLines={2} ellipsizeMode="tail">
                {label}
              </Text>
            ) : null}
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
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  entryLabel: {
    // marginTop: 4,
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
