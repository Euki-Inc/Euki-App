import React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

import {
  RING_REMOVED_LABEL_PATH,
  RING_REMOVED_OUTLINE_PATH,
} from './RingRemovedPaths';

import {
  TrackIconNumberBadge,
  TrackIconSelectedRing,
} from './TrackIconDecorations';

const VIEWBOX_W = 108;
const VIEWBOX_H = 113;

export type RingRemovedIconProps = SvgProps & {
  size?: number;
  number?: number;
  selected?: boolean;
};

export const RingRemovedIcon: React.FC<RingRemovedIconProps> = ({ size, width, height, number, selected = false, ...props }) => {
  const w = width ?? (size !== undefined ? size : VIEWBOX_W);
  const widthNum = typeof width === 'number' ? width : undefined;
  const h =
    height ??
    (widthNum !== undefined
      ? Math.round((widthNum * VIEWBOX_H) / VIEWBOX_W)
      : size !== undefined
        ? Math.round((size * VIEWBOX_H) / VIEWBOX_W)
        : VIEWBOX_H);

  return (
    <Svg
      width={w}
      height={h}
      viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
      fill="none"
      {...props}
    >
      <TrackIconSelectedRing
        viewBoxWidth={VIEWBOX_W}
        viewBoxHeight={VIEWBOX_H}
        selected={selected}
      />

      <Path
        d="M49.5129 79.6303C40.2054 78.1157 32.1848 74.3167 25.9617 67.1699C24.6749 65.6944 24.1199 64.116 23.1277 62.5131C22.2878 61.1504 21.1975 59.9593 20.3085 58.6456C17.1257 53.9349 14.4047 47.3223 14.0412 41.5676C13.5648 34.0187 17.3026 26.5238 20.8045 20.0436C21.7083 18.3721 22.2829 17.6662 23.3979 16.2152C26.0059 12.8183 28.9087 5.98511 33.3734 4.51455C35.225 3.90182 35.9323 3.5685 37.6661 2.7793C46.6151 -1.28432 58.4423 -0.029451 67.6859 2.41167C74.3805 4.18123 78.0445 7.70565 82.8383 12.2889C85.2892 14.6369 86.964 16.6662 88.5505 19.6907C93.8845 29.8669 95.525 40.798 92.4798 51.9987C88.246 67.5669 71.296 78.7823 55.6426 79.9391C53.5939 80.413 51.5689 79.9655 49.5129 79.6303Z"
        fill="#5ED4FF"
      />
      <Path
        d="M50.8561 37.5193C54.0313 41.1057 61.9086 49.3611 68.0162 53.6912C74.1238 58.0214 78.1642 60.1983 79.4209 60.7454M79.4209 60.7454L65.4042 59.3045M79.4209 60.7454L73.8518 49.5691"
        stroke="white"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <Path
        d="M66.1418 12.9408C68.1401 12.6717 70.0709 12.9633 71.2395 14.432C72.4429 15.9446 72.81 17.9966 72.6164 20.2474C72.422 22.5073 71.6544 25.0836 70.4406 27.7913C68.011 33.2111 63.7202 39.3256 58.2551 44.7806C53.7901 49.2373 48.1542 53.0077 42.9817 55.0179C40.3971 56.0223 37.875 56.6082 35.6418 56.5853C33.4009 56.5622 31.3693 55.9214 29.927 54.3841C28.2145 52.5588 28.1485 50.1009 28.8508 47.6322C29.5535 45.162 31.0771 42.4587 32.8977 39.8314C36.5481 34.5634 41.5936 29.3227 44.4182 26.4242C48.7324 21.997 54.3089 17.8537 59.2639 15.3431C61.735 14.0911 64.1144 13.2139 66.1418 12.9408ZM66.6721 19.3949C64.0935 15.6188 52.3936 26.1285 47.2453 31.1243C42.1262 36.4096 31.7947 48.0839 34.467 50.7874C37.8083 54.1663 47.2821 47.881 55.134 39.9769C63.1336 31.924 68.6199 22.2478 66.6721 19.3949Z"
        fill="white"
      />
      <Path d={RING_REMOVED_OUTLINE_PATH} fill="black" />
      <Path
        d="M66.157 30.686C64.311 34.0281 59.2548 40.0635 54.6677 44.4129"
        stroke="#5ED4FF"
        strokeWidth={2}
        strokeLinecap="round"
        fill="none"
      />
      <Path
        d="M31.4272 49.0776C31.7409 46.8827 34.5629 41.3432 38.0366 37.7004"
        stroke="#D9D9D9"
        strokeWidth={2}
        strokeLinecap="round"
        fill="none"
      />
      <Path d={RING_REMOVED_LABEL_PATH} fill="#45359D" />
      <TrackIconNumberBadge
        viewBoxWidth={VIEWBOX_W}
        viewBoxHeight={VIEWBOX_H}
        number={number}
      />

    </Svg>
  );
};
