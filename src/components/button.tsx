import { lightColors } from '@/src/theme/colors';
import { router } from 'expo-router';
import React, { memo, ReactNode, useCallback } from 'react';
import {
    GestureResponderEvent,
    Linking,
    Pressable,
    PressableProps,
    StyleProp,
    StyleSheet,
    ViewStyle
} from 'react-native';


type ButtonProps = PressableProps & {
    style?: StyleProp<ViewStyle>;
    children?: ReactNode;
    onPress?: () => void;
    color?: 'lightPrimary' | 'primary' | 'primaryInverse' | 'white' | 'transparent';
    shape?: 'default' | 'square';
    linkingUrl?: string;
};

const Button = memo((props: ButtonProps) => {
    const {
        children,
        onPress,
        shape = 'default',
        color = 'primary',
        linkingUrl,
        style,
        ...rest
    } = props;

    // const navigation = useNavigation<any>();

    const handleLinkingUrl = useCallback(async () => {
        if (linkingUrl) {
            if (linkingUrl.includes('http')) {
                router.push(`/(tabs)/info/[categories]/abortion/provider/browse?url=${linkingUrl}`);
            } else {
                await Linking.openURL(linkingUrl).then(() => console.log("LINKING ", linkingUrl)).catch((e) => console.log("ERROR LINKING ", e));
            }
        }
    }, [linkingUrl]);

    const handlePress = (event: GestureResponderEvent) => {
        onPress && onPress(event);
        linkingUrl && handleLinkingUrl();
    };

    return (
        <Pressable
            style={[
                styles.button,
                styles[color],
                styles[`shape_${shape}`],
                props.disabled && styles.buttonDisabled,
                style,
            ]}
            onPress={(event) => handlePress(event)}
            {...rest}
        >
            {children && children}
        </Pressable>
    );
});

const styles = StyleSheet.create({
    button: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 12,
    },
    buttonDisabled: {
        backgroundColor: 'gray',
    },
    shape_default: {
        borderRadius: 100,
    },
    shape_square: {
        borderRadius: 0,
    },
    primary: {
        backgroundColor: lightColors.primary,
    },
    lightPrimary: {
        backgroundColor: `${lightColors.primary}33`,
    },
    primaryInverse: {
        backgroundColor: lightColors.white,
        borderColor: lightColors.primary,
        borderWidth: 1,
    },
    white: {
        backgroundColor: lightColors.white,
        borderWidth: 1,
    },
    transparent: {
        backgroundColor: 'trasparent',
        borderWidth: 1,
    },
});

export { Button };
