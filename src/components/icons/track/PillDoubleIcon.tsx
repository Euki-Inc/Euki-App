import React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

import { PILL_DOUBLE_LABEL_PATH } from './PillDoubleLabelPath';

import {
  TrackIconNumberBadge,
  TrackIconSelectedRing,
} from './TrackIconDecorations';

const VIEWBOX_W = 108;
const VIEWBOX_H = 113;

export type PillDoubleIconProps = SvgProps & {
  size?: number;
  number?: number;
  selected?: boolean;
};

export const PillDoubleIcon: React.FC<PillDoubleIconProps> = ({ size, width, height, number, selected = false, ...props }) => {
  const w =
    width ?? (size !== undefined ? size : VIEWBOX_W);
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
        d="M49.5129 79.4853C40.2054 77.9707 32.1848 74.1717 25.9617 67.0248C24.6749 65.5494 24.1199 63.971 23.1277 62.3681C22.2878 61.0054 21.1975 59.8142 20.3085 58.5005C17.1257 53.7899 14.4047 47.1773 14.0412 41.4225C13.5648 33.8737 17.3026 26.3788 20.8045 19.8986C21.7083 18.227 22.2829 17.5212 23.3979 16.0702C26.0059 12.6733 28.9087 5.84009 33.3734 4.36953C35.225 3.7568 35.9323 3.42348 37.6661 2.63428C46.6151 -1.42934 58.4423 -0.174471 67.6859 2.26665C74.3805 4.03621 78.0445 7.56063 82.8383 12.1439C85.2892 14.4918 86.964 16.5212 88.5505 19.5456C93.8845 29.7218 95.525 40.653 92.4798 51.8537C88.246 67.4219 71.296 78.6373 55.6426 79.7941C53.5939 80.268 51.5689 79.8205 49.5129 79.4853Z"
        fill="#5ED4FF"
      />
      <Path
        d="M43.8306 77.7535C57.9276 69.6692 78.8715 58.8844 92.5825 30.0039"
        fill="none"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M71.4924 44.84C75.8656 39.8917 85.583 28.2984 88.9663 19.3223"
        fill="none"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M65.8071 36.4593C69.7772 32.9207 77.5419 22.4985 81.892 10.6914"
        fill="none"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M56.9263 29.3555C60.8964 25.8168 69.0302 18.2868 74.0361 4.30475M64.7168 2.49219C60.3667 14.2993 41.3057 32.5332 37.7541 29.3555C34.4743 26.421 48.1458 17.0784 48.1458 10.0011C48.1458 5.05811 43.8735 8.49066 40.8095 11.5546C38.0476 14.3165 30.2644 20.0481 27.6906 23.379C25.1167 26.7099 18.887 37.2748 15.0029 48.8402"
        fill="none"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M46.9263 41.6085C46.9263 43.3745 45.1337 45.2792 43.3635 45.2792C41.5933 45.2792 40.2172 43.5754 40.4284 41.822C40.643 40.0408 41.8635 38.5879 43.6336 38.5879C45.4038 38.5879 46.9263 39.8425 46.9263 41.6085Z"
        fill="white"
        stroke="black"
        strokeWidth={2}
      />
      <Path
        d="M58.4962 45.1107C58.1912 46.8109 56.0733 48.3235 54.3065 48.0066C52.5398 47.6897 51.4605 45.8031 51.9742 44.1529C52.4959 42.4767 53.9649 41.2964 55.7316 41.6133C57.4983 41.9302 58.8012 43.4105 58.4962 45.1107Z"
        fill="white"
        stroke="black"
        strokeWidth={2}
      />
      <Path d={PILL_DOUBLE_LABEL_PATH} fill="#45359D" />
      <TrackIconNumberBadge
        viewBoxWidth={VIEWBOX_W}
        viewBoxHeight={VIEWBOX_H}
        number={number}
      />

    </Svg>
  );
};
