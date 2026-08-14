import type { BinaryIconGridItem } from '@/src/components/track/BinaryIconGrid';
import { countableIconGridStyles as styles } from '@/src/components/track/CountableIconGrid.styles';
import type { TrackIconComponent } from '@/src/types/TrackIconTypes';
import React, { useState } from 'react';
import {
  LayoutChangeEvent,
  Pressable,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

// ─── Selected chrome geometry (from design SVG, 109×115 artboard) ─────────────
// Full circle ring (stroke) around the icon, then a solid purple pill overlapping
// the lower portion of that ring:
//   ring:  centre ~(54, 42), r≈39, strokeWidth 6  → outer diameter ≈ 84
//   pill:  x≈12, y=56, width=84, height=28, rx=14
// Our icons use a 108×113 artboard; ratios below map that design onto slotW.
// ──────────────────────────────────────────────────────────────────────────────

const SLOT_DESIGN_W = 108;
/** Binary / flow icons: clip at ring outer bottom (hides baked-in wordmarks). */
const BINARY_CLIP_Y = 84;
/** Unselected: clip SVG wordmark; show only the face art (~top 80% of artboard). */
const UNSELECTED_CLIP_RATIO = 80 / 108;
/** Selected: clip just below the pill so baked-in SVG wordmarks stay hidden. */
const SELECTED_CLIP_RATIO = 88 / 108;
/** Pill width = ring outer diameter (84 / 108). */
const PILL_W_RATIO = 84 / 108;
/** Pill height (28 / 108). */
const PILL_H_RATIO = 28 / 108;
/** Pill top offset from icon top (56 / 108). */
const PILL_TOP_RATIO = 56 / 108;
const LABEL_AREA_H = 32;
const GRID_COLUMNS = 3;
const GRID_GAP_RATIO = 12 / 390;
const GRID_GAP_MIN = 10;
/** Max value shown / reachable via + on countable track icons. */
const MAX_COUNT = 10;

export type CountableIconGridItem = {
  key: string;
  Icon: TrackIconComponent;
  label: string;
  count: number;
};

export type CountableIconGridProps = {
  items: CountableIconGridItem[];
  onIncrement: (key: string) => void;
  onDecrement: (key: string) => void;
  /**
   * Optional binary toggle icons rendered before `items` in the same wrap
   * (e.g. flow sizes + clots share one 3-column grid).
   */
  binaryItems?: BinaryIconGridItem[];
  onBinaryToggle?: (key: string) => void;
};

/**
 * Grid where tapping an unselected icon sets count to 1.
 * Selected chrome: purple ring + pill (− / count / +). Tapping the icon face
 * above the pill: left half decrements, right half increments.
 */
export const CountableIconGrid = ({
  items,
  onIncrement,
  onDecrement,
  binaryItems,
  onBinaryToggle,
}: CountableIconGridProps) => {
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
  const innerForSlots = Math.max(0, baseWidth - (GRID_COLUMNS - 1) * gridGap);
  const slotW = Math.max(
    1,
    Math.min(SLOT_DESIGN_W, Math.floor(innerForSlots / GRID_COLUMNS)),
  );

  const binaryClipH = Math.round((slotW * BINARY_CLIP_Y) / SLOT_DESIGN_W);
  const unselectedH = Math.round(slotW * UNSELECTED_CLIP_RATIO);
  const selectedClipH = Math.round(slotW * SELECTED_CLIP_RATIO);
  const pillW = Math.round(slotW * PILL_W_RATIO);
  const pillH = Math.round(slotW * PILL_H_RATIO);
  const pillTop = Math.round(slotW * PILL_TOP_RATIO);
  const chromeH = Math.max(selectedClipH, pillTop + pillH);
  const iconAreaH = Math.max(chromeH, unselectedH, binaryClipH);
  const slotH = iconAreaH + LABEL_AREA_H;

  return (
    <View onLayout={handleLayout}>
      <View style={[styles.grid, { columnGap: gridGap, rowGap: gridGap }]}>
        {binaryItems?.map(({ key, Icon, label, selected, number }) => (
          <Pressable
            key={`binary-${key}`}
            style={[styles.cell, { width: slotW, height: slotH }]}
            onPress={() => onBinaryToggle?.(key)}
            accessibilityRole="checkbox"
            accessibilityLabel={label}
            accessibilityState={{ checked: selected }}>
            <View style={[styles.clip, { width: slotW, height: binaryClipH }]}>
              <Icon size={slotW} selected={selected} number={number} />
            </View>
            <Text
              style={[styles.label, { height: LABEL_AREA_H - 2 }]}
              numberOfLines={2}
              ellipsizeMode="tail">
              {label}
            </Text>
          </Pressable>
        ))}

        {items.map(({ key, Icon, label, count }) => {
          const selected = count > 0;
          const canIncrement = count < MAX_COUNT;
          const handleIncrement = () => {
            if (canIncrement) onIncrement(key);
          };
          return (
            <View key={`count-${key}`} style={[styles.cell, { width: slotW, height: slotH }]}>
              {selected ? (
                <View
                  style={[styles.chrome, { width: slotW, height: chromeH }]}
                  accessibilityRole="adjustable"
                  accessibilityLabel={label}
                  accessibilityValue={{ now: count, min: 0, max: MAX_COUNT }}>
                  {/* Full icon + TrackIconSelectedRing; clip hides baked-in wordmark.
                      Count is shown in the pill below (not TrackIconNumberBadge). */}
                  <View
                    style={[
                      styles.illustrationClip,
                      { width: slotW, height: selectedClipH },
                    ]}>
                    <Icon size={slotW} selected />
                  </View>
                  {/* Left half of the face decrements; right half increments. */}
                  <View
                    style={[styles.iconHitRow, { width: slotW, height: pillTop }]}
                    pointerEvents="box-none">
                    <Pressable
                      style={styles.iconHitHalf}
                      onPress={() => onDecrement(key)}
                      accessibilityRole="button"
                      accessibilityLabel={`Decrease ${label}`}
                    />
                    <Pressable
                      style={styles.iconHitHalf}
                      onPress={handleIncrement}
                      disabled={!canIncrement}
                      accessibilityRole="button"
                      accessibilityLabel={`Increase ${label}`}
                      accessibilityState={{ disabled: !canIncrement }}
                    />
                  </View>
                  {/* Pill overlays lower portion of the ring (design y=56, h=28) */}
                  <View
                    style={[
                      styles.pill,
                      {
                        width: pillW,
                        height: pillH,
                        top: pillTop,
                        borderRadius: pillH / 2,
                      },
                    ]}>
                    <Pressable
                      onPress={() => onDecrement(key)}
                      hitSlop={8}
                      accessibilityRole="button"
                      accessibilityLabel={`Decrease ${label}`}
                      style={styles.pillHit}>
                      <Text style={styles.pillBtn}>−</Text>
                    </Pressable>
                    <Text style={styles.pillCount}>{count}</Text>
                    <Pressable
                      onPress={handleIncrement}
                      disabled={!canIncrement}
                      hitSlop={8}
                      accessibilityRole="button"
                      accessibilityLabel={`Increase ${label}`}
                      accessibilityState={{ disabled: !canIncrement }}
                      style={styles.pillHit}>
                      <Text
                        style={[
                          styles.pillBtn,
                          !canIncrement && styles.pillBtnDisabled,
                        ]}>
                        +
                      </Text>
                    </Pressable>
                  </View>
                </View>
              ) : (
                <Pressable
                  style={[styles.iconPressable, { width: slotW, height: unselectedH }]}
                  onPress={handleIncrement}
                  accessibilityRole="button"
                  accessibilityLabel={label}
                  accessibilityState={{ selected: false }}>
                  <View style={[styles.clip, { width: slotW, height: unselectedH }]}>
                    <Icon size={slotW} selected={false} />
                  </View>
                </Pressable>
              )}
              <Text
                style={[styles.label, { height: LABEL_AREA_H - 2 }]}
                numberOfLines={2}
                ellipsizeMode="tail">
                {label}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
};
