import MenstruationLayout from '@/src/components/layout/MenstruationLayout';
import { router } from 'expo-router';
import { StyleSheet } from 'react-native';
import HTMLView from 'react-native-htmlview';

interface ResourceLink {
  text: string;
  url: string;
}

interface ResourceSection {
  id: number;
  title: string;
  links: ResourceLink[];
}

interface ResourcesLayoutProps {
  title: string;
  sectionTitle: string;
  mainImage: any;
  description: string;
}

const ResourcesLayout = ({
  title,
  sectionTitle,
  mainImage,
  description,
}: ResourcesLayoutProps) => {
//   const navigation = useNavigation<NativeStackNavigationProp<any>>();

  const handleLinkPress = (url: string) => {
    console.log('handleLinkPress url', url);
    router.push({ pathname: '/(tabs)/webview', params: { url }});
  };

  const formattedDescription = description
    .replace(/- Alliance for Period Supplies/g, '⚫︎ <a href="https://allianceforperiodsupplies.org/allied-programs/">Alliance for Period Supplies</a>')
    .replace(/- Good Rx/g, '⚫︎ <a href="https://www.goodrx.com/health-topic/womens-health/free-tampons-and-period-menstrual-products">Good Rx</a>')
    .replace(/- Planned Parenthood/g, '⚫︎ <a href="https://www.plannedparenthood.org/learn/health-and-wellness/menstruation/how-to-use-menstrual-hygiene-products#:~:text=Stick%20the%20pad%20in%20your,throw%20them%20in%20the%20trash">Planned Parenthood</a>')
    .replace(/- AMAZE/g, '⚫︎ <a href="https://amaze.org/video/puberty-menstruation-what-to-expect/">AMAZE</a>');

  return (
    <MenstruationLayout
      title={title}
      sectionTitle={sectionTitle}
      mainImage={mainImage}
      description={
        <HTMLView
          value={`<div>${formattedDescription}</div>`}
          stylesheet={styles}
          onLinkPress={handleLinkPress}
        />
      }
    />
  );
};

const styles = StyleSheet.create({
  a: {
    color: '#FF6B00',
    textDecorationLine: 'none',
  },
  div: {
    fontSize: 16,
    lineHeight: 24,
    paddingHorizontal: 16,
  }
});

export default ResourcesLayout; 