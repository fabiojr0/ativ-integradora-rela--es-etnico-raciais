/**
 * DetailHeader — cabeçalho das telas de detalhe (artigo, quiz).
 *
 * Como o app usa `headerShown: false`, este componente fornece o botão de
 * voltar e o título com acessibilidade, mantendo o visual consistente.
 */

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { AnimatedPressable } from '@/components/base/AnimatedPressable';
import { Colors, Radius, Spacing, Typography } from '@/constants/theme';

export type DetailHeaderProps = {
  titulo?: string;
};

export function DetailHeader({ titulo }: DetailHeaderProps) {
  const router = useRouter();

  return (
    <View style={styles.row}>
      <AnimatedPressable
        onPress={() => router.back()}
        style={styles.backButton}
        accessibilityLabel="Voltar"
        accessibilityHint="Toque duas vezes para voltar à tela anterior"
        hitSlop={8}
      >
        <ChevronLeft size={24} color={Colors.institutional} />
      </AnimatedPressable>

      {titulo ? (
        <Text style={styles.titulo} numberOfLines={1} accessibilityRole="header">
          {titulo}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.institutionalSoft,
  },
  titulo: { ...Typography.bodyStrong, color: Colors.ink, flexShrink: 1 },
});
