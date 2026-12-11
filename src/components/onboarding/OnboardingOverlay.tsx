import { OnboardingScreen2 } from '@/src/assets/images/svg/OnboardingScreen2';
import { OnboardingScreen3 } from '@/src/assets/images/svg/OnboardingScreen3';
import { OnboardingScreen4 } from '@/src/assets/images/svg/OnboardingScreen4';
import { OnboardingScreen5 } from '@/src/assets/images/svg/OnboardingScreen5';
import PinAllSetScreen from '@/src/components/more/PinAllSetScreen';
import PinKeypadView from '@/src/components/more/PinKeypadView';
import PinSafetyScreen from '@/src/components/more/PinSafetyScreen';
import { OnboardingScreen1 } from '@/src/components/onboarding/illustrations/OnboardingScreen1';
import { OnboardingInfoScreen } from '@/src/components/onboarding/OnboardingInfoScreen';
import { OnboardingPinChoiceScreen } from '@/src/components/onboarding/OnboardingPinChoiceScreen';
import { OnboardingTermsScreen } from '@/src/components/onboarding/OnboardingTermsScreen';
import {
  getOnboardingPath,
  getOnboardingStep,
  setAgreedToToS,
  setOnboardingPath,
  setOnboardingStep,
  toPersistedResumeStep,
  type OnboardingPath,
  type OnboardingStep,
} from '@/src/storage/onboardingStorage';
import { getPinCode, getSafetyPin, setPinCode } from '@/src/storage/pinStorage';
import { lightColors } from '@/src/theme/colors';
import { spacing } from '@/src/theme/spacing';
import { getTranslation } from '@/src/translations/getTranslation';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { AppState, BackHandler, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export type OnboardingUiStep =
  | '1'
  | '2'
  | '3'
  | '4'
  | '5'
  | '6'
  | 'set-pin'
  | 'confirm-pin'
  | 'enter-current'
  | 'all-set'
  | 'safety';

export interface OnboardingOverlayProps {
  onComplete: () => void;
}

const resumeToUiStep = (step: OnboardingStep | null): OnboardingUiStep => {
  if (!step) return '1';
  if (step === 'all-set') return 'safety';
  return step;
};

/**
 * Full-screen mandatory onboarding overlay (spec 4.1–4.7).
 * Path A/B is decided once and persisted. Resume follows 4.7 mapping.
 */
const OnboardingOverlay = ({ onComplete }: OnboardingOverlayProps) => {
  const [ready, setReady] = useState(false);
  const [path, setPath] = useState<OnboardingPath>('A');
  const [uiStep, setUiStep] = useState<OnboardingUiStep>('1');
  const [pinError, setPinError] = useState<string | undefined>(undefined);
  const [safetyPin, setSafetyPin] = useState('1111');
  const [keypadResetToken, setKeypadResetToken] = useState(0);
  const [termsResetToken, setTermsResetToken] = useState(0);

  const newPinRef = useRef('');
  const confirmMismatchCountRef = useRef(0);

  const persistStep = useCallback(async (next: OnboardingUiStep) => {
    await setOnboardingStep(toPersistedResumeStep(next));
  }, []);

  const goTo = useCallback(
    async (next: OnboardingUiStep) => {
      setPinError(undefined);
      setUiStep(next);
      await persistStep(next);
      if (next === '6') {
        setTermsResetToken((t) => t + 1);
      }
    },
    [persistStep],
  );

  useEffect(() => {
    (async () => {
      const [storedStep, pin] = await Promise.all([getOnboardingStep(), getPinCode()]);
      let storedPath = await getOnboardingPath();

      const earlyStep =
        !storedStep || storedStep === '1' || storedStep === '2' || storedStep === '3' || storedStep === '4';
      if (!storedPath) {
        storedPath = pin ? 'B' : 'A';
        await setOnboardingPath(storedPath);
      } else if (storedPath === 'A' && pin && earlyStep) {
        storedPath = 'B';
        await setOnboardingPath('B');
      }
      setPath(storedPath);

      const initial = resumeToUiStep(storedStep);
      setUiStep(initial);
      if (!storedStep) {
        await setOnboardingStep('1');
      }
      if (initial === '6') {
        setTermsResetToken((t) => t + 1);
      }

      if (pin) {
        setSafetyPin(getSafetyPin(pin));
      }

      setReady(true);
    })();
  }, []);

  // Block Android back on every onboarding screen (popup handled inside Terms).
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => true);
    return () => sub.remove();
  }, []);

  // Spec 4.7 brief leave: clear keypad digits (remount); keep confirm's first PIN.
  useEffect(() => {
    const sub = AppState.addEventListener('change', (next) => {
      if (next === 'background' || next === 'inactive') {
        if (
          uiStep === 'set-pin' ||
          uiStep === 'confirm-pin' ||
          uiStep === 'enter-current'
        ) {
          setKeypadResetToken((t) => t + 1);
          setPinError(undefined);
        }
      }
    });
    return () => sub.remove();
  }, [uiStep]);

  const handleAgree = useCallback(async () => {
    await setAgreedToToS(true);
    onComplete();
  }, [onComplete]);

  const handleSetPinSubmit = useCallback(
    async (pin: string) => {
      newPinRef.current = pin;
      confirmMismatchCountRef.current = 0;
      await goTo('confirm-pin');
    },
    [goTo],
  );

  const handleConfirmSubmit = useCallback(
    async (pin: string) => {
      if (pin === newPinRef.current) {
        await setPinCode(pin);
        setSafetyPin(getSafetyPin(pin));
        confirmMismatchCountRef.current = 0;
        await goTo('all-set');
      } else {
        confirmMismatchCountRef.current += 1;
        if (confirmMismatchCountRef.current >= 2) {
          confirmMismatchCountRef.current = 0;
          newPinRef.current = '';
          setPinError(
            getTranslation('Onboarding-NoPin-Screen2-MismatchAttempt2_Subheader'),
          );
          setUiStep('set-pin');
          await persistStep('set-pin');
          setKeypadResetToken((t) => t + 1);
        } else {
          setPinError(
            getTranslation('Onboarding-NoPin-Screen2-MismatchAttempt1_Subheader'),
          );
        }
      }
    },
    [goTo, persistStep],
  );

  const handleEnterCurrentSubmit = useCallback(
    async (pin: string) => {
      const stored = await getPinCode();
      if (stored && pin === stored) {
        setSafetyPin(getSafetyPin(stored));
        await goTo('all-set');
      } else {
        // Safety PIN is treated as wrong on this screen (spec 4.4).
        setPinError(getTranslation('Onboarding-ExistingPIN-Screen1_ErrorMessage'));
      }
    },
    [goTo],
  );

  if (!ready) {
    return <SafeAreaProvider style={styles.root} />;
  }

  let content: ReactNode = null;

  if (uiStep === '1') {
    content = (
      <OnboardingInfoScreen
        progressStep={1}
        header={getTranslation('Onboarding-Screen1_Header')}
        body={getTranslation('Onboarding-Screen1_Body')}
        buttonLabel={getTranslation('Global_Next')}
        onNext={() => void goTo('2')}
        illustration={<OnboardingScreen1 size={375} />}
        illustrationStyle={{ marginBottom: spacing.md }}
      />
    );
  } else if (uiStep === '2') {
    content = (
      <OnboardingInfoScreen
        progressStep={2}
        header={getTranslation('Onboarding-Screen2_Header')}
        body={getTranslation('Onboarding-Screen2_Body')}
        buttonLabel={getTranslation('Global_Next')}
        onNext={() => void goTo('3')}
        illustration={<OnboardingScreen2 size={375} />}
      />
    );
  } else if (uiStep === '3') {
    content = (
      <OnboardingInfoScreen
        progressStep={3}
        header={getTranslation('Onboarding-Screen3_Header')}
        body={getTranslation('Onboarding-Screen3_Body')}
        buttonLabel={getTranslation('Global_Next')}
        onNext={() => {
          void (async () => {
            // Final Path B check before Screen 4 if pinCode arrived after path was frozen as A.
            const pin = await getPinCode();
            if (pin && path !== 'B') {
              setPath('B');
              await setOnboardingPath('B');
            }
            await goTo('4');
          })();
        }}
        illustration={<OnboardingScreen3 size={375} />}
      />
    );
  } else if (uiStep === '4') {
    if (path === 'B') {
      content = (
        <OnboardingPinChoiceScreen
          header={getTranslation('Onboarding-Screen4-ExistingPIN_Header')}
          body={getTranslation('Onboarding-Screen4-ExistingPIN_Body')}
          primaryLabel={getTranslation('Onboarding-Buttons_ConfirmPIN')}
          secondaryLabel={getTranslation('Onboarding-Buttons_NotNow')}
          onPrimary={() => void goTo('enter-current')}
          onSecondary={() => void goTo('5')}
          illustration={<OnboardingScreen4 size={375} />}
        />
      );
    } else {
      content = (
        <OnboardingPinChoiceScreen
          header={getTranslation('Onboarding-Screen4-NoPIN_Header')}
          body={getTranslation('Onboarding-Screen4-NoPIN_Body')}
          primaryLabel={getTranslation('Onboarding-Buttons_SetPIN')}
          secondaryLabel={getTranslation('Onboarding-Buttons_NotNow')}
          onPrimary={() => {
            newPinRef.current = '';
            confirmMismatchCountRef.current = 0;
            void goTo('set-pin');
          }}
          onSecondary={() => void goTo('5')}
          illustration={<OnboardingScreen4 size={375} />}
        />
      );
    }
  } else if (uiStep === 'set-pin') {
    content = (
      <PinKeypadView
        key={`set-pin-${keypadResetToken}`}
        title={getTranslation('Onboarding-NoPin-Screen1_Header')}
        errorMessage={pinError}
        buttonLabel={getTranslation('Onboarding-Buttons_SetPIN')}
        onSubmit={(pin) => void handleSetPinSubmit(pin)}
        onDismissError={() => setPinError(undefined)}
        showLastDigit
        onClose={() => {
          newPinRef.current = '';
          confirmMismatchCountRef.current = 0;
          void goTo('4');
        }}
      />
    );
  } else if (uiStep === 'confirm-pin') {
    content = (
      <PinKeypadView
        key={`confirm-pin-${keypadResetToken}`}
        title={getTranslation('Onboarding-NoPin-Screen2_Header')}
        errorMessage={pinError}
        buttonLabel={getTranslation('Onboarding-Buttons_Confirm')}
        onSubmit={(pin) => void handleConfirmSubmit(pin)}
        onDismissError={() => setPinError(undefined)}
        showLastDigit
      />
    );
  } else if (uiStep === 'enter-current') {
    content = (
      <PinKeypadView
        key={`enter-current-${keypadResetToken}`}
        title={getTranslation('Onboarding-ExistingPIN-Screen1_Header')}
        errorMessage={pinError}
        buttonLabel={getTranslation('Global_Next')}
        onSubmit={(pin) => void handleEnterCurrentSubmit(pin)}
        onDismissError={() => setPinError(undefined)}
        showLastDigit={false}
        onClose={() => void goTo('4')}
      />
    );
  } else if (uiStep === 'all-set') {
    content = (
      <PinAllSetScreen
        onNext={() => void goTo('safety')}
        title={getTranslation('Onboarding-PINComplete_Header')}
        body={getTranslation('Onboarding-PINComplete_Body')}
        buttonLabel={getTranslation('Onboarding-Buttons_GotIt')}
      />
    );
  } else if (uiStep === 'safety') {
    content = (
      <PinSafetyScreen
        safetyPin={safetyPin}
        onDismiss={() => void goTo('5')}
        title={getTranslation('Onboarding-SafetyPIN')}
        body={getTranslation('More-Settings-PIN_SafetyScreenSectionText')}
        buttonLabel={getTranslation('Onboarding-Buttons_GotIt')}
      />
    );
  } else if (uiStep === '5') {
    content = (
      <OnboardingInfoScreen
        header={getTranslation('Onboarding-Screen5_Header')}
        body={getTranslation('Onboarding-Screen5_Body')}
        buttonLabel={getTranslation('Global_Next')}
        onNext={() => void goTo('6')}
        illustration={<OnboardingScreen5 size={320} />}
      />
    );
  } else if (uiStep === '6') {
    content = (
      <OnboardingTermsScreen
        onAgree={() => void handleAgree()}
        resetToken={termsResetToken}
      />
    );
  }

  return (
    <SafeAreaProvider style={styles.root}>
      <View style={styles.overlay}>{content}</View>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFill,
    backgroundColor: lightColors.white,
    zIndex: 30,
    elevation: 30,
  },
  overlay: {
    flex: 1,
    backgroundColor: lightColors.white,
  },
});

export default OnboardingOverlay;
