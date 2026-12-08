import { Text } from '@/src/components/CustomText';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, fontWeight, lineHeight } from '@/src/theme/fonts';
import { type ReactNode } from 'react';
import { StyleSheet, type TextStyle } from 'react-native';


export function renderTermsBody(raw: string): ReactNode {
  const nodes: ReactNode[] = [];
  const tokenRe = /<b>([\s\S]*?)<\/b>|([^<]+)/gi;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = tokenRe.exec(raw)) !== null) {
    const isBold = match[1] !== undefined;
    const chunk = isBold ? match[1] : match[2] ?? '';
    if (!chunk) continue;

    const pieces = chunk.split(/(\n+)/);
    for (const piece of pieces) {
      if (!piece) continue;
      if (/^\n+$/.test(piece)) {
        nodes.push(piece);
        continue;
      }
      if (isBold) {
        nodes.push(
          <Text
            key={key++}
            weight="700"
            size={fontSize.md}
            lineHeight={lineHeight.md}
            style={styles.bodyBold}
          >
            {piece}
          </Text>,
        );
      } else {
        nodes.push(piece);
      }
    }
  }

  return (
    <Text size={fontSize.md} lineHeight={lineHeight.md} style={styles.body}>
      {nodes}
    </Text>
  );
}

const styles = StyleSheet.create({
  body: {
    fontSize: fontSize.md,
    lineHeight: lineHeight.md,
    fontFamily: fontFamily.regular,
    fontWeight: fontWeight.regular as TextStyle['fontWeight'],
    color: lightColors.black,
  },
  bodyBold: {
    fontFamily: fontFamily.bold,
    fontWeight: fontWeight.bold as TextStyle['fontWeight'],
  },
});
