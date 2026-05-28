/**
 * Card — superfície base reutilizável (camada "base" no padrão Reacticx).
 */

import React from 'react';
import { View, type StyleProp, type ViewStyle, StyleSheet } from 'react-native';
import { Colors, Radius, Shadow, Spacing } from '@/constants/theme';

export type CardProps = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  /** Remove a sombra quando o card está dentro de outra superfície. */
  flat?: boolean;
};

export function Card({ children, style, flat = false }: CardProps) {
  return (
    <View style={[styles.card, !flat && Shadow.card, style]}>{children}</View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
});
