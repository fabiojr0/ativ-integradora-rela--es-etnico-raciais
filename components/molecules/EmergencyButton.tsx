/**
 * EmergencyButton — botão de "Denúncia Urgente".
 *
 * Destaque visual máximo (cor de perigo + alto contraste) e uma animação de
 * "pulso" contínua que chama a atenção sem ser agressiva. O háptico é mais
 * forte (heavy) para reforçar a ação crítica.
 */

import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { PhoneCall, ShieldAlert } from 'lucide-react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { AnimatedPressable } from '@/components/base/AnimatedPressable';
import { Colors, Radius, Shadow, Spacing, Typography } from '@/constants/theme';

export type EmergencyButtonProps = {
  onPress: () => void;
};

export function EmergencyButton({ onPress }: EmergencyButtonProps) {
  const pulse = useSharedValue(0);

  useEffect(() => {
    // Pulso suave e infinito (vai-e-volta) para sinalizar urgência.
    pulse.value = withRepeat(
      withTiming(1, { duration: 1400, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, [pulse]);

  const haloStyle = useAnimatedStyle(() => ({
    opacity: 0.35 - pulse.value * 0.25,
    transform: [{ scale: 1 + pulse.value * 0.06 }],
  }));

  return (
    <View style={styles.wrap}>
      {/* Halo animado atrás do botão. `pointerEvents=none` evita roubar toques. */}
      <Animated.View pointerEvents="none" style={[styles.halo, haloStyle]} />

      <AnimatedPressable
        onPress={onPress}
        hapticStyle="heavy"
        pressScale={0.97}
        style={styles.button}
        accessibilityLabel="Denúncia urgente. Abrir canais de denúncia imediata."
        accessibilityHint="Toque duas vezes para ver os contatos de emergência"
      >
        <View style={styles.iconWrap}>
          <ShieldAlert size={26} color={Colors.white} />
        </View>
        <View style={styles.texts}>
          <Text style={styles.title}>Denúncia urgente</Text>
          <Text style={styles.subtitle}>
            Acesso rápido a canais de proteção
          </Text>
        </View>
        <PhoneCall size={22} color={Colors.white} />
      </AnimatedPressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { justifyContent: 'center' },
  halo: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: Radius.xl,
    backgroundColor: Colors.danger,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: Colors.danger,
    borderRadius: Radius.xl,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    ...Shadow.card,
    shadowColor: Colors.dangerDark,
    shadowOpacity: 0.35,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.dangerDark,
  },
  texts: { flex: 1 },
  title: { ...Typography.heading, color: Colors.white },
  subtitle: { ...Typography.caption, color: '#FCE9E6' },
});
