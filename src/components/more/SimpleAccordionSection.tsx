import { Text } from '@/src/components/CustomText';
import { Icon } from '@/src/components/Icons';
import { IconPaths } from '@/src/constants/iconPaths';
import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontSize, lineHeight } from '@/src/theme/fonts';
import { spacing } from '@/src/theme/spacing';
import { useCallback, useState } from 'react';
import {
  LayoutAnimation,
  Platform,
  Pressable,
  StyleSheet,
  UIManager,
  View,
} from 'react-native';

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export interface SimpleAccordionSectionProps {
  title: string;
  children: React.ReactNode;
  defaultExpanded?: boolean;
}

/**
TODO: Reuse this component in INFO sections ExpandableItems
 */
const SimpleAccordionSection = ({
  title,
  children,
  defaultExpanded = false,
}: SimpleAccordionSectionProps) => {
  const [expanded, setExpanded] = useState(defaultExpanded);

  const toggle = useCallback(() => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded((prev) => !prev);
  }, []);

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.header}
        onPress={toggle}
        accessibilityRole="button"
        accessibilityState={{ expanded }}
      >
        <Text style={styles.title}>{title}</Text>
        <Icon
          path={expanded ? IconPaths.up : IconPaths.down}
          size={spacing.xl}
          color={lightColors.primaryDarker}
        />
      </Pressable>
      {expanded ? <View style={styles.body}>{children}</View> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: lightColors.gray,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
    minHeight: spacing['4xl'] + spacing.lg,
  },
  title: {
    fontSize: fontSize.md,
    fontFamily: fontFamily.medium,
    color: lightColors.primaryDarker,
    flex: 1,
    marginRight: spacing.md,
    lineHeight: lineHeight.md,
  },
  body: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },
});

export default SimpleAccordionSection;
