import { Text } from '@/src/components/CustomText';
import { lightColors } from '@/src/theme/colors';
import { router } from 'expo-router';

export const HtmlRenderBySizeFN = (
  onLinkPress?: () => void,
) => {
  const renderHtmlAsText = (
    node: any,
    index: number,
    siblings: any,
    parent: any,
    defaultRenderer: any,
  ) => {
    const size = 16;
    if (node.name === 'p') {
      return (
        <Text size={size} key={index}>
          {defaultRenderer(node.children, parent)}
        </Text>
      );
    }
    if (node.name === 'b') {
      return (
        <Text weight={800} size={size} fontVariant="medium" key={index}>
          {defaultRenderer(node.children, parent)}
        </Text>
      );
    }
    if (node.name === 'a') {
      return (
        <Text
          onPress={() => {
            onLinkPress?.();
            router.push({ pathname: '/(tabs)/webview', params: { url: node.attribs.href }})}}
          size={size}
          className="underline"
          key={index}>
          {defaultRenderer(node.children, parent)}
        </Text>
      );
    }
    if (node.name === 'span') {
      return (
        <Text size={size} color={lightColors.primary} key={index}>
          {defaultRenderer(node.children, parent)}
        </Text>
      );
    }
  };
  return renderHtmlAsText;
};
