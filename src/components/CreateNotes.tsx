import Colors from '@/src/components/styles/colors';
import { FC, useEffect, useState } from 'react';
import { Pressable, StyleSheet, View, ViewProps } from 'react-native';

import useNotesLocalStorage from '@/src/hooks/useNotesLocalStorage';

import { Text } from '@/src/components/CustomText';
import { Input } from '@/src/components/Input';
import Overlay from '@/src/components/Overlay/Overlay';
import * as en from '@/src/lib/lang/en.json';
import * as es from '@/src/lib/lang/es.json';
import { I18n } from 'i18n-js';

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
const i18n = new I18n({ en, es });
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
      <View style={[style, styles.container]} {...rest}>
        <View style={styles.headerContainer}>
          <Pressable onPress={handleOnOverlayClose}>
            <Text
              color={Colors.Gray2}
              style={styles.headerContainerActionsButtonLabel}>
              { i18n.t('cancel') }
            </Text>
          </Pressable>
          <Pressable onPress={handleAddNote}>
            <Text
              color={Colors.light.primary}
              style={styles.headerContainerActionsButtonLabel}>
              { i18n.t('notes_add_note') }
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
            color={Colors.light.primary}
            style={styles.maxLengthLabel}>
            {inputNoteValue.length}/{maxLength}
          </Text>
        </View>
      </View>
    </Overlay>
  );
};

const styles = StyleSheet.create({
  overlayStyle: {
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    padding: 12,
    width: '100%',
    height: '20%'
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
