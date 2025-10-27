import Colors from '@/src/components/styles/colors';
import { ColorValue, Text as DefaultText, type TextProps, TextStyle } from 'react-native';

export type CustomTextProps = TextProps & {
    color?: ColorValue;
    size?: number;
    weight?: TextStyle['fontWeight'];
    fontVariant?: 'regular' | 'medium';
    lineHeight?: number;
};

const fontSFProText = 'SFProText-Regular';
const fontSFProTextMedium = 'SFProText-Medium';

const fontVariants = new Map<CustomTextProps['fontVariant'], string>([
    ['regular', fontSFProText],
    ['medium', fontSFProTextMedium],
]);

export const Text = (props: CustomTextProps) => {
    const {
        style,
        color = Colors.black,
        weight = 'normal',
        fontVariant = 'regular',
        lineHeight,
        size = 16,
        ...rest
    } = props;

    const fontFamily = fontVariants.get(fontVariant);

    return (
        <DefaultText
            style={[
                {
                    color: color,
                    fontSize: size,
                    fontWeight: weight,
                    fontFamily: fontFamily,
                    lineHeight: lineHeight ? lineHeight : size + 4,
                },
                style,
            ]}
            {...rest}
        />
    );
};
