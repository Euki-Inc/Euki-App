import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontWeight } from '@/src/theme/fonts';
import type { TrackIconComponent } from '@/src/types/TrackIconTypes';
import React, { useState } from 'react';
import {
  LayoutChangeEvent,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

// ─── SVG artboard geometry (all values in SVG-coordinate space) ────────────────
// Artboard:       108 × 113
// TrackIconSelectedRing: 84 × 84, top-aligned (`verticalAlign="top"`, the default)
//   → top=3, bottom=81 — matches the illustration itself, well clear of the
//   wordmark-cover strip below.
// Wordmarks:      ~y 94 – 113 (path-based text below the illustration circle)
//
// Strategy:
//   1. Clip the illustration at ILLUSTRATION_CLIP_Y (=101) so the ring (bottom≈81)
//      is fully visible.  Corresponds to SVG y ≈ 105.7.
//   2. Cover the bottom strip with a white overlay so baked-in SVG wordmarks are hidden.
//      Test icons use two-line wordmarks starting ~SVG y 87.5 → WORDMARK_COVER_RATIO 0.15,
//      covering ≈ y 86–101 — above the ring's bottom (81), so the cover never masks it.
// ──────────────────────────────────────────────────────────────────────────────

/** Matches the 108×113 artboard used by all track icons. */
const SLOT_DESIGN_W = 108;
/** Clip height in artboard-width units (108 = full width). Ring bottom ≈ SVG y 98.5 → need > 94.1. */
const ILLUSTRATION_CLIP_Y = 101;
/** White overlay height ratio (relative to slotW) that covers the revealed wordmark strip.
 * Test icons use two-line wordmarks starting ~SVG y 87.5; cover from ≈86 → ratio ≈ 0.14. */
const WORDMARK_COVER_RATIO = 0.15;
const LABEL_AREA_H = 32;
const DEFAULT_GRID_COLUMNS = 3;
const GRID_GAP_RATIO = 12 / 390;
const GRID_GAP_MIN = 10;

export type BinaryIconGridItem = {
  key: string;
  Icon: TrackIconComponent;
  label: string;
  selected: boolean;
  /** Value badge shown on the icon (e.g. basal temperature reading). */
  number?: number;
};

export type BinaryIconGridProps = {
  items: BinaryIconGridItem[];
  onToggle: (key: string) => void;
  /** Number of columns in the grid. Defaults to 3. */
  columns?: number;
};

export const BinaryIconGrid = ({
  items,
  onToggle,
  columns = DEFAULT_GRID_COLUMNS,
}: BinaryIconGridProps) => {
  const { width: vw, height: vh } = useWindowDimensions();
  const [containerWidth, setContainerWidth] = useState<number | null>(null);

  const handleLayout = (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    setContainerWidth((prev) => (prev === w ? prev : w));
  };

  const gridGap = Math.max(
    GRID_GAP_MIN,
    Math.round(Math.min(vw, vh) * GRID_GAP_RATIO),
  );

  const baseWidth = containerWidth ?? vw;
  const innerForSlots = Math.max(0, baseWidth - (columns - 1) * gridGap);
  const slotW = Math.max(
    1,
    Math.min(SLOT_DESIGN_W, Math.floor(innerForSlots / columns)),
  );
  const illustrationH = Math.round((slotW * ILLUSTRATION_CLIP_Y) / SLOT_DESIGN_W);
  const wordmarkCoverH = Math.ceil(slotW * WORDMARK_COVER_RATIO);
  const slotH = illustrationH + LABEL_AREA_H;

  return (
    <View onLayout={handleLayout}>
      <View style={[styles.grid, { columnGap: gridGap, rowGap: gridGap }]}>
        {items.map(({ key, Icon, label, selected, number }) => (
          <Pressable
            key={key}
            style={[styles.cell, { width: slotW, height: slotH }]}
            onPress={() => onToggle(key)}
            accessibilityRole="checkbox"
            accessibilityLabel={label}
            accessibilityState={{ checked: selected }}>
            <View style={[styles.illustrationClip, { width: slotW, height: illustrationH }]}>
              <Icon size={slotW} selected={selected} number={number} />
              {/* White overlay masks the baked-in SVG wordmark strip at the bottom */}
              <View style={[styles.wordmarkCover, { width: slotW, height: wordmarkCoverH }]} />
            </View>
            <Text
              style={[styles.label, { height: LABEL_AREA_H - 2 }]}
              numberOfLines={2}
              ellipsizeMode="tail">
              {label}
            </Text>
          </Pressable>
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
    paddingVertical: 8,
  },
  cell: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexShrink: 0,
  },
  illustrationClip: {
    overflow: 'hidden',
  },
  wordmarkCover: {
    position: 'absolute',
    bottom: 0,
    backgroundColor: lightColors.white,
  },
  label: {
    marginTop: 0,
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
