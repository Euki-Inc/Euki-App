import React from 'react';
import Svg, {
  Defs,
  FeBlend,
  FeFlood,
  FeGaussianBlur,
  Filter,
  G,
  Path,
  SvgProps,
  Text as SvgText,
} from 'react-native-svg';

import {
  TrackIconNumberBadge,
  TrackIconSelectedRing,
} from './TrackIconDecorations';

const VIEWBOX_W = 108;
const VIEWBOX_H = 113;

const FILTER0_ID = 'basalTemperatureIcon_filter0';

const FACE_D =
  'M49.5132 79.4853C40.2057 77.9706 32.185 74.1717 25.962 67.0248C24.6751 65.5493 24.1201 63.9709 23.128 62.368C22.2881 61.0053 21.1977 59.8142 20.3087 58.5005C17.126 53.7898 14.4049 47.1773 14.0415 41.4225C13.5651 33.8737 17.3028 26.3788 20.8048 19.8985C21.7085 18.227 22.2832 17.5212 23.3981 16.0702C26.0062 12.6732 28.9089 5.84008 33.3736 4.36953C35.2253 3.7568 35.9325 3.42348 37.6663 2.63428C46.6153 -1.42934 58.4425 -0.17447 67.6861 2.26664C74.3807 4.03621 78.0447 7.56063 82.8385 12.1438C85.2894 14.4918 86.9642 16.5212 88.5507 19.5456C93.8847 29.7218 95.5252 40.6529 92.48 51.8536C88.2461 67.4218 71.2962 78.6372 55.6428 79.7941C53.5941 80.2679 51.5691 79.8204 49.5132 79.4853Z';

const MERCURY_D =
  'M52.2651 30.6649C52.2651 29.4396 53.1025 29.0667 53.9537 29.0667C54.8048 29.0666 55.4669 29.5461 55.4669 30.6649V50.1333C57.4883 51.1988 59.6991 52.8903 59.2669 55.8666C58.8346 58.8429 56.2471 60.0133 53.8002 60.0666C51.3532 60.1199 48.949 58.5333 48.6875 55.87C48.3684 52.6202 52.2669 50.8794 52.2669 50.4C52.2669 49.9205 52.2651 31.8902 52.2651 30.6649Z';

/** Stroke outline aligned with the mercury path and bulb (replaces the exported filled outline path). */
const THERMOMETER_OUTLINE_D =
  'M50.5 18.6667C50.5 16.85 52.05 15.5 54 15.5C55.95 15.5 57.5 16.85 57.5 18.6667V48.5C60 50 61.5 52.7 61.5 56C61.5 60.5 58 63.5 54 63.5C50 63.5 46.5 60.5 46.5 56C46.5 52.7 48 50 50.5 48.5V18.6667Z';

export type BasalTemperatureIconProps = SvgProps & {
  size?: number;
  number?: number;
  selected?: boolean;
};

export const BasalTemperatureIcon: React.FC<BasalTemperatureIconProps> = ({ size, width, height, number, selected = false, ...props }) => {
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

      <Path d={FACE_D} fill="#A16749" />
      <G filter={`url(#${FILTER0_ID})`}>
        <Path d={MERCURY_D} fill="#FF544F" fillOpacity={0.8} />
      </G>
      <Path
        d={THERMOMETER_OUTLINE_D}
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M61.2668 39.9333C61.8002 40.2 66.7335 39.9333 66.7335 39.9333M61.6002 44.1333H63.4668"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M61.5334 35.3999H63.4001"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M61.2002 30.3333C61.2002 30.3333 62.9365 30.0667 64.0669 30.0667C65.1972 30.0667 66.9335 30.3333 66.9335 30.3333"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M61.667 25.5334H63.5337"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M61.3335 20.4666C61.3335 20.4666 66.4668 20.2666 66.7335 20.4666"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <SvgText
        x={54}
        y={100}
        fill="#45359D"
        fontSize={8.25}
        fontWeight="600"
        textAnchor="middle"
      >
        BASAL
      </SvgText>
      <SvgText
        x={54}
        y={108}
        fill="#45359D"
        fontSize={8.25}
        fontWeight="600"
        textAnchor="middle"
      >
        TEMP
      </SvgText>
      <Defs>
        <Filter
          id={FILTER0_ID}
          x={48.1356}
          y={28.5333}
          width={11.7193}
          height={32.0679}
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <FeFlood floodOpacity={0} result="BackgroundImageFix" />
          <FeBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <FeGaussianBlur
            stdDeviation={0.266666}
            result="basalTemperatureIcon_blur0"
          />
        </Filter>
      </Defs>
      <TrackIconNumberBadge
        viewBoxWidth={VIEWBOX_W}
        viewBoxHeight={VIEWBOX_H}
        number={number}
      />

    </Svg>
  );
};
