import { Circle, Path, Svg, type SvgProps } from 'react-native-svg';

export interface PrivacyQuestionsIllustrationProps extends SvgProps {
  size?: number;
}


export const PrivacyQuestionsIllustration = ({ size = 200, ...props }: PrivacyQuestionsIllustrationProps) => {
  const height = Math.round((size * 200) / 200);
  return (
    <Svg
      width={size}
      height={height}
      viewBox="0 0 200 200"
      fill="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      {...props}
    >
      {/* Background circle */}
      <Circle cx="100" cy="100" r="90" fill="#FFF3C4" />
      <Circle cx="100" cy="100" r="70" fill="#FFEAA7" opacity={0.5} />
      {/* Shield */}
      <Path
        d="M100 45L60 65V100C60 125 78 148 100 155C122 148 140 125 140 100V65L100 45Z"
        fill="#E8B830"
        stroke="#D4A520"
        strokeWidth="2"
      />
      {/* Keyhole in shield */}
      <Circle cx="100" cy="95" r="10" fill="#FFEAA7" />
      <Path d="M96 95L100 120L104 95" fill="#FFEAA7" />
    </Svg>
  );
};
