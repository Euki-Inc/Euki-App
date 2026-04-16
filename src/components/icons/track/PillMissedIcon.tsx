import React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

import { PILL_MISSED_LABEL_PATH } from './PillMissedLabelPath';

import {
  TrackIconNumberBadge,
  TrackIconSelectedRing,
} from './TrackIconDecorations';

const VIEWBOX_W = 108;
const VIEWBOX_H = 113;

export type PillMissedIconProps = SvgProps & {
  size?: number;
  number?: number;
  selected?: boolean;
};

export const PillMissedIcon: React.FC<PillMissedIconProps> = ({ size, width, height, number, selected = false, ...props }) => {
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
        d="M49.5127 79.4853C40.2052 77.9707 32.1845 74.1717 25.9615 67.0248C24.6746 65.5494 24.1196 63.971 23.1275 62.3681C22.2876 61.0054 21.1972 59.8142 20.3082 58.5005C17.1255 53.7899 14.4045 47.1773 14.041 41.4225C13.5646 33.8737 17.3023 26.3788 20.8043 19.8986C21.708 18.227 22.2827 17.5212 23.3976 16.0702C26.0057 12.6733 28.9085 5.84009 33.3731 4.36953C35.2248 3.7568 35.9321 3.42348 37.6659 2.63428C46.6148 -1.42934 58.442 -0.174471 67.6857 2.26665C74.3802 4.03621 78.0443 7.56063 82.838 12.1439C85.2889 14.4918 86.9638 16.5212 88.5502 19.5456C93.8843 29.7218 95.5247 40.653 92.4795 51.8537C88.2457 67.4219 71.2957 78.6373 55.6424 79.7941C53.5936 80.268 51.5686 79.8205 49.5127 79.4853Z"
        fill="#5ED4FF"
      />
      <Path
        d="M43.8306 77.754C57.9276 69.6697 78.8715 58.8849 92.5825 30.0044"
        fill="none"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M71.4927 44.8405C75.8658 39.8921 85.5832 28.2989 88.9665 19.3228"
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
        d="M49.8375 45.3065C49.5326 47.0067 47.4146 48.5193 45.6478 48.2024C43.8811 47.8855 42.8019 45.9989 43.3155 44.3487C43.8372 42.6725 45.3062 41.4922 47.0729 41.8091C48.8396 42.126 50.1425 43.6063 49.8375 45.3065Z"
        fill="white"
        stroke="black"
        strokeWidth={2}
      />
      <Path
        d="M22.3508 68.5444L85.6482 8.632"
        fill="none"
        stroke="white"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M85.6489 68.5444L22.3515 8.632"
        fill="none"
        stroke="white"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path d={PILL_MISSED_LABEL_PATH} fill="#45359D" />
      <TrackIconNumberBadge
        viewBoxWidth={VIEWBOX_W}
        viewBoxHeight={VIEWBOX_H}
        number={number}
      />

    </Svg>
  );
};
