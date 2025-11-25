import { Text } from '@/src/components/CustomText';
import Colors from '@/src/components/styles/colors';

export const HtmlRenderBySizeFN = (
  size: number = 16,
  // navigation: any,
  onLinkPress?: () => void,
) => {
  const renderHtmlAsText = (
    node: any,
    index: number,
    siblings: any,
    parent: any,
    defaultRenderer: any,
  ) => {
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
            // navigation.navigate('WebViewPage', {
            //   url: node.attribs.href,
            // });
          }}
          size={size}
          className="underline"
          key={index}>
          {defaultRenderer(node.children, parent)}
        </Text>
      );
    }
    if (node.name === 'span') {
      return (
        <Text size={size} color={Colors.light.primary} key={index}>
          {defaultRenderer(node.children, parent)}
        </Text>
      );
    }
  };
  return renderHtmlAsText;
};
