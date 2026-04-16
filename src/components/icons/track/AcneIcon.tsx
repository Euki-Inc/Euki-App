import React from 'react';
import Svg, {
  Defs,
  Ellipse,
  FeBlend,
  FeFlood,
  FeGaussianBlur,
  Filter,
  G,
  Path,
  SvgProps,
} from 'react-native-svg';

import {
  TrackIconNumberBadge,
  TrackIconSelectedRing,
} from './TrackIconDecorations';

const VIEWBOX_W = 108;
const VIEWBOX_H = 113;

const FILTER0_ID = 'acneIcon_filter0';
const FILTER1_ID = 'acneIcon_filter1';
const FILTER2_ID = 'acneIcon_filter2';
const FILTER3_ID = 'acneIcon_filter3';
const FILTER4_ID = 'acneIcon_filter4';
const FILTER5_ID = 'acneIcon_filter5';

export type AcneIconProps = SvgProps & {
  size?: number;
  number?: number;
  selected?: boolean;
};

export const AcneIcon: React.FC<AcneIconProps> = ({ size, width, height, number, selected = false, ...props }) => {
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
        d="M49.5132 79.4853C40.2057 77.9706 32.185 74.1717 25.962 67.0248C24.6751 65.5493 24.1201 63.9709 23.128 62.368C22.2881 61.0053 21.1977 59.8142 20.3087 58.5005C17.126 53.7898 14.4049 47.1773 14.0415 41.4225C13.5651 33.8737 17.3028 26.3788 20.8048 19.8985C21.7085 18.227 22.2832 17.5212 23.3981 16.0702C26.0062 12.6732 28.9089 5.84008 33.3736 4.36953C35.2253 3.7568 35.9325 3.42348 37.6663 2.63428C46.6153 -1.42934 58.4425 -0.17447 67.6861 2.26664C74.3807 4.03621 78.0447 7.56063 82.8385 12.1438C85.2894 14.4918 86.9642 16.5212 88.5507 19.5456C93.8847 29.7218 95.5252 40.6529 92.48 51.8536C88.2461 67.4218 71.2962 78.6372 55.6428 79.7941C53.5941 80.2679 51.5691 79.8204 49.5132 79.4853Z"
        fill="#A16749"
      />
      <G filter={`url(#${FILTER0_ID})`}>
        <Ellipse
          cx={25.4528}
          cy={36.2505}
          rx={2.39238}
          ry={2.4894}
          fill="#FF544F"
          fillOpacity={0.55}
          transform="rotate(-45.7081 25.4528 36.2505)"
        />
      </G>
      <G filter={`url(#${FILTER1_ID})`}>
        <Ellipse
          cx={56.786}
          cy={64.7842}
          rx={2.39238}
          ry={2.4894}
          fill="#FF544F"
          fillOpacity={0.55}
          transform="rotate(-45.7081 56.786 64.7842)"
        />
      </G>
      <G filter={`url(#${FILTER2_ID})`}>
        <Ellipse
          cx={82.1195}
          cy={36.5176}
          rx={2.39238}
          ry={2.4894}
          fill="#FF544F"
          fillOpacity={0.55}
          transform="rotate(-45.7081 82.1195 36.5176)"
        />
      </G>
      <Path
        d="M53.0003 21.9336C53.0003 23.8669 52.8006 26.4669 52.6671 28.4003C52.5254 30.4524 52.4671 32.3336 52.3337 34.1336"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M65.398 25.5926C65.4309 24.9346 66.3331 23.763 67.4674 23.4723C68.4725 23.4105 68.9233 23.4427 69.8028 23.9511C71.4292 25.098 71.0452 27.2424 69.5356 28.1916C69.171 28.4209 68.2489 28.6219 67.5932 28.4534C66.1774 28.0897 65.3043 27.4652 65.398 25.5926Z"
        fill="#765B5B"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M37.3351 26.0665C37.3665 25.3912 38.2246 24.1888 39.3036 23.8904C40.2597 23.8269 40.6885 23.8601 41.5251 24.3818C43.0722 25.5589 42.7069 27.7597 41.2709 28.7339C40.9241 28.9692 40.047 29.1755 39.4233 29.0026C38.0765 28.6293 37.246 27.9884 37.3351 26.0665Z"
        fill="#765B5B"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M65.3335 13.0667C67.3434 11.6445 68.8767 11.3601 70.9335 12.2134"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M36.0669 15.2666C37.3336 14.3333 39.0002 13.8666 41.3336 13.9999"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M50.8003 45.8667C51.8573 45.3739 52.9142 44.8811 53.9643 44.5656C55.0143 44.2501 56.0253 44.1269 57.067 44"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M82.2871 36.4434V36.616"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M56.9126 65.0974L57.0852 64.9248"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <G filter={`url(#${FILTER3_ID})`}>
        <Ellipse
          cx={54.6527}
          cy={13.0508}
          rx={2.39238}
          ry={2.4894}
          fill="#FF544F"
          fillOpacity={0.55}
          transform="rotate(-45.7081 54.6527 13.0508)"
        />
      </G>
      <Path
        d="M54.7793 13.364L54.9519 13.1914"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <G filter={`url(#${FILTER4_ID})`}>
        <Ellipse
          cx={64.6527}
          cy={36.2505}
          rx={2.39238}
          ry={2.4894}
          fill="#FF544F"
          fillOpacity={0.55}
          transform="rotate(-45.7081 64.6527 36.2505)"
        />
      </G>
      <Path
        d="M64.7793 36.5642L64.9519 36.3916"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M25.3335 36.4392V36.2666"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <G filter={`url(#${FILTER5_ID})`}>
        <Ellipse
          cx={30.3861}
          cy={45.8506}
          rx={2.39238}
          ry={2.4894}
          fill="#FF544F"
          fillOpacity={0.55}
          transform="rotate(-45.7081 30.3861 45.8506)"
        />
      </G>
      <Path
        d="M30.2668 46.0393V45.8667"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M40.248 103L43.3652 94.5449H44.1738V95.9102H43.8398L41.3555 103H40.248ZM41.6602 100.58L41.9883 99.6836H45.8086L46.1367 100.58H41.6602ZM46.418 103L43.9336 95.9102V94.5449H44.4082L47.5254 103H46.418ZM51.1113 103.111C50.5215 103.111 50.0098 102.977 49.5762 102.707C49.1426 102.438 48.8066 102.057 48.5684 101.564C48.3301 101.072 48.2109 100.492 48.2109 99.8242V99.8125C48.2109 99.1562 48.3281 98.5859 48.5625 98.1016C48.8008 97.6172 49.1367 97.2422 49.5703 96.9766C50.0039 96.707 50.5156 96.5723 51.1055 96.5723C51.6172 96.5723 52.0586 96.6621 52.4297 96.8418C52.8008 97.0215 53.0977 97.2637 53.3203 97.5684C53.543 97.8691 53.6855 98.207 53.748 98.582L53.7539 98.6172H52.7402L52.7344 98.5996C52.6562 98.2871 52.4785 98.0215 52.2012 97.8027C51.9238 97.584 51.5586 97.4746 51.1055 97.4746C50.7266 97.4746 50.3984 97.5703 50.1211 97.7617C49.8438 97.9531 49.6289 98.2246 49.4766 98.5762C49.3281 98.9238 49.2539 99.3359 49.2539 99.8125V99.8242C49.2539 100.309 49.3301 100.73 49.4824 101.09C49.6348 101.445 49.8496 101.721 50.127 101.916C50.4043 102.111 50.7305 102.209 51.1055 102.209C51.5312 102.209 51.8789 102.117 52.1484 101.934C52.418 101.75 52.6113 101.482 52.7285 101.131L52.7402 101.096L53.748 101.09L53.7363 101.154C53.6504 101.533 53.498 101.871 53.2793 102.168C53.0605 102.461 52.7715 102.691 52.4121 102.859C52.0527 103.027 51.6191 103.111 51.1113 103.111ZM55.2422 103V96.6836H56.2617V97.6328H56.3555C56.5156 97.2969 56.7461 97.0371 57.0469 96.8535C57.3477 96.666 57.7305 96.5723 58.1953 96.5723C58.9062 96.5723 59.4512 96.7754 59.8301 97.1816C60.2129 97.584 60.4043 98.1602 60.4043 98.9102V103H59.3848V99.1562C59.3848 98.5859 59.2637 98.1641 59.0215 97.8906C58.7832 97.6133 58.4121 97.4746 57.9082 97.4746C57.5723 97.4746 57.2812 97.5469 57.0352 97.6914C56.7891 97.8359 56.5977 98.041 56.4609 98.3066C56.3281 98.5723 56.2617 98.8906 56.2617 99.2617V103H55.2422ZM64.8281 103.111C64.2266 103.111 63.709 102.979 63.2754 102.713C62.8457 102.447 62.5137 102.072 62.2793 101.588C62.0488 101.1 61.9336 100.525 61.9336 99.8652V99.8594C61.9336 99.207 62.0488 98.6348 62.2793 98.1426C62.5137 97.6504 62.8438 97.2656 63.2695 96.9883C63.6953 96.7109 64.1934 96.5723 64.7637 96.5723C65.3379 96.5723 65.8301 96.7051 66.2402 96.9707C66.6543 97.2363 66.9707 97.6074 67.1895 98.084C67.4121 98.5566 67.5234 99.1074 67.5234 99.7363V100.135H62.4609V99.3203H67.002L66.498 100.064V99.6602C66.498 99.1641 66.4238 98.7559 66.2754 98.4355C66.127 98.1152 65.9219 97.877 65.6602 97.7207C65.3984 97.5605 65.0977 97.4805 64.7578 97.4805C64.418 97.4805 64.1133 97.5645 63.8438 97.7324C63.5781 97.8965 63.3672 98.1406 63.2109 98.4648C63.0547 98.7891 62.9766 99.1875 62.9766 99.6602V100.064C62.9766 100.514 63.0527 100.898 63.2051 101.219C63.3574 101.535 63.5742 101.779 63.8555 101.951C64.1367 102.119 64.4688 102.203 64.8516 102.203C65.1367 102.203 65.3848 102.164 65.5957 102.086C65.8066 102.008 65.9805 101.908 66.1172 101.787C66.2539 101.666 66.3496 101.543 66.4043 101.418L66.4277 101.365H67.4473L67.4355 101.412C67.3809 101.627 67.2832 101.836 67.1426 102.039C67.0059 102.238 66.8281 102.42 66.6094 102.584C66.3906 102.744 66.1309 102.873 65.8301 102.971C65.5332 103.064 65.1992 103.111 64.8281 103.111Z"
        fill="#45359D"
      />
      <Defs>
        <Filter
          id={FILTER0_ID}
          x={20.8769}
          y={31.6772}
          width={9.15167}
          height={9.14703}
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
            stdDeviation={1.06667}
            result="acneIcon_blur0"
          />
        </Filter>
        <Filter
          id={FILTER1_ID}
          x={52.2102}
          y={60.2109}
          width={9.15167}
          height={9.14703}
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
            stdDeviation={1.06667}
            result="acneIcon_blur1"
          />
        </Filter>
        <Filter
          id={FILTER2_ID}
          x={77.5437}
          y={31.9443}
          width={9.15167}
          height={9.14703}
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
            stdDeviation={1.06667}
            result="acneIcon_blur2"
          />
        </Filter>
        <Filter
          id={FILTER3_ID}
          x={50.0769}
          y={8.47751}
          width={9.15167}
          height={9.14703}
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
            stdDeviation={1.06667}
            result="acneIcon_blur3"
          />
        </Filter>
        <Filter
          id={FILTER4_ID}
          x={60.0769}
          y={31.6772}
          width={9.15167}
          height={9.14703}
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
            stdDeviation={1.06667}
            result="acneIcon_blur4"
          />
        </Filter>
        <Filter
          id={FILTER5_ID}
          x={25.8103}
          y={41.2773}
          width={9.15167}
          height={9.14703}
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
            stdDeviation={1.06667}
            result="acneIcon_blur5"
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
