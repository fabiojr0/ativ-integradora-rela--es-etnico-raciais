/**
 * Layout raiz do Expo Router.
 *
 * - GestureHandlerRootView: obrigatório para componentes baseados em gestos
 *   (carrosséis, sliders, switches da Reacticx) funcionarem em todo o app.
 * - SafeAreaProvider: expõe os insets seguros para telas e tab bar.
 * - Stack: navegação raiz. As abas vivem dentro do grupo "(tabs)".
 */

import 'react-native-gesture-handler';
import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Colors } from '@/constants/theme';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: Colors.cloud },
          }}
        >
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="artigo/[id]" />
          <Stack.Screen name="quiz/[id]" />
        </Stack>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
