import { Circle, Defs, G, Svg } from 'react-native-svg';

export const ActiveNavBarAccent = () => {
    return (
        <Svg width={76} height={66} viewBox="0 0 76 66" fill="none">
            <G /* filter="url(#filter0_f_18463_2873)" */>
                <Circle cx={38} cy={28} r={18} fill="#B5FABC" />
            </G>
            <Defs>
                {/* Note: SVG filters like <Filter> and filter props are not natively supported in react-native-svg.
                The 'filter' prop and <Filter> component will not work as intended on React Native. 
                If you need a blur, consider using a BlurView or rasterize the effect into an image. */}
            </Defs>
        </Svg>
    );
};
