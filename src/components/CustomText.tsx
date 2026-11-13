import { lightColors } from '@/src/theme/colors';
import { fontFamily as themeFontFamily } from '@/src/theme/fonts';
import {
    ColorValue,
    Text as DefaultText,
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

const fontVariants = new Map<CustomTextProps['fontVariant'], string>([
    ['regular', themeFontFamily.regular],
    ['medium', themeFontFamily.medium],
]);

const weightToNumber = (weight: TextStyle['fontWeight']): number | null => {
    if (weight == null) return null;
    if (weight === 'bold') return 700;
    if (weight === 'normal') return 400;
    const num = typeof weight === 'number' ? weight : parseInt(String(weight), 10);
    return Number.isNaN(num) ? null : num;
};

/** Pick an Inter face that matches the requested weight (Android needs real bold files). */
const resolveInterFamily = (
    fontVariant: CustomTextProps['fontVariant'],
    weight: TextStyle['fontWeight'],
): string => {
    const num = weightToNumber(weight);
    if (num != null && num >= 700) return themeFontFamily.bold;
    if (num != null && num >= 600) return themeFontFamily.semibold;
    if (num != null && num >= 500) return themeFontFamily.medium;
    return fontVariants.get(fontVariant) ?? themeFontFamily.regular;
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
    const resolvedFamily =
        typeof flattenedStyle.fontFamily === 'string'
            ? flattenedStyle.fontFamily
            : resolveInterFamily(fontVariant, effectiveWeight);

    return (
        <DefaultText
            style={[
                {
                    color: color,
                    fontSize: size,
                    fontWeight: weight,
                    fontFamily: resolvedFamily,
                    lineHeight: lineHeight ? lineHeight : size + 4,
                },
                style,
                // Ensure our resolved Inter face wins over a bare fontWeight in `style`.
                flattenedStyle.fontFamily ? null : { fontFamily: resolvedFamily },
            ]}
            {...rest}
        />
    );
};
