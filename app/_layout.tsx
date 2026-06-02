import 'react-native-gesture-handler';
import React, { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Colors } from '@/constants/theme';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { NomeModal } from '@/components/molecules/NomeModal';

function NavigationGuard() {
  const { carregando, authDecisionMade } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (carregando) return;
    const naTelaAuth = segments[0] === 'auth';
    if (!authDecisionMade && !naTelaAuth) {
      router.replace('/auth');
    } else if (authDecisionMade && naTelaAuth) {
      router.replace('/(tabs)');
    }
  }, [carregando, authDecisionMade, segments, router]);

  return null;
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AuthProvider>
          <StatusBar style="dark" />
          <NavigationGuard />
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: Colors.cloud },
            }}
          >
            <Stack.Screen name="auth" />
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="artigo/[id]" />
            <Stack.Screen name="quiz/[id]" />
          </Stack>
          <NomeModal />
        </AuthProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
