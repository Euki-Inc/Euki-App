import { Text } from '@/src/components/CustomText';
import { type ReactNode } from 'react';
import { type StyleProp, type TextStyle } from 'react-native';

const LINK_PATTERN = /<u>(.*?)<\/u>/;

export type RenderTranslationWithLinkOptions = {
  textStyle?: StyleProp<TextStyle>;
  linkStyle?: StyleProp<TextStyle>;
  onLinkPress: () => void;
};

/**
 * Renders a translation string. Paragraphs are split on blank lines.
 * Text wrapped in `<u>…</u>` becomes a tappable underlined link.
 */
export const renderTranslationWithLink = (
  text: string,
  { textStyle, linkStyle, onLinkPress }: RenderTranslationWithLinkOptions,
): ReactNode[] => {
  const paragraphs = text
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return paragraphs.map((paragraph, key) => {
    const match = paragraph.match(LINK_PATTERN);
    if (!match || match.index === undefined) {
      return (
        <Text key={key} style={textStyle}>
          {paragraph}
        </Text>
      );
    }

    const before = paragraph.slice(0, match.index);
    const linkLabel = match[1];
    const after = paragraph.slice(match.index + match[0].length);

    return (
      <Text key={key} style={textStyle}>
        {before}
        <Text style={linkStyle} onPress={onLinkPress} accessibilityRole="link">
          {linkLabel}
        </Text>
        {after}
      </Text>
    );
  });
};
