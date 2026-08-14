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
// TrackIconSelectedRing: ellipse path bottom y=81, strokeWidth 6 → outer ≈ y 84
// Wordmarks:      start ~y 87.5 (path-based text baked into SVGs)
//
// Clip at the ring's outer bottom so wordmark tops never peek through, while
// keeping icon→label spacing tight (same idea as CountableIconGrid).
// ──────────────────────────────────────────────────────────────────────────────

/** Matches the 108×113 artboard used by all track icons. */
const SLOT_DESIGN_W = 108;
/** Clip height in artboard-width units — clears ring stroke, fully hides wordmarks. */
const ILLUSTRATION_CLIP_Y = 84;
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
  onToggle: (key: string) => void;
  /** Number of columns in the grid. Defaults to 3. */
  columns?: number;
  /** Flat list of icons (wraps by `columns`). Ignored when `rows` is set. */
  items?: BinaryIconGridItem[];
  /**
   * Explicit rows — each inner array is forced onto its own row (left-aligned),
   * even if the previous row has empty columns.
   */
  rows?: BinaryIconGridItem[][];
};

export const BinaryIconGrid = ({
  items = [],
  onToggle,
  columns = DEFAULT_GRID_COLUMNS,
  rows,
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
  const slotH = illustrationH + LABEL_AREA_H;

  const renderCell = ({ key, Icon, label, selected, number }: BinaryIconGridItem) => (
    <Pressable
      key={key}
      style={[styles.cell, { width: slotW, height: slotH }]}
      onPress={() => onToggle(key)}
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      accessibilityState={{ checked: selected }}>
      <View style={[styles.illustrationClip, { width: slotW, height: illustrationH }]}>
        <Icon size={slotW} selected={selected} number={number} />
      </View>
      <Text
        style={[styles.label, { height: LABEL_AREA_H - 2 }]}
        numberOfLines={2}
        ellipsizeMode="tail">
        {label}
      </Text>
    </Pressable>
  );

  const rowGroups = rows ?? [items];

  return (
    <View onLayout={handleLayout}>
      <View style={[styles.grid, { columnGap: gridGap, rowGap: gridGap }]}>
        {rowGroups.map((row, rowIndex) => (
          <React.Fragment key={`row-${rowIndex}`}>
            {/* Full-width spacer forces the next icons onto a new flex row. */}
            {rowIndex > 0 ? <View style={styles.rowBreak} /> : null}
            {row.map(renderCell)}
          </React.Fragment>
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
  rowBreak: {
    width: '100%',
    height: 0,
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
  label: {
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
