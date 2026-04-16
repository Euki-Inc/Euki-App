import React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

import { DIAPHRAGM_LABEL_PATH } from './DiaphragmLabelPath';

import {
  TrackIconNumberBadge,
  TrackIconSelectedRing,
} from './TrackIconDecorations';

const VIEWBOX_W = 108;
const VIEWBOX_H = 113;

export type DiaphragmIconProps = SvgProps & {
  size?: number;
  number?: number;
  selected?: boolean;
};

export const DiaphragmIcon: React.FC<DiaphragmIconProps> = ({ size, width, height, number, selected = false, ...props }) => {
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
        d="M49.4107 79.4853C40.1031 77.9707 32.0825 74.1717 25.8594 67.0248C24.5726 65.5494 24.0176 63.971 23.0254 62.3681C22.1856 61.0054 21.0952 59.8142 20.2062 58.5005C17.0234 53.7899 14.3024 47.1773 13.9389 41.4225C13.4625 33.8737 17.2003 26.3788 20.7022 19.8986C21.606 18.227 22.1806 17.5212 23.2956 16.0702C25.9036 12.6733 28.8064 5.84009 33.2711 4.36953C35.1228 3.7568 35.83 3.42348 37.5638 2.63428C46.5128 -1.42934 58.34 -0.174471 67.5836 2.26665C74.2782 4.03621 77.9422 7.56063 82.736 12.1439C85.1869 14.4918 86.8617 16.5212 88.4482 19.5456C93.7822 29.7218 95.4227 40.653 92.3775 51.8537C88.1437 67.4219 71.1937 78.6373 55.5403 79.7941C53.4916 80.268 51.4666 79.8205 49.4107 79.4853Z"
        fill="#5ED4FF"
      />
      <Path
        d="M44.5507 28.9437C55.1127 18.1697 68.717 7.97827 73.8111 12.0472C79.3832 16.498 77.3812 23.0085 75.9593 27.3425C75.9594 29.633 75.9527 34.8333 75.9256 37.3098C75.8916 40.4055 74.041 46.6377 64.7949 55.19C57.3981 62.0319 48.0349 63.5975 41.0175 62.013C37.5068 62.1809 32.8274 62.4691 29.2731 59.3613C24.8303 55.4765 32.3659 41.373 44.5507 28.9437Z"
        fill="#D9D9D9"
      />
      <Path
        d="M61.7944 44.0988C75.3324 32.4967 79.6861 19.0346 75.1103 13.1507C71.4656 8.46392 56.3642 16.8341 46.5339 27.1554C39.982 34.0346 22.6707 52.0234 29.0213 58.9488C37.3136 67.9915 50.6689 53.6333 61.7944 44.0988Z"
        fill="white"
      />
      <Path
        d="M60.1651 47.5476C73.7031 35.9455 79.6864 19.0351 75.1106 13.1512C71.4659 8.46445 56.3645 16.8347 46.5342 27.156C39.9823 34.0352 22.671 52.024 29.0216 58.9494C37.3139 67.9921 49.0396 57.0821 60.1651 47.5476Z"
        fill="white"
      />
      <Path
        d="M58.4448 42.3297C68.6836 31.8489 74.9787 20.0416 72.4763 16.3194C69.1638 11.3922 54.9052 24.2752 48.3154 30.7771C41.7634 37.6563 29.5174 52.2967 32.9492 55.825C37.239 60.2353 48.395 52.6171 58.4448 42.3297Z"
        fill="#D9D9D9"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M39.5993 61.6426C36.0886 61.8105 32.8274 62.4691 29.2731 59.3613C24.8302 55.4765 32.3659 41.373 44.5506 28.9437C55.1126 18.1697 68.7169 7.9783 73.811 12.0472C79.3831 16.498 77.3811 23.0086 75.9593 27.3425M39.5993 61.6426C46.6167 63.2271 57.3981 62.0319 64.7949 55.19C73.9934 46.6816 76.4206 39.141 75.9593 27.3425M39.5993 61.6426C44.5832 60.1599 49.0094 57.433 50.3814 56.1779M75.9593 27.3425L74.1483 30.6961"
        fill="none"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M71.0493 35.0991C68.4276 39.8458 59.3302 50.0253 54.2982 53.0912"
        fill="none"
        stroke="#5ED4FF"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path d={DIAPHRAGM_LABEL_PATH} fill="#45359D" />
      <TrackIconNumberBadge
        viewBoxWidth={VIEWBOX_W}
        viewBoxHeight={VIEWBOX_H}
        number={number}
      />

    </Svg>
  );
};
