import { lightColors } from '@/src/theme/colors';
import { fontFamily, fontWeight } from '@/src/theme/fonts';
import { getTranslation } from '@/src/translations/getTranslation';
import React, { useEffect, useRef, useState } from 'react';
import {
  InputAccessoryView,
  Keyboard,
  KeyboardEvent,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const MAX_LENGTH = 5;
const ACCESSORY_ID = 'body-temp-accessory';

export type BasalTemperatureInputProps = {
  visible: boolean;
  value: number | undefined;
  /** Toolbar title — e.g. "Basal temperature" or "Fever". */
  title?: string;
  onConfirm: (value: number | undefined) => void;
  onClose: () => void;
};

/**
 * Overlay rendered inside TrackModal's <Modal> (same iOS window as the TextInput).
 *
 * iOS has a longstanding bug where InputAccessoryView loses its connection to
 * a TextInput after a blur/focus cycle, so instead of reusing one instance we
 * mount a brand-new TextInput + InputAccessoryView pair (fresh nativeID) every
 * time the input opens, and fully unmount them on close.
 *
 * Android: keyboard-height card positioned above the keyboard.
 */
export const BasalTemperatureInput = ({
  visible,
  value,
  title = 'Basal temperature',
  onConfirm,
  onClose,
}: BasalTemperatureInputProps) => {
  const inputRef = useRef<TextInput>(null);
  const [text, setText] = useState('');
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  // Bumped every time the input transitions closed -> open, forcing iOS to
  // mount a fresh TextInput/InputAccessoryView pair with a new nativeID.
  const [session, setSession] = useState(0);
  const wasVisible = useRef(false);

  // Android only: track keyboard height to position the card
  useEffect(() => {
    if (Platform.OS !== 'android') return;
    const show = Keyboard.addListener('keyboardDidShow', (e: KeyboardEvent) =>
      setKeyboardHeight(e.endCoordinates.height),
    );
    const hide = Keyboard.addListener('keyboardDidHide', () => setKeyboardHeight(0));
    return () => { show.remove(); hide.remove(); };
  }, []);

  // On each closed -> open transition: reset text and mint a fresh session.
  useEffect(() => {
    if (visible && !wasVisible.current) {
      setText(value !== undefined ? String(value) : '');
      setSession((s) => s + 1);
    }
    wasVisible.current = visible;
  }, [visible, value]);

  // Focus once the (possibly freshly-mounted) input is ready.
  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => inputRef.current?.focus(), 50);
    return () => clearTimeout(t);
  }, [visible, session]);

  const handleDone = () => {
    const parsed = parseFloat(text);
    const nextValue = isNaN(parsed) || text.trim() === '' ? undefined : parsed;

    const finish = () => {
      onConfirm(nextValue);
      onClose();
    };

    // Android: wait for keyboard hide so TrackModal footer doesn't remount
    // while Keyboard/window insets are still inflated (leaves a gap under Save).
    if (Platform.OS === 'android') {
      let finished = false;
      const complete = () => {
        if (finished) return;
        finished = true;
        sub.remove();
        finish();
      };
      const sub = Keyboard.addListener('keyboardDidHide', complete);
      Keyboard.dismiss();
      setTimeout(complete, 350);
      return;
    }

    Keyboard.dismiss();
    finish();
  };

  const handleClear = () => {
    setText('');
  };

  const handleBackdropPress = () => {
    if (Platform.OS === 'android') {
      let finished = false;
      const complete = () => {
        if (finished) return;
        finished = true;
        sub.remove();
        onClose();
      };
      const sub = Keyboard.addListener('keyboardDidHide', complete);
      Keyboard.dismiss();
      setTimeout(complete, 350);
      return;
    }
    Keyboard.dismiss();
    onClose();
  };

  const toolbar = (
    <View style={styles.toolbar}>
      <Pressable style={styles.toolbarBtn} onPress={handleClear} accessibilityRole="button">
        <Text style={styles.actionText}>{getTranslation('Global_Clear')}</Text>
      </Pressable>
      <Text style={styles.toolbarTitle}>{title}</Text>
      <Pressable style={styles.toolbarBtn} onPress={handleDone} accessibilityRole="button">
        <Text style={[styles.actionText, styles.doneAlign]}>{getTranslation('Global_Done')}</Text>
      </Pressable>
    </View>
  );

  const valueDisplay = (
    <View style={styles.inputArea}>
      <Text style={[styles.valueText, !text && styles.placeholder]}>
        {text || '0'}
      </Text>
      <View style={styles.underline} />
      <Text style={styles.charCount}>{text.length}/{MAX_LENGTH}</Text>
    </View>
  );

  // ── iOS ────────────────────────────────────────────────────────────────────
  // Fully unmount when closed; on next open a fresh session id produces a new
  // nativeID so iOS mounts a brand-new TextInput/InputAccessoryView pair
  // instead of trying (and failing) to reconnect a reused one.
  if (Platform.OS === 'ios') {
    if (!visible) return null;
    const accessoryId = `${ACCESSORY_ID}-${session}`;
    return (
      <React.Fragment key={session}>
        <Pressable style={StyleSheet.absoluteFillObject} onPress={handleBackdropPress} />

        <TextInput
          ref={inputRef}
          inputAccessoryViewID={accessoryId}
          style={styles.hiddenInput}
          value={text}
          onChangeText={setText}
          keyboardType="decimal-pad"
          maxLength={MAX_LENGTH}
          blurOnSubmit={false}
          accessibilityLabel={`${title} input`}
        />

        <InputAccessoryView nativeID={accessoryId}>
          <View style={styles.card}>
            {toolbar}
            {valueDisplay}
          </View>
        </InputAccessoryView>
      </React.Fragment>
    );
  }

  // ── Android ────────────────────────────────────────────────────────────────
  if (!visible) return null;
  return (
    <View style={StyleSheet.absoluteFillObject}>
      <Pressable style={StyleSheet.absoluteFillObject} onPress={handleBackdropPress} />
      <View style={[styles.card, styles.androidCard, { bottom: keyboardHeight }]}>
        {toolbar}
        <View style={styles.inputArea}>
          <TextInput
            ref={inputRef}
            style={styles.androidValueInput}
            value={text}
            onChangeText={setText}
            keyboardType="decimal-pad"
            returnKeyType="done"
            enterKeyHint="done"
            onSubmitEditing={handleDone}
            blurOnSubmit
            maxLength={MAX_LENGTH}
            textAlign="center"
            placeholder="0"
            placeholderTextColor={lightColors.gray}
            accessibilityLabel={`${title} input`}
          />
          <View style={styles.underline} />
          <Text style={styles.charCount}>{text.length}/{MAX_LENGTH}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: lightColors.white,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: lightColors.primaryLighter,
  },
  androidCard: {
    position: 'absolute',
    left: 0,
    right: 0,
  },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 4,
  },
  toolbarBtn: {
    minWidth: 60,
    paddingVertical: 4,
  },
  actionText: {
    fontSize: 16,
    fontFamily: fontFamily.regular,
    fontWeight: fontWeight.semibold as '600',
    color: lightColors.primaryDarker,
  },
  doneAlign: {
    textAlign: 'right',
  },
  toolbarTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 16,
    fontFamily: fontFamily.regular,
    fontWeight: fontWeight.regular as '400',
    color: lightColors.black,
  },
  inputArea: {
    alignItems: 'center',
    paddingHorizontal: 48,
    paddingTop: 12,
    paddingBottom: 18,
  },
  valueText: {
    width: '100%',
    textAlign: 'center',
    fontSize: 36,
    fontFamily: fontFamily.regular,
    fontWeight: fontWeight.regular as '400',
    color: lightColors.black,
  },
  placeholder: {
    color: lightColors.gray,
  },
  androidValueInput: {
    width: '100%',
    fontSize: 36,
    fontFamily: fontFamily.regular,
    fontWeight: fontWeight.regular as '400',
    color: lightColors.black,
    paddingVertical: 4,
    paddingHorizontal: 0,
  },
  underline: {
    width: '100%',
    height: 1.5,
    backgroundColor: lightColors.primary,
    marginTop: 4,
  },
  charCount: {
    alignSelf: 'flex-end',
    marginTop: 4,
    fontSize: 12,
    fontFamily: fontFamily.regular,
    fontWeight: fontWeight.regular as '400',
    color: lightColors.primaryDarker,
  },
  hiddenInput: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: 1,
    height: 1,
    opacity: 0,
  },
});
