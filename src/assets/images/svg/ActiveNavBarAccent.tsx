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
}
{/* <Filter id="filter0_f_18463_2873" x="0" y="-10" width="76" height="76" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feGaussianBlur stdDeviation="10" result="effect1_foregroundBlur_18463_2873"/>
</Filter>
</Defs>
</Svg> */}
//     )
// }