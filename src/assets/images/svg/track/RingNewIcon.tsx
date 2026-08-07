import React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

import { RING_NEW_LABEL_PATH, RING_NEW_OUTLINE_PATH } from './RingNewPaths';

import {
  TrackIconNumberBadge,
  TrackIconSelectedRing,
} from './TrackIconDecorations';

const VIEWBOX_W = 108;
const VIEWBOX_H = 113;

export type RingNewIconProps = SvgProps & {
  size?: number;
  number?: number;
  selected?: boolean;
};

export const RingNewIcon: React.FC<RingNewIconProps> = ({ size, width, height, number, selected = false, ...props }) => {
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
        fillRule="evenodd"
        clipRule="evenodd"
        d="M62.331 9.42646C64.3293 9.1574 66.2602 9.45003 67.4287 10.9186C68.632 12.4312 68.9992 14.4833 68.8057 16.7341C68.6112 18.9939 67.8436 21.5704 66.6299 24.278C64.2003 29.6977 59.9092 35.8114 54.4443 41.2663C49.9793 45.7231 44.3435 49.4944 39.1709 51.5046C36.5863 52.509 34.0642 53.0949 31.831 53.072C29.5902 53.0489 27.5585 52.408 26.1162 50.8708C24.4037 49.0455 24.3377 46.5876 25.04 44.1188C25.7427 41.6487 27.2663 38.9454 29.0869 36.3181C32.7374 31.0501 37.7829 25.8093 40.6074 22.9108C44.9216 18.4837 50.4972 14.3404 55.4521 11.8298C57.9235 10.5776 60.3035 9.69958 62.331 9.42646ZM62.8613 15.8815C60.2829 12.105 48.5829 22.6151 43.4346 27.611C38.3153 32.8964 27.9834 44.5709 30.6562 47.2741C33.9975 50.6529 43.4714 44.3676 51.3232 36.4636C59.3228 28.4107 64.8091 18.7345 62.8613 15.8815Z"
        fill="white"
      />
      <Path d={RING_NEW_OUTLINE_PATH} fill="black" />
      <Path
        d="M62.3455 27.1719C60.4995 30.514 55.4433 36.5494 50.8562 40.8987"
        stroke="#5ED4FF"
        strokeWidth={2}
        strokeLinecap="round"
        fill="none"
      />
      <Path
        d="M27.6157 45.5635C27.9294 43.3686 30.7514 37.829 34.2251 34.1863"
        stroke="#D9D9D9"
        strokeWidth={2}
        strokeLinecap="round"
        fill="none"
      />
      <Path
        d="M86.1853 66.802C81.9229 64.6164 71.9704 59.035 66.2597 54.1935C60.5489 49.352 57.4372 45.9785 56.5952 44.897M56.5952 44.897L61.4705 58.1172M56.5952 44.897L68.8042 47.5173"
        stroke="white"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <Path d={RING_NEW_LABEL_PATH} fill="#45359D" />
      <TrackIconNumberBadge
        viewBoxWidth={VIEWBOX_W}
        viewBoxHeight={VIEWBOX_H}
        number={number}
      />

    </Svg>
  );
};
