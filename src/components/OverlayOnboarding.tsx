import { FC, useEffect, useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    Pressable,
    StyleSheet,
    View,
} from 'react-native';
import Svg, { Path, SvgProps } from 'react-native-svg';

import { Text } from '@/src/components/CustomText';
import Colors from '@/src/components/styles/colors';

import en from '@/src/lib/lang/en.json';
import es from '@/src/lib/lang/es.json';
import { KeyValueType } from '@/src/types/supportTypes';
import { getLocales } from 'expo-localization';
import { I18n } from 'i18n-js';

export type OverlayOnboardingProps = SvgProps & {
  onFinished: () => void;
};

const topZeroPosition = -(Dimensions.get('screen').width / 2);

const OverlayOnboarding: FC<OverlayOnboardingProps> = ({
  onFinished,
  ...rest
}) => {
  const screenWidth = Dimensions.get('screen').width;
  const overlayDimentionsW = screenWidth;
  const overlayDimentionsH = screenWidth * 1.104;

  const [currentStep, setCurrentStep] = useState<number>(0);

  const i18n = new I18n({ en, es });
  i18n.locale = getLocales()[0].languageCode || 'en';   


  const topPosition = useRef(new Animated.Value(-overlayDimentionsH)).current;
  const scale = useRef(new Animated.Value(1.8)).current; // Inicializa la escala en 1.8

  useEffect(() => {
    startAnimation(steps[0].topPosition as number);
    animateScale(1.7);
    // initializeAppLanguage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const animateScale = (toValue: number) => {
    Animated.timing(scale, {
      toValue,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const steps: KeyValueType[] = [
    {
      topPosition: topZeroPosition + 80,
      label: i18n.t('onboarding_provider_header'),
      description: i18n.t('onboarding_provider_support_text'),
    },
    {
      topPosition: topZeroPosition + 130,
      label: i18n.t('onboarding_customize_results_header'),
      description: i18n.t('onboarding_customize_results_text'),
    },
  ];

  const startAnimation = (topValue: number) => {
    Animated.timing(topPosition, {
      toValue: topValue,
      duration: 1000,
      useNativeDriver: false,
    }).start();
  };

  const handleNextPress = (): void => {
    const nexStep = currentStep + 1;
    if (nexStep < steps.length) {
      startAnimation(steps[nexStep].topPosition as number);
      setCurrentStep(nexStep);
      animateScale(nexStep === 1 ? 1.8 : 1.7);
    } else {
      onFinished();
    }
  };

  return (
    <Animated.View style={[styles.onboardingContainer, { top: topPosition }]}>
      <Pressable onPress={handleNextPress}>
        <Animated.View style={{ transform: [{ scale }] }}>
          <Svg
            width={overlayDimentionsW}
            height={overlayDimentionsW}
            fill="none"
            viewBox="0 0 600 600"
            {...rest}>
            <Path
              fill="#614FC2"
              fillOpacity={0.95}
              fillRule="evenodd"
              d="M600 300C600 134.315 465.685 0 300 0S0 134.315 0 300s134.315 300 300 300 300-134.315 300-300Zm-424-39c-21.539 0-39 17.461-39 39s17.461 39 39 39h245c21.539 0 39-17.461 39-39s-17.461-39-39-39H176Z"
              clipRule="evenodd"
            />
          </Svg>
        </Animated.View>

        <View style={styles.instructions}>
          <Text
            weight={700}
            fontVariant="medium"
            className="text-right"
            size={14}
            color={Colors.white}>
            {currentStep + 1}/{steps.length}
          </Text>
          <Text size={20} color={Colors.white}>
            {steps[currentStep].label}
          </Text>
          <Text className="mt-2" color={Colors.white}>
            {steps[currentStep].description}
          </Text>
        </View>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  onboardingContainer: {
    left: 0,
    position: 'absolute',
    zIndex: 1000,
  },
  instructions: {
    paddingHorizontal: 40,
    paddingVertical: 15,
    bottom: 0,
    left: 0,
    position: 'absolute',
    right: 0,
    width: '100%',
  },
});

export default OverlayOnboarding;
