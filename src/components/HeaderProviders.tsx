import Colors from '@/src/components/styles/colors';
import { FC, useState } from 'react';
import {
  Alert,
  ImageBackground,
  ImageSourcePropType,
  StyleSheet,
  View,
} from 'react-native';

import { Button } from '@/src/components/button';
import { Text } from '@/src/components/CustomText';
import EditAnswersMenu from '@/src/components/EditAnswersMenu';
import Filters from '@/src/components/Filters/Filters';

import useLocalStorage from '@/src/hooks/useLocalStorage';
import en from '@/src/lib/lang/en.json';
import es from '@/src/lib/lang/es.json';
import { getLocales } from 'expo-localization';
import { router, useGlobalSearchParams } from 'expo-router';
import { I18n } from 'i18n-js';
const activeBrlurImage: ImageSourcePropType = require('@/src/assets/images/blur_active.png');

type HeaderProvidersProps = {
  onFilter?: (filterState: any) => void;
};

export const HeaderProviders: FC<HeaderProvidersProps> = ({ onFilter }) => {
  const i18n = new I18n({ en, es });
  i18n.locale = getLocales()[0].languageCode || 'en';
  const routeName = useGlobalSearchParams()
  console.log(
    "routeName", routeName.urlSlug
  )
  const [openFilters, setOpenFilters] = useState<boolean>(false);

  const { removeStorage } = useLocalStorage();

  const handleOnCancelFilter = (): void => {
    toogleFilter();
  };
  const handleOnFilter = (filterState: any): void => {
    onFilter && onFilter(filterState);
    toogleFilter();
  };

  const toogleFilter = (): void => {
    setOpenFilters(!openFilters);
  };

  const handleOnselectEdit = async (selectedItem: any): Promise<void> => {
    if (selectedItem === 'UPDATE ANSWERS') {
        router.push('/(tabs)/info/[categories]/abortion/find-care/find-care-form');
    } else if (selectedItem === 'DELETE ANSWERS') {
      Alert.alert(
        'Confirm',
        'Are you sure you want to delete the entered data?',
        [
          {
            text: 'Cancel',
            style: 'cancel',
          },
          {
            text: 'OK',
            onPress: async () => {
              await removeStorage();
              router.push('/(tabs)/info/[categories]/abortion/find-care/find-care-form');
            },
          },
        ],
      );
    }
  };

  if (openFilters) {
    return (
      <Filters onFilter={handleOnFilter} onCancel={handleOnCancelFilter} />
    );
  }

  return (
    <View>
      <View style={styles.container}>
        <Button
          onPress={() => {
            router.push('/(tabs)/info/[categories]/abortion/provider');
          }}
          style={[
            styles.buttons,
            styles.routerButtons,
            routeName === 'providers' && styles.btnActive,
          ]}
          shape="square"
          color="transparent">
          <ImageBackground
            imageStyle={routeName !== 'providers' && styles.hidden}
            style={styles.bgImage}
            source={activeBrlurImage}
            resizeMode="cover">
            <Text fontVariant="medium" color={Colors.black}>
              {i18n.t('nav_bar_providers').toLocaleUpperCase()}
            </Text>
          </ImageBackground>
        </Button>

        <Button
          onPress={() => {
            router.push('/(tabs)/info/[categories]/abortion/provider/support');
          }}
          style={[
            styles.buttons,
            styles.routerButtons,
            routeName === 'support' && styles.btnActive,
          ]}
          shape="square"
          color="transparent">
          <ImageBackground
            imageStyle={routeName !== 'support' && styles.hidden}
            style={styles.bgImage}
            source={activeBrlurImage}
            resizeMode="cover">
            <Text fontVariant="medium" color={Colors.black}>
              {i18n.t('nav_bar_support').toLocaleUpperCase()}
            </Text>
          </ImageBackground>
        </Button>
      </View>
      <View className="flex-row" style={styles.containerButtons}>
        <EditAnswersMenu onSelect={handleOnselectEdit} />
        <Button
          onPress={toogleFilter}
          style={[styles.buttons, styles.buttons_simple, styles.buttons_right]}
          shape="square"
          color="white"
          className="items-end">
          <Text fontVariant="medium" color={Colors.black}>
            {i18n.t('nav_bar_filter').toLocaleUpperCase()}
          </Text>
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },
  containerButtons: {
    flexDirection: 'row',
    borderBottomColor: Colors.black,
    borderBottomWidth: 1,
  },
  buttons: {
    position: 'relative',
    flex: 1,
    height: 48,
  },
  buttons_simple: {
    borderWidth: 0,
  },
  buttons_left: {
    alignItems: 'flex-start',
  },
  buttons_right: {
    alignItems: 'flex-end',
  },
  routerButtons: {
    padding: 0,
    borderBottomWidth: 3,
  },
  btnActive: {
    borderBottomColor: Colors.light.primary,
  },
  bgImage: {
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: '100%',
  },
  hidden: {
    display: 'none',
  },
});
