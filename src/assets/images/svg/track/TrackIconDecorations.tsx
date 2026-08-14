import React from 'react';
import { G, Path, Rect, Text } from 'react-native-svg';

/**
 * The shared 108×113 icon illustration ("blob") is slightly wider (~82) than it
 * is tall (~78), so the selected ring is an ellipse — not a circle — matching
 * that aspect ratio. This keeps the illustration from poking out past the ring
 * on the sides. Height matches the icon's original circular ring exactly, so
 * this change doesn't affect the ring's vertical bounds (and therefore doesn't
 * risk overlapping `BinaryIconGrid`'s wordmark-cover strip below it).
 */
const SELECT_RING_W = 88;
const SELECT_RING_H = 84;
const BADGE_SIZE = 28;

/** Design reference: 108×113 track artboard (`RingNewIcon` / product SVG). */
const BADGE_REF_VIEW_W = 108;
const BADGE_REF_VIEW_H = 113;
/** Badge sits on the icon blob (upper-right), not over the bottom wordmark. */
const BADGE_REF_X = 68.5;
const BADGE_REF_Y = 54;

/** Digit paths from design (0–28 viewBox). */
const NUMBER_PATH_BY_DIGIT: Partial<Record<string, string>> = {
  '1':
    'M14.3047 20V10.2891H14.1797L11.3125 12.3672V10.8828L14.3125 8.72656H15.7109V20H14.3047Z',
  '2':
    'M10.4297 20V19.0312L14.2422 14.9062C15.6797 13.3516 16.1016 12.7656 16.1016 11.7812V11.7656C16.1016 10.5781 15.2969 9.6875 13.9688 9.6875C12.6172 9.6875 11.7188 10.5703 11.7188 11.8984L11.7109 11.9141L10.3672 11.9062L10.3516 11.8984C10.3594 9.89844 11.9062 8.46094 14.0625 8.46094C16.0312 8.46094 17.5391 9.79688 17.5391 11.6172V11.6328C17.5391 12.9219 16.9844 13.8594 14.9453 15.9609L12.3828 18.6094V18.7344H17.7266V20H10.4297Z',
};

/** Ellipse (rx=41, ry=39) centred in an 88×84 local box, top point at y=3 — same
 * vertical bounds as the original 84×84 circle, just wider. */
const SELECTED_RING_PATH =
  'M44 3C66.6443 3 85 20.4603 85 42C85 63.5397 66.6443 81 44 81C21.3557 81 3 63.5397 3 42C3 20.4603 21.3557 3 44 3Z';

export type TrackIconSelectedRingProps = {
  viewBoxWidth: number;
  viewBoxHeight: number;
  selected?: boolean;
  /**
   * 'top' (default) aligns the ring with the illustration itself, which sits at
   * the top of the 108×113 artboard (roughly y 3–81) — above the wordmark/label
   * area below it. This keeps the ring's bottom arc clear of `BinaryIconGrid`'s
   * white wordmark-cover strip (~y 85–101) and matches the illustration's own
   * bounds when shown unclipped, e.g. in `IconList`.
   * 'center' centers the ring within the full artboard height instead — only
   * needed if an icon's illustration doesn't follow the standard top-aligned
   * layout above.
   */
  verticalAlign?: 'top' | 'center';
};

/** Renders behind icon artwork (first child of Svg). */
export const TrackIconSelectedRing: React.FC<TrackIconSelectedRingProps> = ({
  viewBoxWidth,
  viewBoxHeight,
  selected = false,
  verticalAlign = 'top',
}) => {
  if (!selected) {
    return null;
  }
  const tx = (viewBoxWidth - SELECT_RING_W) / 2;
  const ty = verticalAlign === 'top' ? 0 : (viewBoxHeight - SELECT_RING_H) / 2;
  return (
    <G transform={`translate(${tx} ${ty})`}>
      <Path
        d={SELECTED_RING_PATH}
        stroke="#614FC2"
        strokeWidth={6}
        fill="none"
      />
    </G>
  );
};

export type TrackIconNumberBadgeProps = {
  viewBoxWidth: number;
  viewBoxHeight: number;
  number?: number;
};

/** Renders on top of icon artwork (last child of Svg). */
export const TrackIconNumberBadge: React.FC<TrackIconNumberBadgeProps> = ({
  viewBoxWidth,
  viewBoxHeight,
  number,
}) => {
  if (number === undefined || number === null) {
    return null;
  }
  const n = Math.floor(Number(number));
  // Count badges are for countable track icons (CountableIconGrid); hide empty/invalid.
  if (!Number.isFinite(n) || n < 1) {
    return null;
  }
  const label = String(n);
  const bw = (BADGE_SIZE / BADGE_REF_VIEW_W) * viewBoxWidth;
  const bh = (BADGE_SIZE / BADGE_REF_VIEW_H) * viewBoxHeight;
  const tx = (BADGE_REF_X / BADGE_REF_VIEW_W) * viewBoxWidth;
  const ty = (BADGE_REF_Y / BADGE_REF_VIEW_H) * viewBoxHeight;
  const pathD =
    label.length === 1 ? NUMBER_PATH_BY_DIGIT[label] : undefined;
  const sx = bw / BADGE_SIZE;
  const sy = bh / BADGE_SIZE;

  return (
    <G transform={`translate(${tx} ${ty})`}>
      <Rect
        width={bw}
        height={bh}
        rx={Math.min(bw, bh) / 2}
        fill="#614FC2"
      />
      {pathD !== undefined ? (
        <G transform={`scale(${sx} ${sy})`}>
          <Path d={pathD} fill="white" />
        </G>
      ) : (
        <Text
          x={bw / 2}
          y={bh / 2 + 5 * sy}
          fontSize={(label.length > 2 ? 10 : 13) * Math.min(sx, sy)}
          fontWeight="700"
          fill="white"
          textAnchor="middle"
        >
          {label}
        </Text>
      )}
    </G>
  );
};

export type TrackIconSvgExtraProps = {
  number?: number;
  selected?: boolean;
};

/** Design reference for the wide value-pill badge (decimal-friendly, e.g. "98.89"). */
const VALUE_BADGE_H = 27;
const VALUE_BADGE_RIGHT_INSET = 1;
const VALUE_BADGE_CENTER_Y = 69;
const VALUE_BADGE_CHAR_W = 8.5;
const VALUE_BADGE_PAD_X = 10;

export type TrackIconValueBadgeProps = {
  viewBoxWidth: number;
  viewBoxHeight: number;
  /** Numeric measurement to display (supports decimals, e.g. basal temperature). */
  value?: number;
};

/**
 * Wide pill badge for decimal measurement values (e.g. basal temperature),
 * as opposed to `TrackIconNumberBadge` which is a small circular count badge.
 * Renders on top of icon artwork (last child of Svg).
 */
export const TrackIconValueBadge: React.FC<TrackIconValueBadgeProps> = ({
  viewBoxWidth,
  viewBoxHeight,
  value,
}) => {
  if (value === undefined || !Number.isFinite(value)) {
    return null;
  }
  const label = String(value);
  const bh = (VALUE_BADGE_H / BADGE_REF_VIEW_H) * viewBoxHeight;
  const charW = (VALUE_BADGE_CHAR_W / BADGE_REF_VIEW_W) * viewBoxWidth;
  const padX = (VALUE_BADGE_PAD_X / BADGE_REF_VIEW_W) * viewBoxWidth;
  const bw = label.length * charW + padX;
  const rightInset = (VALUE_BADGE_RIGHT_INSET / BADGE_REF_VIEW_W) * viewBoxWidth;
  const centerY = (VALUE_BADGE_CENTER_Y / BADGE_REF_VIEW_H) * viewBoxHeight;

  const tx = viewBoxWidth - rightInset - bw;
  const ty = centerY - bh / 2;

  return (
    <G transform={`translate(${tx} ${ty})`}>
      <Rect width={bw} height={bh} rx={bh / 2} fill="#614FC2" />
      <Text
        x={bw / 2}
        y={bh / 2 + bh * 0.17}
        fontSize={bh * 0.44}
        fontWeight="700"
        fill="white"
        textAnchor="middle"
      >
        {label}
      </Text>
    </G>
  );
};
