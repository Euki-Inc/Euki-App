import { lightColors } from '@/src/theme/colors';
import { Stack } from 'expo-router';

export default function MoreLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: lightColors.white },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'More' }} />
      <Stack.Screen name="cycle-settings" />
      <Stack.Screen name="pin-settings" />
      <Stack.Screen name="data-deletion" />
      <Stack.Screen name="our-mission" />
      <Stack.Screen name="build-euki-with-us" />
      <Stack.Screen name="privacy-at-euki" />
      <Stack.Screen name="privacy-best-practices" />
      <Stack.Screen name="privacy-questions" />
      <Stack.Screen name="privacy-statement" />
    </Stack>
  );
}
