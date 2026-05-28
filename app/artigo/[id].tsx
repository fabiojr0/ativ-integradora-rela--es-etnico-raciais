/**
 * Tela de detalhe do artigo (rota dinâmica /artigo/[id]).
 *
 * Lê o `id` da rota, localiza o artigo em `artigosDestaque` e renderiza o
 * corpo completo. Sem o cabeçalho nativo: usa DetailHeader para o botão voltar.
 */

import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DetailHeader } from '@/components/molecules/DetailHeader';
import { artigosDestaque } from '@/constants/content';
import { Colors, Radius, Spacing, Typography } from '@/constants/theme';

export default function ArtigoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const artigo = artigosDestaque.find((a) => a.id === id);

  if (!artigo) {
    return (
      <View
        style={[styles.screen, styles.center, { paddingTop: insets.top + Spacing.md }]}
      >
        <DetailHeader />
        <Text style={styles.notFound}>Artigo não encontrado.</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: insets.top + Spacing.md,
          paddingBottom: insets.bottom + Spacing.xxl,
        },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <DetailHeader />

      <View style={[styles.tag, { backgroundColor: `${artigo.cor}1A` }]}>
        <Text style={[styles.tagText, { color: artigo.cor }]}>
          {artigo.categoria}
        </Text>
      </View>

      <Text style={styles.titulo} accessibilityRole="header">
        {artigo.titulo}
      </Text>
      <Text style={styles.resumo}>{artigo.resumo}</Text>

      <View style={[styles.divider, { backgroundColor: artigo.cor }]} />

      {artigo.corpo.map((secao, i) => (
        <View key={i} style={styles.secao}>
          {secao.subtitulo ? (
            <Text style={styles.subtitulo} accessibilityRole="header">
              {secao.subtitulo}
            </Text>
          ) : null}
          {secao.paragrafos.map((paragrafo, j) => (
            <Text key={j} style={styles.paragrafo}>
              {paragrafo}
            </Text>
          ))}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.cloud },
  content: { paddingHorizontal: Spacing.lg },
  center: { alignItems: 'flex-start' },
  notFound: { ...Typography.body, color: Colors.gray, marginTop: Spacing.lg },

  tag: {
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.pill,
    marginBottom: Spacing.sm,
  },
  tagText: { ...Typography.caption },

  titulo: { ...Typography.display, color: Colors.ink, marginBottom: Spacing.sm },
  resumo: { ...Typography.body, color: Colors.gray },

  divider: {
    height: 3,
    width: 48,
    borderRadius: Radius.pill,
    marginVertical: Spacing.xl,
  },

  secao: { marginBottom: Spacing.xl, gap: Spacing.sm },
  subtitulo: { ...Typography.heading, color: Colors.ink },
  paragrafo: { ...Typography.body, color: Colors.graphite },
});
