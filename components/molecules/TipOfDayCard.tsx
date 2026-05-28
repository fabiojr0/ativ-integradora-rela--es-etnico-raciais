/**
 * TipOfDayCard — "Dica do Dia" com entrada animada (fade + slide).
 *
 * A animação de entrada (estilo Reacticx) roda na UI thread via Reanimated.
 */

import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Lightbulb } from 'lucide-react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { Colors, Radius, Spacing, Typography } from '@/constants/theme';
import type { DicaDoDia } from '@/constants/content';

export type TipOfDayCardProps = {
  dica: DicaDoDia;
};

export function TipOfDayCard({ dica }: TipOfDayCardProps) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(1, { duration: 450 });
  }, [progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: (1 - progress.value) * 12 }],
  }));

  return (
    <Animated.View
      style={[styles.card, animatedStyle]}
      accessibilityRole="summary"
      accessibilityLabel={`${dica.titulo}. ${dica.texto}`}
    >
      <View style={styles.iconWrap}>
        <Lightbulb size={20} color={Colors.warning} />
      </View>
      <View style={styles.body}>
        <Text style={styles.titulo}>{dica.titulo}</Text>
        <Text style={styles.texto}>{dica.texto}</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: Spacing.md,
    backgroundColor: Colors.sand,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surface,
  },
  body: { flex: 1 },
  titulo: { ...Typography.caption, color: Colors.clay, marginBottom: 2 },
  texto: { ...Typography.body, color: Colors.ink },
});
