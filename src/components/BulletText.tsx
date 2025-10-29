import { Text } from '@/src/components/CustomText';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { JSX } from 'react';
import { StyleSheet, View } from 'react-native';
// import { AppRootShema } from '@/schemas/appRouterShemas';

interface BulletTextProps {
  items: string[];
  showBullets?: boolean;
}

const BulletText: React.FC<BulletTextProps> = ({ items, showBullets = false }) => {
  const navigation = useNavigation<NativeStackNavigationProp<any>>();

  const formatTextWithLinks = (text: string) => {
    const parts: (string | JSX.Element)[] = [];
    const linkRegex = /<a href='(.*?)'>(.*?)<\/a>/g;
    let lastIndex = 0;
    let match;

    while ((match = linkRegex.exec(text)) !== null) {
      // Agregar el texto antes del link
      if (match.index > lastIndex) {
        parts.push(text.substring(lastIndex, match.index));
      }

      // Agregar el link formateado
      const [_, url, linkText] = match;
      parts.push(
        <Text
          key={`link-${match.index}`}
          style={styles.link}
          onPress={() => navigation.navigate('WebViewPage', { url })}
        >
          {linkText}
        </Text>
      );

      lastIndex = match.index + match[0].length;
    }

    // Agregar el texto restante después del último link
    if (lastIndex < text.length) {
      parts.push(text.substring(lastIndex));
    }

    return parts;
  };

  return (
    <View style={styles.container}>
      {items.map((item, index) => (
        <View key={index} style={styles.bulletItem}>
          {showBullets ? (
            <>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.text}>{formatTextWithLinks(item.trim())}</Text>
            </>
          ) : (
            <Text style={styles.text}>{formatTextWithLinks(item.trim())}</Text>
          )}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
  },
  bulletItem: {
    flexDirection: 'row',
    paddingVertical: 6,
    alignItems: 'flex-start',
  },
  bullet: {
    width: 24,
    fontSize: 32,
    color: '#333333',
    textAlign: 'center',
    lineHeight: 30,
  },
  text: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
    color: '#333333',
  },
  link: {
    fontSize: 16,
    lineHeight: 24,
    color: '#e3868c',
  }
});

export default BulletText; 