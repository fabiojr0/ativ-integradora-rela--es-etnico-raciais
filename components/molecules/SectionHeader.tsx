/**
 * SectionHeader — título de seção com ação opcional ("Ver tudo").
 */

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AnimatedPressable } from '@/components/base/AnimatedPressable';
import { Colors, Spacing, Typography } from '@/constants/theme';

export type SectionHeaderProps = {
  titulo: string;
  acaoLabel?: string;
  onAcaoPress?: () => void;
};

export function SectionHeader({
  titulo,
  acaoLabel,
  onAcaoPress,
}: SectionHeaderProps) {
  return (
    <View style={styles.row}>
      <Text
        style={styles.titulo}
        accessibilityRole="header"
        // Garante leitura agradável por leitores de tela mesmo com texto longo.
        accessibilityLabel={titulo}
      >
        {titulo}
      </Text>

      {acaoLabel && onAcaoPress ? (
        <AnimatedPressable
          onPress={onAcaoPress}
          accessibilityLabel={`${acaoLabel}: ${titulo}`}
          hitSlop={8}
        >
          <Text style={styles.acao}>{acaoLabel}</Text>
        </AnimatedPressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  titulo: { ...Typography.heading, color: Colors.ink, flexShrink: 1 },
  acao: { ...Typography.caption, color: Colors.institutional },
});
