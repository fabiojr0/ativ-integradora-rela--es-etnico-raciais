/**
 * QuizCard — cartão de um quiz na lista da tela Aprender.
 *
 * Mostra ícone, título, descrição e o número de perguntas. Ao tocar, navega
 * para a tela interativa do quiz (/quiz/[id]).
 */

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Brain, ChevronRight } from 'lucide-react-native';
import { AnimatedPressable } from '@/components/base/AnimatedPressable';
import { Card } from '@/components/base/Card';
import { Colors, Radius, Spacing, Typography } from '@/constants/theme';
import type { Quiz } from '@/constants/content';

export type QuizCardProps = {
  quiz: Quiz;
};

export function QuizCard({ quiz }: QuizCardProps) {
  const router = useRouter();
  const total = quiz.perguntas.length;

  return (
    <AnimatedPressable
      onPress={() => router.push({ pathname: '/quiz/[id]', params: { id: quiz.id } })}
      accessibilityLabel={`Quiz: ${quiz.titulo}. ${total} perguntas.`}
      accessibilityHint="Toque duas vezes para começar"
    >
      <Card style={styles.card}>
        <View style={[styles.icon, { backgroundColor: `${quiz.cor}1A` }]}>
          <Brain size={24} color={quiz.cor} />
        </View>
        <View style={styles.body}>
          <Text style={styles.title}>{quiz.titulo}</Text>
          <Text style={styles.meta}>{total} perguntas</Text>
        </View>
        <ChevronRight size={22} color={Colors.gray} />
      </Card>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  icon: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: { flex: 1 },
  title: { ...Typography.bodyStrong, color: Colors.ink },
  meta: { ...Typography.caption, color: Colors.gray, marginTop: 2 },
});
