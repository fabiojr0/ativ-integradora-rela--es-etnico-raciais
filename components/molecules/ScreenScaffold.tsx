/**
 * ScreenScaffold — moldura comum das telas secundárias.
 *
 * Cuida da área segura, do título/subtítulo e do scroll, evitando repetição
 * entre Aprender, Direitos, Apoio e Registrar.
 */

import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing, Typography } from '@/constants/theme';

export type ScreenScaffoldProps = {
  titulo: string;
  subtitulo?: string;
  children: React.ReactNode;
};

export function ScreenScaffold({
  titulo,
  subtitulo,
  children,
}: ScreenScaffoldProps) {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + Spacing.md, paddingBottom: insets.bottom + Spacing.xxl },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.title} accessibilityRole="header">
          {titulo}
        </Text>
        {subtitulo ? <Text style={styles.subtitle}>{subtitulo}</Text> : null}
      </View>
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.cloud },
  content: { paddingHorizontal: Spacing.lg, gap: Spacing.lg },
  header: { gap: Spacing.xs, marginBottom: Spacing.xs },
  title: { ...Typography.display, color: Colors.ink },
  subtitle: { ...Typography.body, color: Colors.gray },
});
