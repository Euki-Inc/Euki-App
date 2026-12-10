import CustomPopup from '@/src/components/more/CustomPopup';
import { getTranslation } from '@/src/translations/getTranslation';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';

const DO_NOT_SHOW_KEY = 'doNotShowExternalConfirmation';

/**
 * Hook that provides external link opening with the confirmation popup (spec 5.2).
 * Returns the popup component to render and a function to trigger it.
 */
export const useExternalLink = () => {
  const [visible, setVisible] = useState(false);
  const [pendingUrl, setPendingUrl] = useState<string | null>(null);
  const [doNotShow, setDoNotShow] = useState(false);
  const [checkboxChecked, setCheckboxChecked] = useState(false);

  useEffect(() => {
    (async () => {
      const stored = await AsyncStorage.getItem(DO_NOT_SHOW_KEY);
      setDoNotShow(stored === 'true');
    })();
  }, []);

  const openUrl = useCallback(
    async (url: string) => {
      // Re-check the preference each time (it may have been reset by Delete All)
      const stored = await AsyncStorage.getItem(DO_NOT_SHOW_KEY);
      if (stored === 'true') {
        router.push({ pathname: '/(tabs)/webview', params: { url } });
        return;
      }
      setPendingUrl(url);
      setCheckboxChecked(false);
      setVisible(true);
    },
    [],
  );

  const handleOk = useCallback(async () => {
    if (checkboxChecked) {
      await AsyncStorage.setItem(DO_NOT_SHOW_KEY, 'true');
      setDoNotShow(true);
    }
    setVisible(false);
    if (pendingUrl) {
      router.push({ pathname: '/(tabs)/webview', params: { url: pendingUrl } });
    }
    setPendingUrl(null);
  }, [checkboxChecked, pendingUrl]);

  const handleCancel = useCallback(() => {
    setVisible(false);
    setPendingUrl(null);
  }, []);

  const ExternalLinkPopup = useCallback(
    () => (
      <CustomPopup
        visible={visible}
        title={getTranslation('Global-Links_Alert-Header')}
        body={getTranslation('Global-Links_Alert-Body')}
        checkbox={{
          label: getTranslation('Global_Alert-CheckBox'),
          checked: checkboxChecked,
          onChange: setCheckboxChecked,
        }}
        buttons={[
          { label: getTranslation('Global_Cancel'), onPress: handleCancel },
          { label: getTranslation('Global-Links_Alert-Button'), onPress: handleOk, bold: true },
        ]}
      />
    ),
    [visible, checkboxChecked, handleCancel, handleOk],
  );

  return { openUrl, ExternalLinkPopup };
};
