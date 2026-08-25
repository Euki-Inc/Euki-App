import { useFocusEffect } from '@react-navigation/native';
import { FC, useCallback } from 'react';
import {
  GestureResponderEvent,
  Pressable,
  StyleSheet,
  View,
  ViewProps,
} from 'react-native';

import { Text } from '@/src/components/CustomText';
import { Icon } from '@/src/components/Icons';
import { lightColors } from '@/src/theme/colors';
import useUserDataLocalStorage from '@/src/hooks/useUserLocalStorage';
import { router, usePathname } from 'expo-router';
import { IconPaths } from '../constants/iconPaths';

type AppHeaderProps = ViewProps & {
  title: string;
  navLink?: string | 'backToNative';
  showBookMark?: boolean;
  icon?: string;
};

const AppHeader: FC<AppHeaderProps> = ({
  title,
  navLink,
  icon = 'arrow-left',
  showBookMark = false,
  ...rest
}) => {
  // const navigation = useNavigation<any>();
  const { dataUserDataStorage, saveUserDataStorage, getUserDataStoredData } =
    useUserDataLocalStorage();
    const currentRoute = usePathname();
    const isFindCareForm = currentRoute.includes('/info/[categories]/abortion/find-care');

  const handleOnClick = (event: GestureResponderEvent) => {
    console.log(event);
  };

  useFocusEffect(
    useCallback(() => {
      getUserDataStoredData();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []),
  );

  const savePrevRoute = async (route: string) => {
    await saveUserDataStorage({
      ...dataUserDataStorage,
      prevRoute: route,
    });
  };

  const goBack = async () => {
    if (isFindCareForm) {
      router.push('/(tabs)/info/[categories]/abortion');
    } else {
    router.back();
    }
  };

  return (
    <View style={styles.container} {...rest}>
      <Pressable style={styles.arrowTextGroup} onPress={goBack}>
        {icon && <Icon size={24} color={lightColors.primary}  path={IconPaths.back}/>}
        <Text weight={500} color={lightColors.primary}>
          {title}
        </Text>
      </Pressable>
      <View className="flex-row items-center gap-2">
        <Pressable
          onPress={e => {
            handleOnClick(e);
          }}>
          {/* <Icon color={lightColors.primary} size={25} name="Info_SearchBarLabel" /> */}
        </Pressable>
        {showBookMark && (
          <Pressable
            onPress={e => {
              handleOnClick(e);
            }}>
            <Icon color={lightColors.primary} size={25} name="book-mark" />
          </Pressable>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 60,
    paddingHorizontal: 12,
    paddingVertical: 16,
    backgroundColor: lightColors.gray1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: lightColors.black,
  },
  arrowTextGroup: {
    flexDirection: 'row',
  }
});

export { AppHeader };
