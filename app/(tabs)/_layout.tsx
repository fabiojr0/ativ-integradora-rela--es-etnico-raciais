/**
 * Navegação por Abas (Tabs) do app "Raízes".
 *
 * Cinco destinos, conforme a arquitetura definida:
 *   Início · Aprender · Direitos · Apoio · Registrar
 *
 * Acessibilidade: cada aba define `tabBarAccessibilityLabel`, alvos de toque
 * confortáveis e cores de alto contraste (ativo = azul institucional).
 */

import React from 'react';
import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  BookOpen,
  House,
  LifeBuoy,
  type LucideIcon,
  NotebookPen,
  Scale,
} from 'lucide-react-native';
import { Colors, Spacing } from '@/constants/theme';

// Fábrica para evitar repetir a assinatura do ícone em cada aba.
const tabIcon =
  (Icon: LucideIcon) =>
  ({ color, size }: { color: string; size: number }) => (
    <Icon color={color} size={size} />
  );

export default function TabsLayout() {
  // O inset inferior cobre a barra de navegação do sistema (Android) e a
  // home indicator (iOS), evitando que a tab bar fique escondida atrás delas.
  const insets = useSafeAreaInsets();
  const bottomInset = Math.max(insets.bottom, Spacing.sm);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.institutional,
        tabBarInactiveTintColor: Colors.mist,
        tabBarStyle: {
          backgroundColor: Colors.surface,
          borderTopColor: Colors.border,
          height: 64 + bottomInset,
          paddingTop: 8,
          paddingBottom: bottomInset,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Início',
          tabBarAccessibilityLabel: 'Início. Painel principal.',
          tabBarIcon: tabIcon(House),
        }}
      />
      <Tabs.Screen
        name="educacao"
        options={{
          title: 'Aprender',
          tabBarAccessibilityLabel: 'Aprender. Trilhas e quizzes.',
          tabBarIcon: tabIcon(BookOpen),
        }}
      />
      <Tabs.Screen
        name="direito"
        options={{
          title: 'Direitos',
          tabBarAccessibilityLabel: 'Seus direitos. Leis e orientações.',
          tabBarIcon: tabIcon(Scale),
        }}
      />
      <Tabs.Screen
        name="apoio"
        options={{
          title: 'Apoio',
          tabBarAccessibilityLabel: 'Apoio e denúncia. Contatos úteis.',
          tabBarIcon: tabIcon(LifeBuoy),
        }}
      />
      <Tabs.Screen
        name="registro"
        options={{
          title: 'Registrar',
          tabBarAccessibilityLabel: 'Registrar ocorrência. Diário privado.',
          tabBarIcon: tabIcon(NotebookPen),
        }}
      />
    </Tabs>
  );
}
