import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';
import { LMSProvider, useLMS } from '../src/context/LMSContext';
import { AppleColors } from '../src/theme';

// Keep splash screen visible while we fetch resources if needed
SplashScreen.preventAutoHideAsync().catch(() => {});

function RootStack() {
  const { themeMode } = useLMS();
  const colors = AppleColors[themeMode];

  useEffect(() => {
    // Hide splash screen smoothly as soon as root layout mounts
    SplashScreen.hideAsync().catch(() => {});
  }, []);

  return (
    <>
      <StatusBar style={themeMode === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="course/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="lesson/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="test/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="test/result/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="teacher/dashboard" options={{ headerShown: false }} />
        <Stack.Screen name="admin/dashboard" options={{ headerShown: false }} />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <LMSProvider>
          <RootStack />
        </LMSProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
