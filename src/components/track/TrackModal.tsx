import ExpandableAccordion, {
  type ExpandableAccordionTitle,
} from '@/src/components/accordion/ExpandableAccordion';
import { Text } from '@/src/components/CustomText';
import { Button } from '@/src/components/design-system/Button';
import { CloseXIcon } from '@/src/components/icons/CloseXIcon';
import { Input } from '@/src/components/Input';
import { BasalTemperatureInput } from '@/src/components/track/BasalTemperatureInput';
import { BinaryIconContent } from '@/src/components/track/BinaryIconContent';
import { BleedingContent } from '@/src/components/track/BleedingContent';
import { ContraceptionContent } from '@/src/components/track/ContraceptionContent';
import { SexualActivityContent } from '@/src/components/track/SexualActivityContent';
import { TestsContent } from '@/src/components/track/TestsContent';
import { TRACK_MODAL_ACCORDION_CONFIG } from '@/src/components/track/TrackModal.config';
import { trackModalStyles } from '@/src/components/track/TrackModal.styles';
import { useTrackForm } from '@/src/hooks/useTrackForm';
import { getCalendarDayByDate } from '@/src/storage/calendarQueries';
import { lightColors } from '@/src/theme/colors';
import type {
  BodySymptomNumericKey,
} from '@/src/types/calendarItemTypes';
import { BODY_LABELS } from '@/src/types/TrackIconTypes';
import { getTranslation } from '@/src/translations/getTranslation';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const formatTrackModalDate = (isoDate: string): string => {
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).format(date);
};

export interface TrackModalProps {
  visible: boolean;
  date: string;
  onClose: () => void;
  onSaved: () => void;
}

export const TrackModal = ({
  visible,
  date,
  onClose,
  onSaved,
}: TrackModalProps) => {
  const insets = useSafeAreaInsets();
  const scrollViewRef = useRef<ScrollView>(null);
  /** Which body numeric field input is open (`basalTemperature` / `fever`). */
  const [numericInputKey, setNumericInputKey] = useState<BodySymptomNumericKey | null>(null);
  /** Only one category accordion open at a time; null = all collapsed. */
  const [expandedTitle, setExpandedTitle] = useState<ExpandableAccordionTitle | null>(null);
  const {
    formData,
    loading,
    userSubmit,
    isTrackPeriodOn,
    save,
    hasDataInCategory,
    setNote,
    toggleEmotion,
    toggleBody,
    setBasalTemperature,
    setFever,
    setBleedingSize,
    setPeriodBleeding,
    incrementBloodClot,
    decrementBloodClot,
    incrementProduct,
    decrementProduct,
    incrementSexualOther,
    decrementSexualOther,
    incrementPregnancyProtection,
    decrementPregnancyProtection,
    incrementStiProtection,
    decrementStiProtection,
    setPill,
    toggleBarrierMethod,
    setIud,
    setImplant,
    setPatch,
    setRing,
    setShot,
    setTestResult,
  } = useTrackForm(date);

  useEffect(() => {
    if (!visible) {
      setExpandedTitle(null);
      setNumericInputKey(null);
    }
  }, [visible]);

  const handleAccordionExpandedChange = useCallback(
    (title: ExpandableAccordionTitle, expanded: boolean) => {
      setExpandedTitle(expanded ? title : null);
    },
    [],
  );

  const handleSave = useCallback(async () => {
    try {
      await save();
      onSaved();
      onClose();

      const verified = await getCalendarDayByDate(date);
      console.log('[TrackModal] Verified saved calendar day from DB:', verified);
    } catch {
      // Error is logged in useTrackForm.save()
    }
  }, [save, date, onSaved, onClose]);

  const numericInputVisible = numericInputKey !== null;
  const numericInputValue =
    numericInputKey === 'fever'
      ? formData.body.fever
      : numericInputKey === 'basalTemperature'
        ? formData.body.basalTemperature
        : undefined;
  const numericInputTitle =
    numericInputKey === 'fever'
      ? getTranslation(BODY_LABELS.fever)
      : getTranslation(BODY_LABELS.basalTemperature);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="fullScreen"
      onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={trackModalStyles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <View style={[trackModalStyles.container, { paddingTop: insets.top }]}>
        <View style={trackModalStyles.header}>
          <View style={trackModalStyles.headerSpacer} />
          <Text
            size={24}
            lineHeight={30}
            weight="600"
            fontVariant="medium"
            color={lightColors.black}
            style={trackModalStyles.dateText}
            numberOfLines={1}
            ellipsizeMode="tail">
            {formatTrackModalDate(date)}
          </Text>
          <Pressable
            style={trackModalStyles.closeButton}
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel={getTranslation('Global_Cancel')}>
            <CloseXIcon size={28} />
          </Pressable>
        </View>

        {loading ? (
          <View style={trackModalStyles.loadingContainer}>
            <ActivityIndicator size="large" color={lightColors.primary} />
          </View>
        ) : (
          <ScrollView
            ref={scrollViewRef}
            style={trackModalStyles.scroll}
            contentContainerStyle={trackModalStyles.scrollContent}
            keyboardShouldPersistTaps="handled">
            {TRACK_MODAL_ACCORDION_CONFIG.map((config) => (
              <ExpandableAccordion
                key={config.title}
                title={config.title}
                displayTitle={getTranslation(config.labelKey)}
                filled={hasDataInCategory(config.category)}
                tooltipKey={config.tooltipKey}
                expanded={expandedTitle === config.title}
                onExpandedChange={(expanded) =>
                  handleAccordionExpandedChange(config.title, expanded)
                }>
                {config.category === 'bleeding' ? (
                  <BleedingContent
                    bleeding={formData.bleeding}
                    isPeriodBleeding={formData.isBleeding}
                    isTrackPeriodOn={isTrackPeriodOn}
                    onPeriodBleedingChange={setPeriodBleeding}
                    onSizeChange={setBleedingSize}
                    onIncrementBloodClot={incrementBloodClot}
                    onDecrementBloodClot={decrementBloodClot}
                    onIncrementProduct={incrementProduct}
                    onDecrementProduct={decrementProduct}
                  />
                ) : config.category === 'emotions' ? (
                  <BinaryIconContent
                    variant="emotions"
                    counts={formData.emotions}
                    onToggle={toggleEmotion}
                  />
                ) : config.category === 'body' ? (
                  <BinaryIconContent
                    variant="body"
                    counts={formData.body}
                    onToggle={toggleBody}
                    onOpenNumericInput={setNumericInputKey}
                  />
                ) : config.category === 'sexualActivity' ? (
                  <SexualActivityContent
                    sexualActivity={formData.sexualActivity}
                    onIncrementOther={incrementSexualOther}
                    onDecrementOther={decrementSexualOther}
                    onIncrementPregnancy={incrementPregnancyProtection}
                    onDecrementPregnancy={decrementPregnancyProtection}
                    onIncrementSti={incrementStiProtection}
                    onDecrementSti={decrementStiProtection}
                  />
                ) : config.category === 'contraception' ? (
                  <ContraceptionContent
                    contraception={formData.contraception}
                    onSetPill={setPill}
                    onToggleBarrier={toggleBarrierMethod}
                    onSetIud={setIud}
                    onSetImplant={setImplant}
                    onSetPatch={setPatch}
                    onSetRing={setRing}
                    onSetShot={setShot}
                  />
                ) : config.category === 'tests' ? (
                  <TestsContent
                    tests={formData.tests}
                    onSetTestResult={setTestResult}
                  />
                ) : config.category === 'note' ? (
                  <Input
                    value={formData.note ?? ''}
                    onChangeText={setNote}
                    multiline
                    maxLength={500}
                    onFocus={() => {
                      setTimeout(
                        () => scrollViewRef.current?.scrollToEnd({ animated: true }),
                        100,
                      );
                    }}
                  />
                ) : null}
              </ExpandableAccordion>
            ))}
          </ScrollView>
        )}

        {!numericInputVisible && (
          <View style={[trackModalStyles.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
            <Button
              label={getTranslation('save')}
              onPress={handleSave}
              disabled={loading || userSubmit}
            />
          </View>
        )}
        </View>
      </KeyboardAvoidingView>

      {/* Rendered inside this Modal so InputAccessoryView shares the same iOS window */}
      <BasalTemperatureInput
        visible={numericInputVisible}
        title={numericInputTitle}
        value={numericInputValue}
        onConfirm={(value) => {
          if (numericInputKey === 'fever') {
            setFever(value);
          } else {
            setBasalTemperature(value);
          }
        }}
        onClose={() => setNumericInputKey(null)}
      />
    </Modal>
  );
};
