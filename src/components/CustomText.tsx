import { lightColors } from '@/src/theme/colors';
import {
    ColorValue,
    Text as DefaultText,
    Platform,
    StyleSheet,
    type TextProps,
    TextStyle,
} from 'react-native';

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

// Android does not synthesize bold on custom fontFamilies unless a bold font
// file is registered. We only ship Regular + Medium, so for any "bold-ish"
// weight on Android we drop the custom fontFamily and let the system font
// render the weight correctly.
const isBoldishWeight = (weight: TextStyle['fontWeight']): boolean => {
    if (weight == null) return false;
    if (weight === 'bold') return true;
    const num = typeof weight === 'number' ? weight : parseInt(String(weight), 10);
    return !Number.isNaN(num) && num >= 600;
};

export const Text = (props: CustomTextProps) => {
    const {
        style,
        color = lightColors.black,
        weight = 'normal',
        fontVariant = 'regular',
        lineHeight,
        size = 16,
        ...rest
    } = props;

    // Also inspect fontWeight baked into `style` (callers sometimes pass
    // `style={{ fontWeight: '600' }}` instead of the `weight` prop).
    const flattenedStyle = (StyleSheet.flatten(style) ?? {}) as TextStyle;
    const effectiveWeight = flattenedStyle.fontWeight ?? weight;

    const boldish = isBoldishWeight(effectiveWeight);
    const isAndroid = Platform.OS === 'android';

    // On Android we ship only Regular + Medium TTFs, and RN Android often
    // ignores intermediate weights like '500'/'600' — so for bold-ish text we:
    //   1. Drop the custom fontFamily (no Bold file to map to).
    //   2. Coerce the weight to the literal 'bold' which Android honors
    //      reliably via the system font's bold variant.
    const androidBoldOverride = isAndroid && boldish;
    const fontFamily = androidBoldOverride ? undefined : fontVariants.get(fontVariant);
    const resolvedWeight: TextStyle['fontWeight'] = androidBoldOverride ? 'bold' : weight;

    // If the caller also passed fontWeight via `style`, make sure our override
    // wins by placing it after the caller style.
    const androidOverrideStyle: TextStyle | undefined = androidBoldOverride
        ? { fontWeight: 'bold', fontFamily: undefined }
        : undefined;

    return (
        <DefaultText
            style={[
                {
                    color: color,
                    fontSize: size,
                    fontWeight: resolvedWeight,
                    fontFamily: fontFamily,
                    lineHeight: lineHeight ? lineHeight : size + 4,
                },
                style,
                androidOverrideStyle,
            ]}
            {...rest}
        />
    );
};
