import { Stack } from 'expo-router';
import { LogBox } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Silence a benign reanimated dev warning ("Sending `onAnimatedValueUpdate`
// with no listeners registered") emitted during screen transitions. LogBox is
// dev-only, so this is a no-op in release builds.
LogBox.ignoreLogs(['Sending `onAnimatedValueUpdate` with no listeners registered']);

export default function Layout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="auto" />
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding" options={{ headerShown: false, presentation: 'modal' }} />
        <Stack.Screen name="paywall" options={{ title: 'Go Premium', presentation: 'modal' }} />
      </Stack>
    </SafeAreaProvider>
  );
}
