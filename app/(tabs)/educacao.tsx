/**
 * Tela Aprender — trilhas de conteúdo educativo + quizzes de fixação.
 *
 * As trilhas usam os cards de conteúdo (abrem o artigo completo) e os quizzes
 * abrem a tela interativa com micro-animações.
 */

import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ContentCard } from '@/components/molecules/ContentCard';
import { QuizCard } from '@/components/molecules/QuizCard';
import { ScreenScaffold } from '@/components/molecules/ScreenScaffold';
import { SectionHeader } from '@/components/molecules/SectionHeader';
import { artigosDestaque, quizzes } from '@/constants/content';
import { Spacing } from '@/constants/theme';

export default function EducacaoScreen() {
  return (
    <ScreenScaffold
      titulo="Aprender"
      subtitulo="Trilhas de letramento racial no seu ritmo."
    >
      <View style={styles.section}>
        <SectionHeader titulo="Trilhas" />
        <View style={styles.list}>
          {artigosDestaque.map((artigo) => (
            <ContentCard key={artigo.id} artigo={artigo} />
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <SectionHeader titulo="Quizzes de fixação" />
        <View style={styles.list}>
          {quizzes.map((quiz) => (
            <QuizCard key={quiz.id} quiz={quiz} />
          ))}
        </View>
      </View>
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  section: { gap: 0 },
  list: { gap: Spacing.md },
});
