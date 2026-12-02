import { Baloo2_700Bold, Baloo2_800ExtraBold } from '@expo-google-fonts/baloo-2';
import { Kalam_700Bold } from '@expo-google-fonts/kalam';
import { Nunito_400Regular, Nunito_700Bold, Nunito_800ExtraBold, useFonts } from '@expo-google-fonts/nunito';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { Body, Button, ErrorBanner, Title } from '@/components/ui';
import { Colors } from '@/constants/theme';
import { AppProvider, useApp } from '@/lib/store';

SplashScreen.preventAutoHideAsync();

/** Root of the app: loads fonts, then the saved data, then shows the screens. */
export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Baloo2_700Bold,
    Baloo2_800ExtraBold,
    Nunito_400Regular,
    Nunito_700Bold,
    Nunito_800ExtraBold,
    Kalam_700Bold,
  });

  useEffect(() => {
    // If a font fails we still open the app with the system font rather than hang.
    if (fontsLoaded || fontError) SplashScreen.hideAsync();
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) return null;

  return (
    <SafeAreaProvider>
      <AppProvider>
        <StatusBar style="dark" />
        <DataGate />
      </AppProvider>
    </SafeAreaProvider>
  );
}

/** Shows a loading or error state until the saved data is ready. */
function DataGate() {
  const { status, loadError, retryLoad } = useApp();

  if (status === 'loading') {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.cream }}>
        <ActivityIndicator size="large" color={Colors.ember} accessibilityLabel="Loading" />
      </View>
    );
  }

  if (status === 'error') {
    return (
      <View style={{ flex: 1, justifyContent: 'center', gap: 16, padding: 24, backgroundColor: Colors.cream }}>
        <Title>We couldn&apos;t open your data</Title>
        <ErrorBanner message={loadError ?? 'Something went wrong reading this phone’s storage.'} />
        <Body muted>Your requests and messages are saved on this phone. Try again, and if it keeps happening, restart the app.</Body>
        <Button label="Try again" icon="refresh-outline" onPress={retryLoad} />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: Colors.cream } }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="welcome" />
      <Stack.Screen name="sign-up" />
      <Stack.Screen name="sign-in" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="request/[id]" />
      <Stack.Screen name="chat/[id]" />
    </Stack>
  );
}
