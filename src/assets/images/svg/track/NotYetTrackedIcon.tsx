import React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

const VIEWBOX_W = 80;
const VIEWBOX_H = 81;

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
      <Path
        d="M44.4871 79.4853C53.7946 77.9707 61.8152 74.1717 68.0383 67.0248C69.3251 65.5494 69.8801 63.971 70.8723 62.3681C71.7122 61.0054 72.8025 59.8142 73.6915 58.5005C76.8743 53.7899 79.5953 47.1773 79.9588 41.4225C80.4352 33.8737 76.6974 26.3788 73.1955 19.8986C72.2917 18.227 71.7171 17.5212 70.6021 16.0702C67.9941 12.6733 65.0913 5.84009 60.6266 4.36953C58.775 3.7568 58.0677 3.42348 56.3339 2.63428C47.3849 -1.42934 35.5577 -0.174471 26.3141 2.26665C19.6195 4.03621 15.9555 7.56063 11.1617 12.1439C8.71082 14.4918 7.03596 16.5212 5.44952 19.5456C0.115501 29.7218 -1.52499 40.653 1.52022 51.8537C5.75404 67.4219 22.704 78.6373 38.3574 79.7941C40.4061 80.268 42.4311 79.8205 44.4871 79.4853Z"
        fill="#FFBF38"
      />
      <Path
        d="M18.1137 51.9168C21.038 50.9734 23.4263 48.5508 25.1769 48.5508C26.2579 48.5508 27.8181 48.4826 28.8544 48.8255C32.8645 50.1523 33.3916 53.4075 34.0399 56.9667C36.0065 67.7626 38.8863 73.5473 38.7379 78.9292M28.8544 59.4048C28.1806 52.5989 19.1645 54.1519 18.6639 55.904M18.6639 64.9646C18.1705 64.2652 17.7577 62.6021 16.3568 61.6393C12.5455 59.0199 9.99249 63.2303 11.2092 65.8824M14.3913 67.1612C16.3568 72.7768 15.9742 75.369 18.3801 79.0132M23.4263 61.1656C21.7475 54.9664 14.6721 55.904 13.6426 60.1418"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M54.8603 14.9367C54.8603 14.9367 51.8517 11.9533 50.1409 11.6885"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M25.1392 6.19427C25.1392 6.19427 23.9209 6.02135 21.9718 6.55727"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M32.9148 15.7161C31.7632 17.5669 30.5928 19.4576 29.3267 21.2282C28.7279 22.0656 27.1006 24.8365 26.4472 25.6304"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M30.21 40.8767C28.0794 40.4157 25.905 39.9504 23.8115 39.3546C22.8213 39.0728 20.4882 38.4893 19.0775 37.2123"
        stroke="black"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M48.4218 20.7341C45.3842 19.9952 42.1595 24.4404 45.3458 26.3733C47.3106 27.5651 48.6952 26.8566 49.6497 25.5603C50.6042 24.2641 51.4594 21.4731 48.4218 20.7341Z"
        fill="#765B5B"
        stroke="black"
        strokeWidth={2}
      />
      <Path
        d="M22.4822 13.4653C19.665 12.8552 16.4801 17.3236 19.3923 19.0963C21.188 20.1894 22.5109 19.4448 23.4528 18.1412C24.3948 16.8377 25.2993 14.0755 22.4822 13.4653Z"
        fill="#765B5B"
        stroke="black"
        strokeWidth={2}
      />
    </Svg>
  );
};
