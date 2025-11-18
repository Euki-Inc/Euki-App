import { Icon } from '@/src/components/Icons';
import Colors from '@/src/components/styles/colors';
import { FC, useEffect, useState } from 'react';
import { Pressable, StyleSheet, View, ViewProps } from 'react-native';
import { CustomTextProps, Text } from './CustomText';

type defaultIconsTypes = {
  icon?: string;
  iconExpanded?: string;
  color?: string;
  size?: number;
};

const defaultIcons: defaultIconsTypes = {
  icon: 'carrot-down',
  iconExpanded: 'carrot-up',
  color: Colors.light.primary,
  size: 36,
};

export type ExpandedTextProps = ViewProps & {
  label: string;
  labelProps?: CustomTextProps;
  isAbsoluteContent?: boolean;
  icon?: defaultIconsTypes;
  isInlineIcon?: boolean;
  isExpanded?: boolean;
  onExpand?: () => void;
};

const ExpandedText: FC<ExpandedTextProps> = props => {
  const {
    label,
    labelProps = {},
    isAbsoluteContent = false,
    children,
    style,
    icon,
    isInlineIcon = false,
    isExpanded = false,
    onExpand,
    ...rest
  } = props;

  const { style: labelStyle, ...restLabelProps } = labelProps;

  const iconProps = { ...defaultIcons, ...icon };
  const { icon: iconName, iconExpanded, ...restIconProps } = iconProps;

  const [isExpandedState, setIsExpandedState] = useState(isExpanded);

  useEffect(() => {
    setIsExpandedState(isExpanded);
  }, [isExpanded]);

  const handleClick = (): void => {
    if (onExpand) {
      onExpand();
    } else {
      setIsExpandedState(!isExpandedState);
    }
  };

  const printIcon = (): JSX.Element => {
    return (
      <Icon
        name={isExpandedState ? `${iconExpanded}` : `${iconName}`}
        {...restIconProps}
      />
    );
  };

  return (
    <View style={[styles.container, style]} {...rest}>
      <Pressable style={[styles.pressable]} onPress={handleClick}>
        <Text style={[styles.title, labelStyle]} {...restLabelProps}>
          {label}
          {isInlineIcon && <Text {...restLabelProps}> {printIcon()}</Text>}
        </Text>
        <View>{!isInlineIcon && printIcon()}</View>
      </Pressable>
      {isExpandedState && (
        <View style={[isAbsoluteContent && styles.isAbsoluteContent]}>
          {children}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  pressable: {
    display: 'flex',
    flexDirection: 'row',
  },
  title: {
    flex: 1,
    textAlignVertical: 'center',
  },
  isAbsoluteContent: {
    position: 'absolute',
    top: '100%',
  },
});

export { ExpandedText };
