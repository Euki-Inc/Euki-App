import ExpandableAccordion, {
  type ExpandableAccordionTitle,
} from '@/src/components/accordion/ExpandableAccordion';
import { Text } from '@/src/components/CustomText';
import { Button } from '@/src/components/design-system/Button';
import { CloseXIcon } from '@/src/assets/images/svg/CloseXIcon';
import { Input } from '@/src/components/Input';
import { BasalTemperatureInput } from '@/src/components/track/BasalTemperatureInput';
import { BinaryIconContent } from '@/src/components/track/BinaryIconContent';
import { BleedingContent } from '@/src/components/track/BleedingContent';
import { ContraceptionContent } from '@/src/components/track/ContraceptionContent';
import { SexualActivityContent } from '@/src/components/track/SexualActivityContent';
import { TestsContent } from '@/src/components/track/TestsContent';
import { TRACK_MODAL_ACCORDION_CONFIG } from '@/src/components/track/TrackModal.config';
import { trackModalStyles } from '@/src/components/track/TrackModal.styles';
import { useKeyboardHeight } from '@/src/hooks/useKeyboardHeight';
import { useTrackForm } from '@/src/hooks/useTrackForm';
import { getCalendarDayByDate } from '@/src/storage/calendarQueries';
import { lightColors } from '@/src/theme/colors';
import type {
  BodySymptomNumericKey,
} from '@/src/types/calendarItemTypes';
import { BODY_LABELS } from '@/src/types/TrackIconTypes';
import { getTranslation } from '@/src/translations/getTranslation';
import { formatDayViewDate } from '@/src/utils/datesHelper';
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

const NOTE_MAX_LENGTH = 500;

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
  const keyboardHeight = useKeyboardHeight();
  const scrollViewRef = useRef<ScrollView>(null);
  const scrollViewportRef = useRef<View>(null);
  const sectionRefs = useRef<Partial<Record<ExpandableAccordionTitle, View | null>>>({});
  const scrollOffsetRef = useRef(0);
  /** Android Modals don't resize for the keyboard — lift content by keyboard height. */
  const androidKeyboardInset =
    Platform.OS === 'android' && keyboardHeight > 0 ? keyboardHeight : 0;
  /** Which body numeric field input is open (`basalTemperature` / `fever`). */
  const [numericInputKey, setNumericInputKey] = useState<BodySymptomNumericKey | null>(null);
  /** Only one category accordion open at a time; null = all collapsed. */
  const [expandedTitle, setExpandedTitle] = useState<ExpandableAccordionTitle | null>(null);
  const {
    formData,
    loading,
    userSubmit,
    isTrackPeriodAllowed,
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

  const scrollSectionTitleToTop = useCallback((title: ExpandableAccordionTitle) => {
    const viewport = scrollViewportRef.current;
    const section = sectionRefs.current[title];
    if (!viewport || !section) {
      return;
    }
    viewport.measureInWindow((_vx, viewportY) => {
      section.measureInWindow((_sx, sectionY) => {
        const delta = sectionY - viewportY;
        if (Math.abs(delta) < 2) {
          return;
        }
        const nextY = Math.max(0, scrollOffsetRef.current + delta);
        scrollViewRef.current?.scrollTo({ y: nextY, animated: true });
      });
    });
  }, []);

  /** Pin the expanded category title to the top after collapse/expand layout settles. */
  useEffect(() => {
    if (!expandedTitle) {
      return;
    }
    const title = expandedTitle;
    const delay = Platform.OS === 'ios' ? 320 : 80;
    const timer = setTimeout(() => scrollSectionTitleToTop(title), delay);
    return () => clearTimeout(timer);
  }, [expandedTitle, scrollSectionTitleToTop]);

  /** After Android keyboard lifts the modal, keep the note field scrolled into view. */
  useEffect(() => {
    if (Platform.OS !== 'android' || androidKeyboardInset === 0) {
      return;
    }
    if (expandedTitle !== 'Notes') {
      return;
    }
    const timer = setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 50);
    return () => clearTimeout(timer);
  }, [androidKeyboardInset, expandedTitle]);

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
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        enabled={Platform.OS === 'ios'}>
        <View
          style={[
            trackModalStyles.container,
            {
              paddingTop: insets.top,
              // RN Modal on Android does not adjustResize; lift content above keyboard.
              paddingBottom: androidKeyboardInset,
            },
          ]}>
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
            {formatDayViewDate(date)}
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
          <View ref={scrollViewportRef} style={trackModalStyles.scroll} collapsable={false}>
          <ScrollView
            ref={scrollViewRef}
            style={trackModalStyles.scroll}
            contentContainerStyle={trackModalStyles.scrollContent}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
            scrollEventThrottle={16}
            onScroll={(e) => {
              scrollOffsetRef.current = e.nativeEvent.contentOffset.y;
            }}>
            {TRACK_MODAL_ACCORDION_CONFIG.map((config) => (
              <View key={config.title}>
                <ExpandableAccordion
                  title={config.title}
                  displayTitle={getTranslation(config.labelKey)}
                  filled={hasDataInCategory(config.category)}
                  tooltipKey={config.tooltipKey}
                  expanded={expandedTitle === config.title}
                  headerAnchorRef={(node) => {
                    sectionRefs.current[config.title] = node;
                  }}
                  onExpandedChange={(expanded) =>
                    handleAccordionExpandedChange(config.title, expanded)
                  }
                  onToggleAnimationEnd={(expanded) => {
                    if (expanded) {
                      scrollSectionTitleToTop(config.title);
                    }
                  }}>
                  {config.category === 'bleeding' ? (
                    <BleedingContent
                      bleeding={formData.bleeding}
                      isPeriodBleeding={formData.isBleeding}
                      isTrackPeriodAllowed={isTrackPeriodAllowed}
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
                    <View style={trackModalStyles.noteInputWrap}>
                      <Input
                        value={formData.note ?? ''}
                        onChangeText={setNote}
                        multiline
                        maxLength={NOTE_MAX_LENGTH}
                        style={trackModalStyles.noteInput}
                        focusedBorderColor={lightColors.primary}
                        blurredBorderColor={lightColors.primaryLighter}
                        onFocus={() => {
                          // Wait for Android keyboard inset to apply, then reveal the note field.
                          const delay = Platform.OS === 'android' ? 350 : 100;
                          setTimeout(
                            () => scrollViewRef.current?.scrollToEnd({ animated: true }),
                            delay,
                          );
                        }}
                      />
                      <Text
                        size={12}
                        color={lightColors.disabledColor}
                        style={trackModalStyles.noteCharCount}>
                        {(formData.note ?? '').length}/{NOTE_MAX_LENGTH}
                      </Text>
                    </View>
                  ) : null}
                </ExpandableAccordion>
              </View>
            ))}
          </ScrollView>
          </View>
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
