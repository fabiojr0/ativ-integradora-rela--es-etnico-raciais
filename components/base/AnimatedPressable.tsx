/**
 * AnimatedPressable — primitivo de toque com feedback tátil + visual.
 *
 * Segue o padrão da Reacticx (reacticx.com/docs/guides): micro-animações na
 * UI thread via Reanimated e haptics nativos no toque. Use-o como base para
 * qualquer elemento clicável do app para garantir consistência de feedback.
 */

import React, { useCallback } from 'react';
import {
  Pressable,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

const AnimatedPressableBase = Animated.createAnimatedComponent(Pressable);

export type AnimatedPressableProps = PressableProps & {
  /** Quanto o elemento "afunda" ao ser pressionado (1 = sem efeito). */
  pressScale?: number;
  /** Liga/desliga o retorno háptico no toque. Padrão: true. */
  haptics?: boolean;
  /** Intensidade do háptico. Padrão: 'light'. */
  hapticStyle?: 'light' | 'medium' | 'heavy';
  style?: StyleProp<ViewStyle>;
};

const HAPTIC_MAP = {
  light: Haptics.ImpactFeedbackStyle.Light,
  medium: Haptics.ImpactFeedbackStyle.Medium,
  heavy: Haptics.ImpactFeedbackStyle.Heavy,
} as const;

export function AnimatedPressable({
  pressScale = 0.96,
  haptics = true,
  hapticStyle = 'light',
  style,
  onPressIn,
  onPressOut,
  accessibilityRole = 'button',
  children,
  ...rest
}: AnimatedPressableProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = useCallback<NonNullable<PressableProps['onPressIn']>>(
    (e) => {
      scale.value = withSpring(pressScale, { damping: 18, stiffness: 320 });
      if (haptics) {
        // Não bloqueamos a UI: o háptico é "fire and forget".
        Haptics.impactAsync(HAPTIC_MAP[hapticStyle]).catch(() => {});
      }
      onPressIn?.(e);
    },
    [scale, pressScale, haptics, hapticStyle, onPressIn]
  );

  const handlePressOut = useCallback<NonNullable<PressableProps['onPressOut']>>(
    (e) => {
      scale.value = withSpring(1, { damping: 16, stiffness: 260 });
      onPressOut?.(e);
    },
    [scale, onPressOut]
  );

  return (
    <AnimatedPressableBase
      {...rest}
      accessibilityRole={accessibilityRole}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[style, animatedStyle]}
    >
      {children}
    </AnimatedPressableBase>
  );
}
