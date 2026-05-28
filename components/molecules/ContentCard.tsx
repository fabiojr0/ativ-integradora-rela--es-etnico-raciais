/**
 * ContentCard — cartão de artigo/conteúdo educativo.
 *
 * Usa AnimatedPressable para feedback tátil e expõe rótulos de acessibilidade
 * descritivos (categoria + título). Ao tocar, navega para o detalhe do artigo,
 * a menos que `onPress` seja informado.
 */

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { AnimatedPressable } from '@/components/base/AnimatedPressable';
import { Card } from '@/components/base/Card';
import { Colors, Radius, Spacing, Typography } from '@/constants/theme';
import type { Artigo } from '@/constants/content';

export type ContentCardProps = {
  artigo: Artigo;
  onPress?: () => void;
};

export function ContentCard({ artigo, onPress }: ContentCardProps) {
  const router = useRouter();
  const handlePress =
    onPress ??
    (() => router.push({ pathname: '/artigo/[id]', params: { id: artigo.id } }));

  return (
    <AnimatedPressable
      onPress={handlePress}
      accessibilityLabel={`${artigo.categoria}. ${artigo.titulo}.`}
      accessibilityHint="Toque duas vezes para abrir o conteúdo"
    >
      <Card>
        {/* Barra de cor lateral indica a categoria do conteúdo. */}
        <View style={[styles.accent, { backgroundColor: artigo.cor }]} />

        <View style={styles.tagRow}>
          <View style={[styles.tag, { backgroundColor: `${artigo.cor}1A` }]}>
            <Text style={[styles.tagText, { color: artigo.cor }]}>
              {artigo.categoria}
            </Text>
          </View>
        </View>

        <Text style={styles.titulo}>{artigo.titulo}</Text>
        <Text style={styles.resumo} numberOfLines={2}>
          {artigo.resumo}
        </Text>

        <View style={styles.footer}>
          <Text style={styles.cta}>Ler artigo</Text>
          <ChevronRight size={18} color={Colors.institutional} />
        </View>
      </Card>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  accent: {
    position: 'absolute',
    left: 0,
    top: Spacing.lg,
    bottom: Spacing.lg,
    width: 4,
    borderRadius: Radius.pill,
  },
  tagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  tag: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.pill,
  },
  tagText: { ...Typography.caption },
  titulo: { ...Typography.heading, color: Colors.ink, marginBottom: 4 },
  resumo: { ...Typography.body, color: Colors.graphite },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: Spacing.md,
  },
  cta: { ...Typography.bodyStrong, color: Colors.institutional },
});
