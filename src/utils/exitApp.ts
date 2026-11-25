import { exitApp as nativeExitApp } from '@logicwind/react-native-exit-app';

/**
 * Close the app. Used by the safety PIN "Got it" / fake error dismiss flow.
 * Prefer this over `BackHandler.exitApp()`, which is Android-only.
 */
export function exitApp(): void {
  nativeExitApp();
}
