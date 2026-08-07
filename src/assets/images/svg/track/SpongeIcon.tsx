import React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

import { SPONGE_LABEL_PATH } from './SpongeLabelPath';

import {
  TrackIconNumberBadge,
  TrackIconSelectedRing,
} from './TrackIconDecorations';

const VIEWBOX_W = 108;
const VIEWBOX_H = 114;

export type SpongeIconProps = SvgProps & {
  size?: number;
  number?: number;
  selected?: boolean;
};

export const SpongeIcon: React.FC<SpongeIconProps> = ({ size, width, height, number, selected = false, ...props }) => {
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
        d="M49.5127 79.4853C40.2052 77.9707 32.1845 74.1717 25.9615 67.0248C24.6746 65.5494 24.1196 63.971 23.1275 62.3681C22.2876 61.0054 21.1972 59.8142 20.3082 58.5005C17.1255 53.7899 14.4045 47.1773 14.041 41.4225C13.5646 33.8737 17.3023 26.3788 20.8043 19.8986C21.708 18.227 22.2827 17.5212 23.3976 16.0702C26.0057 12.6733 28.9085 5.84009 33.3731 4.36953C35.2248 3.7568 35.9321 3.42348 37.6659 2.63428C46.6148 -1.42934 58.442 -0.174471 67.6857 2.26665C74.3802 4.03621 78.0443 7.56063 82.838 12.1439C85.2889 14.4918 86.9638 16.5212 88.5502 19.5456C93.8843 29.7218 95.5247 40.653 92.4795 51.8537C88.2457 67.4219 71.2957 78.6373 55.6424 79.7941C53.5936 80.268 51.5686 79.8205 49.5127 79.4853Z"
        fill="#5ED4FF"
      />
      <Path
        d="M44.7158 64.9088C39.3981 63.3248 36.6249 56.9856 35.7197 53.1387L40.0658 54.2305C40.5287 55.3626 41.6417 58.9213 43.5125 59.9305C45.851 61.192 50.2358 62.9459 54.6936 57.9765C59.1514 53.0071 65.8533 45.4744 68.7033 43.4282C71.5534 41.3819 78.4443 36.8838 78.4443 29.3295C78.4443 26.1331 72.4519 23.7754 70.1133 23.8485C68.2425 23.907 66.5073 21.1503 65.8735 19.7646C67.5707 20.3304 78.7718 20.6698 81.7136 27.7979C83.5811 32.323 78.5456 40.9225 73.1147 44.543C67.6838 48.1636 62.0267 54.8391 57.8404 59.9305C53.6541 65.0219 48.1872 65.9428 44.7158 64.9088Z"
        fill="#F3F6F6"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M37.1649 36.3787C33.3871 41.0408 32.5854 47.1568 33.4546 49.1321L35.2328 52.0952C35.8057 53.1102 38.203 54.9833 40.6847 54.7026C45.9646 54.1054 56.049 50.8833 64.9813 37.9148C73.9136 24.9463 67.4702 21.0559 64.9813 19.0411C62.4924 17.0262 58.4735 17.9367 55.2735 19.4775C52.0734 21.0182 43.1376 29.0083 37.1649 36.3787Z"
        fill="#D9D9D9"
      />
      <Path
        d="M36.4164 37.1302C32.6243 41.6191 32.2543 47.3631 33.0127 48.3024C33.0127 48.3024 40.1385 52.3978 53.7025 40.4187C68.2975 27.5292 63.3278 18.7838 63.3278 18.7838C62.4237 17.8263 58.3957 18.2684 55.1957 19.8091C48.6508 22.9603 41.5885 31.0079 36.4164 37.1302Z"
        fill="white"
      />
      <Path
        d="M50.2732 34.4122C46.8147 37.9444 42.9069 39.9193 41.8228 38.8578C40.7387 37.7963 43.4475 35.0519 46.9059 31.5198C50.3644 27.9876 53.2629 25.0053 54.347 26.0668C55.4311 27.1283 53.7316 30.8801 50.2732 34.4122Z"
        fill="#D9D9D9"
      />
      <Path
        d="M42.0291 38.445C45.2316 39.0516 54.1681 32.4936 54.1681 26.7188"
        fill="none"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M37.0828 48.8322C39.7504 48.8322 44.8305 47.8047 48.404 44.8618"
        fill="none"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M54.8708 38.644C59.6685 34.5429 63.8851 28.1031 63.1951 21.2799"
        fill="none"
        stroke="#5ED4FF"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M33.4522 49.1319C32.583 47.1565 31.5147 43.5778 35.2305 38.3967C40.2977 31.3315 50.8845 21.691 54.677 19.502C57.6024 17.8135 62.49 17.026 64.9789 19.0408C67.4678 21.0557 73.9112 24.946 64.9789 37.9145C56.0466 50.8831 45.8687 54.2271 40.5888 54.8243C38.107 55.105 35.8033 53.1099 35.2303 52.0949"
        fill="none"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path d={SPONGE_LABEL_PATH} fill="#45359D" />
      <TrackIconNumberBadge
        viewBoxWidth={VIEWBOX_W}
        viewBoxHeight={VIEWBOX_H}
        number={number}
      />

    </Svg>
  );
};
