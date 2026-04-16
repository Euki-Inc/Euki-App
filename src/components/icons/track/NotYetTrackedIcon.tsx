import React from 'react';
import Svg, { G, Path, SvgProps } from 'react-native-svg';

const VIEWBOX_W = 120;
const VIEWBOX_H = 120;

const STROKE_MAIN = 3.075;

export type NotYetTrackedIconProps = SvgProps & {
  size?: number;
};

export const NotYetTrackedIcon: React.FC<NotYetTrackedIconProps> = ({
  size,
  width,
  height,
  ...props
}) => {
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
      <G transform="rotate(20 60 60)">
        <Path
          d="M53.2694 119.228C39.3081 116.956 27.2771 111.258 17.9426 100.537C16.0123 98.3241 15.1798 95.9565 13.6916 93.5521C12.4318 91.5081 10.7962 89.7214 9.46269 87.7508C4.6886 80.6848 0.607047 70.7659 0.0618576 62.1338C-0.652783 50.8106 4.95383 39.5682 10.2068 29.8478C11.5624 27.3405 12.4244 26.2818 14.0968 24.1053C18.0089 19.0099 22.3631 8.76013 29.06 6.5543C31.8376 5.63521 32.8985 5.13522 35.4992 3.95142C48.9226 -2.14401 66.6634 -0.261706 80.5289 3.39997C90.5707 6.05431 96.0668 11.3409 103.257 18.2158C106.934 21.7377 109.446 24.7818 111.826 29.3184C119.827 44.5828 122.287 60.9794 117.72 77.7805C111.369 101.133 85.9439 117.956 62.464 119.691C59.3908 120.402 56.3533 119.731 53.2694 119.228Z"
          fill="#FFBF38"
        />
        <Path
          d="M41.081 55.0614C42.3175 52.5888 43.554 50.1152 45.9147 48.4276"
          stroke="black"
          strokeWidth={STROKE_MAIN}
          strokeLinecap="round"
        />
        <Path
          d="M13.5409 87.775C13.5409 86.3108 14.103 84.3993 15.4519 83.0508"
          stroke="black"
          strokeWidth={STROKE_MAIN}
          strokeLinecap="round"
        />
        <Path
          d="M35.9151 93.2128C37.9298 90.4562 35.9153 87.5207 33.6817 86.7088C29.8948 85.3322 21.5872 87.6294 23.1236 91.84C24.66 96.0507 33.8384 96.0539 35.9151 93.2128Z"
          fill="#765B5B"
          stroke="black"
          strokeWidth={STROKE_MAIN}
          strokeLinecap="round"
        />
        <Path
          d="M67.6125 59.5183C69.3901 55.6846 66.3977 52.5607 63.6015 52.083C58.8607 51.2732 48.6139 55.6616 51.3169 60.4543C54.0199 65.247 65.7804 63.4697 67.6125 59.5183Z"
          fill="#765B5B"
          stroke="black"
          strokeWidth={STROKE_MAIN}
          strokeLinecap="round"
        />
        <Path
          d="M36.5715 76.2428C43.7905 80.1864 46.13 82.2585 52.1033 86.9175"
          stroke="black"
          strokeWidth={STROKE_MAIN}
          strokeLinecap="round"
        />
        <Path
          d="M78.4519 81.6351C73.8051 88.4229 70.4412 92.6134 64.8567 95.8896"
          stroke="black"
          strokeWidth={STROKE_MAIN}
          strokeLinecap="round"
        />
      </G>
    </Svg>
  );
};
