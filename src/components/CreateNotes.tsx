import { lightColors } from '@/src/theme/colors';
import { FC, useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  View,
  ViewProps,
} from 'react-native';

import useNotesLocalStorage from '@/src/hooks/useNotesLocalStorage';

import { Text } from '@/src/components/CustomText';
import { Input } from '@/src/components/Input';
import Overlay from '@/src/components/Overlay/Overlay';
import { getTranslation } from '@/src/translations/getTranslation';

const maxLength: number = 500;
export type CreateNotesProps = ViewProps & {
  noteId: string;
  onOverlayClose: () => void;
};

const CreateNotes: FC<CreateNotesProps> = ({
  noteId,
  onOverlayClose,
  style,
  ...rest
}) => {
  const [inputNoteValue, setInputNoteValue] = useState<string>('');
  const { dataNotesStorage, getNotesStoredData, saveNotesStorageData } =
    useNotesLocalStorage();

  useEffect(() => {
    (async () => {
      await getNotesStoredData();
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [noteId]);

  useEffect(() => {
    const currentNote: string = dataNotesStorage[noteId]
      ? (dataNotesStorage[noteId] as string)
      : '';
    setInputNoteValue(currentNote);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataNotesStorage]);

  const handleOnChangeText = (text: string) => {
    setInputNoteValue(text);
  };

  const handleOnOverlayClose = () => {
    onOverlayClose();
  };

  const handleAddNote = async () => {
    await saveNotesStorageData({
      ...dataNotesStorage,
      [noteId]: inputNoteValue,
    });
    onOverlayClose();
  };

  return (
    <Overlay onOverlayClose={handleOnOverlayClose} style={styles.overlayStyle}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoidingView}>
        <View style={[style, styles.container]} {...rest}>
          <View style={styles.headerContainer}>
          <Pressable onPress={handleOnOverlayClose}>
            <Text
              color={lightColors.gray2}
              style={styles.headerContainerActionsButtonLabel}>
              { getTranslation('Global_Cancel') }
            </Text>
          </Pressable>
          <Pressable onPress={handleAddNote}>
            <Text
              color={lightColors.primary}
              style={styles.headerContainerActionsButtonLabel}>
              { getTranslation('notes_add_note') }
            </Text>
          </Pressable>
        </View>
        <View>
          <Input
            defaultValue={inputNoteValue}
            onChangeText={handleOnChangeText}
            maxLength={maxLength}
            icon="edit"
            variant="underline"
          />
          <Text
            size={12}
            color={lightColors.primary}
            style={styles.maxLengthLabel}>
            {inputNoteValue.length}/{maxLength}
          </Text>
        </View>
        </View>
      </KeyboardAvoidingView>
    </Overlay>
  );
};

const styles = StyleSheet.create({
  overlayStyle: {
    justifyContent: 'flex-end',
  },
  keyboardAvoidingView: {
    flex: 1,
    width: '100%',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: lightColors.white,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    padding: 12,
    width: '100%',
    minHeight: '20%',
    maxHeight: '40%',
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  headerContainerActionsButtonLabel: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  maxLengthLabel: {
    marginTop: 10,
    textAlign: 'right',
  },
});

export default CreateNotes;
