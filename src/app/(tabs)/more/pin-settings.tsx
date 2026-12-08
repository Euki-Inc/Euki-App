import { styles } from '@/src/app/(tabs)/more/pin-settings.styles';
import { KeyIllustration } from '@/src/assets/images/svg/KeyIllustration';
import { Text } from '@/src/components/CustomText';
import { Button } from '@/src/components/design-system/Button';
import { HeaderLayout } from '@/src/components/layout/HeaderLayout';
import CustomPopup from '@/src/components/more/CustomPopup';
import PinAllSetScreen from '@/src/components/more/PinAllSetScreen';
import PinKeypadView from '@/src/components/more/PinKeypadView';
import PinSafetyScreen from '@/src/components/more/PinSafetyScreen';
import { getPinCode, getSafetyPin, removePinCode, setPinCode } from '@/src/storage/pinStorage';
import { getTranslation } from '@/src/translations/getTranslation';
import { useFocusEffect } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { Modal, ScrollView, View } from 'react-native';

type PinFlowStep =
  | 'idle'
  | 'enter-current'
  | 'set-new'
  | 'confirm-new'
  | 'all-set'
  | 'safety-screen';

const PinSettingsScreen = () => {
  const [hasPin, setHasPin] = useState(false);
  const [flowStep, setFlowStep] = useState<PinFlowStep>('idle');
  const [error, setError] = useState<string | undefined>(undefined);
  const [removePopupVisible, setRemovePopupVisible] = useState(false);
  /** Safety PIN shown on 4.3.5 (1111, or 2222 when the user PIN is 1111). */
  const [safetyPin, setSafetyPin] = useState('1111');

  const currentPinRef = useRef<string | null>(null);
  const newPinRef = useRef<string>('');
  const confirmMismatchCountRef = useRef(0);
  const flowTypeRef = useRef<'set' | 'change' | 'remove'>('set');

  useFocusEffect(
    useCallback(() => {
      (async () => {
        const pin = await getPinCode();
        currentPinRef.current = pin;
        setHasPin(!!pin);
        setSafetyPin(pin ? getSafetyPin(pin) : '1111');
      })();
    }, []),
  );

  // ── Flow starters ──
  const startSetPin = useCallback(() => {
    flowTypeRef.current = 'set';
    newPinRef.current = '';
    confirmMismatchCountRef.current = 0;
    setError(undefined);
    setFlowStep('set-new');
  }, []);

  const startChangePin = useCallback(() => {
    flowTypeRef.current = 'change';
    newPinRef.current = '';
    confirmMismatchCountRef.current = 0;
    setError(undefined);
    setFlowStep('enter-current');
  }, []);

  const startRemovePin = useCallback(() => {
    flowTypeRef.current = 'remove';
    setError(undefined);
    setRemovePopupVisible(true);
  }, []);

  // ── Step handlers ──
  const handleEnterCurrentSubmit = useCallback(async (pin: string) => {
    if (pin === currentPinRef.current) {
      setError(undefined);
      if (flowTypeRef.current === 'remove') {
        await removePinCode();
        currentPinRef.current = null;
        setHasPin(false);
        setSafetyPin('1111');
        setFlowStep('idle');
      } else {
        setFlowStep('set-new');
      }
    } else {
      setError(getTranslation('Global-PIN_IncorrectError'));
    }
  }, []);

  const handleSetNewSubmit = useCallback((pin: string) => {
    newPinRef.current = pin;
    confirmMismatchCountRef.current = 0;
    setError(undefined);
    setFlowStep('confirm-new');
  }, []);

  const handleConfirmSubmit = useCallback(async (pin: string) => {
    if (pin === newPinRef.current) {
      await setPinCode(pin);
      currentPinRef.current = pin;
      setHasPin(true);
      setSafetyPin(getSafetyPin(pin));
      setError(undefined);
      setFlowStep('all-set');
    } else {
      confirmMismatchCountRef.current += 1;
      if (confirmMismatchCountRef.current >= 2) {
        // Second mismatch: go back to set-new
        confirmMismatchCountRef.current = 0;
        newPinRef.current = '';
        setError(getTranslation('More-Settings-PIN-Confirm_StartOverError'));
        setFlowStep('set-new');
      } else {
        setError(getTranslation('More-Settings-PIN-Confirm_MismatchError'));
      }
    }
  }, []);

  const handleRemoveContinue = useCallback(() => {
    setRemovePopupVisible(false);
    setFlowStep('enter-current');
  }, []);

  const handleRemoveCancel = useCallback(() => {
    setRemovePopupVisible(false);
    setFlowStep('idle');
  }, []);

  const handleAllSetNext = useCallback(() => {
    setFlowStep('safety-screen');
  }, []);

  const handleSafetyOk = useCallback(() => {
    setFlowStep('idle');
    setError(undefined);
  }, []);

  const handleCloseFlow = useCallback(() => {
    setFlowStep('idle');
    setError(undefined);
  }, []);

  const isModalOpen = flowStep !== 'idle';
  const noPinBodyParagraphs = getTranslation('More-Settings-PIN_SectionTextNoPIN')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <HeaderLayout title={getTranslation('More-Settings-PIN_PageHeader')} backButton>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.illustrationContainer}>
          <KeyIllustration size={375} />
        </View>

        <Text style={styles.heading}>{getTranslation('More-Settings-PIN_SectionHeader')}</Text>

        {!hasPin ? (
          <>
            {noPinBodyParagraphs.map((paragraph) => (
              <Text key={paragraph} style={styles.body}>
                {paragraph}
              </Text>
            ))}
            <Button label={getTranslation('More-Settings-PIN_SetButton')} onPress={startSetPin} style={{ marginTop: 16}}/>
          </>
        ) : (
          <>
            <Text style={styles.body}>
              {getTranslation('More-Settings-PIN_SectionTextChangePIN')}
            </Text>
            <Button label={getTranslation('More-Settings-PIN_ChangeButton')} onPress={startChangePin} style={{ marginBottom: 0}}/>
            <Button
              label={getTranslation('More-Settings-PIN_RemoveButton')}
              variant="secondary"
              onPress={startRemovePin}
            />
          </>
        )}
      </ScrollView>

      {/* Full-screen Modal so PIN flows cover the PIN settings header and tab bar. */}
      <Modal visible={isModalOpen} animationType="slide" presentationStyle="fullScreen">
        {flowStep === 'enter-current' ? (
          <PinKeypadView
            key="enter-current"
            title={getTranslation('More-Settings-PIN_EnterCurrentHeader')}
            errorMessage={error}
            buttonLabel={
              flowTypeRef.current !== 'remove'
                ? getTranslation('More-Settings-PIN-Current_NextButton')
                : getTranslation('More-Settings-PIN_RemoveButton')
            }
            onSubmit={handleEnterCurrentSubmit}
            onDismissError={() => setError(undefined)}
            showLastDigit={false}
            onClose={handleCloseFlow}
          />
        ) : flowStep === 'set-new' ? (
          <PinKeypadView
            key="set-new"
            title={getTranslation('More-Settings-PIN_SetPageHeader')}
            errorMessage={error}
            buttonLabel={getTranslation('More-Settings-PIN_SetButton')}
            onSubmit={handleSetNewSubmit}
            onDismissError={() => setError(undefined)}
            showLastDigit={true}
            onClose={handleCloseFlow}
          />
        ) : flowStep === 'confirm-new' ? (
          <PinKeypadView
            key="confirm-new"
            title={getTranslation('More-Settings-PIN-Confirm_Title')}
            errorMessage={error}
            buttonLabel={getTranslation('More-Settings-PIN-Confirm_Button')}
            onSubmit={handleConfirmSubmit}
            onDismissError={() => setError(undefined)}
            showLastDigit={true}
          />
        ) : flowStep === 'all-set' ? (
          <PinAllSetScreen onNext={handleAllSetNext} />
        ) : flowStep === 'safety-screen' ? (
          <PinSafetyScreen safetyPin={safetyPin} onDismiss={handleSafetyOk} />
        ) : null}
      </Modal>

      {/* Remove PIN confirmation — Continue opens Enter current PIN */}
      <CustomPopup
        visible={removePopupVisible}
        title={getTranslation('More-Settings-PIN-Remove_PopupTitle')}
        body={getTranslation('More-Settings-PIN-Remove_PopupBody')}
        buttons={[
          { label: getTranslation('Global_Cancel'), onPress: handleRemoveCancel },
          {
            label: getTranslation('continue'),
            onPress: handleRemoveContinue,
            destructive: true,
            bold: true,
          },
        ]}
      />
    </HeaderLayout>
  );
};

export default PinSettingsScreen;
