import React from 'react';
import { G, Path, Rect, Text } from 'react-native-svg';

const SELECT_RING_SIZE = 84;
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

const SELECTED_RING_PATH =
  'M42 3C63.5391 3 81 20.4609 81 42C81 63.5391 63.5391 81 42 81C20.4609 81 3 63.5391 3 42C3 20.4609 20.4609 3 42 3Z';

export type TrackIconSelectedRingProps = {
  viewBoxWidth: number;
  viewBoxHeight: number;
  selected?: boolean;
};

/** Renders behind icon artwork (first child of Svg). */
export const TrackIconSelectedRing: React.FC<TrackIconSelectedRingProps> = ({
  viewBoxWidth,
  viewBoxHeight,
  selected = false,
}) => {
  if (!selected) {
    return null;
  }
  const tx = (viewBoxWidth - SELECT_RING_SIZE) / 2;
  const ty = (viewBoxHeight - SELECT_RING_SIZE) / 2;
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
  if (number === undefined || !Number.isFinite(number)) {
    return null;
  }
  const n = Math.floor(number);
  if (n < 0) {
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
