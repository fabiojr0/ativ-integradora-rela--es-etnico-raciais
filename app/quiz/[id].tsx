import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Check, RotateCcw, Trophy, X } from 'lucide-react-native';
import { AnimatedPressable } from '@/components/base/AnimatedPressable';
import { Card } from '@/components/base/Card';
import { DetailHeader } from '@/components/molecules/DetailHeader';
import { quizzes } from '@/constants/content';
import { useAuth } from '@/context/AuthContext';
import { salvarResultadoQuiz } from '@/lib/db';
import { Colors, Radius, Spacing, Typography } from '@/constants/theme';

export default function QuizScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const quiz = useMemo(() => quizzes.find((q) => q.id === id), [id]);
  const { user, obterNomeParaSalvar } = useAuth();

  const [indice, setIndice] = useState(0);
  const [selecionada, setSelecionada] = useState<number | null>(null);
  const [acertos, setAcertos] = useState(0);
  const [finalizado, setFinalizado] = useState(false);
  const jaSlvouRef = useRef(false);

  const reiniciar = useCallback(() => {
    setIndice(0);
    setSelecionada(null);
    setAcertos(0);
    setFinalizado(false);
    jaSlvouRef.current = false;
  }, []);

  const responder = useCallback(
    (opcao: number) => {
      if (selecionada !== null || !quiz) return;
      setSelecionada(opcao);
      if (opcao === quiz.perguntas[indice].correta) {
        setAcertos((a) => a + 1);
      }
    },
    [selecionada, quiz, indice]
  );

  const avancar = useCallback(() => {
    if (!quiz) return;
    if (indice + 1 >= quiz.perguntas.length) {
      setFinalizado(true);
      return;
    }
    setIndice((i) => i + 1);
    setSelecionada(null);
  }, [quiz, indice]);

  // Salva o resultado no Supabase ao finalizar o quiz.
  useEffect(() => {
    if (!finalizado || !quiz || jaSlvouRef.current) return;
    jaSlvouRef.current = true;
    const total = quiz.perguntas.length;
    const pct = Math.round((acertos / total) * 100);
    obterNomeParaSalvar().then((nome) => {
      if (nome === null) return;
      salvarResultadoQuiz({
        userId: user?.id ?? null,
        nomeUsuario: nome,
        quizId: quiz.id,
        quizTitulo: quiz.titulo,
        acertos,
        total,
        percentagem: pct,
      });
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finalizado]);

  if (!quiz) {
    return (
      <View style={[styles.screen, { paddingTop: insets.top + Spacing.md }]}>
        <DetailHeader />
        <Text style={styles.notFound}>Quiz não encontrado.</Text>
      </View>
    );
  }

  const baseStyle = {
    paddingTop: insets.top + Spacing.md,
    paddingBottom: insets.bottom + Spacing.xxl,
  } as const;

  if (finalizado) {
    const total = quiz.perguntas.length;
    const pct = Math.round((acertos / total) * 100);
    return (
      <ScrollView
        style={styles.screen}
        contentContainerStyle={[styles.content, baseStyle]}
        showsVerticalScrollIndicator={false}
      >
        <DetailHeader titulo={quiz.titulo} />

        <Card style={styles.resultCard}>
          <View style={[styles.resultIcon, { backgroundColor: `${quiz.cor}1A` }]}>
            <Trophy size={32} color={quiz.cor} />
          </View>
          <Text style={styles.resultTitle} accessibilityRole="header">
            Você acertou {acertos} de {total}
          </Text>
          <Text style={styles.resultPct}>{pct}% de aproveitamento</Text>
          <Text style={styles.resultMsg}>
            {pct >= 70
              ? 'Mandou muito bem! Continue se aprofundando no tema.'
              : 'Bom começo — revise o conteúdo e tente novamente.'}
          </Text>

          <AnimatedPressable
            onPress={reiniciar}
            style={[styles.primaryBtn, { backgroundColor: quiz.cor }]}
            accessibilityLabel="Refazer quiz"
          >
            <RotateCcw size={18} color={Colors.white} />
            <Text style={styles.primaryBtnText}>Refazer quiz</Text>
          </AnimatedPressable>
        </Card>
      </ScrollView>
    );
  }

  const pergunta = quiz.perguntas[indice];
  const respondida = selecionada !== null;
  const progresso = (indice + 1) / quiz.perguntas.length;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, baseStyle]}
      showsVerticalScrollIndicator={false}
    >
      <DetailHeader titulo={quiz.titulo} />

      <View style={styles.progressRow}>
        <Text style={styles.progressLabel}>
          Pergunta {indice + 1} de {quiz.perguntas.length}
        </Text>
      </View>
      <View style={styles.progressTrack}>
        <View
          style={[
            styles.progressFill,
            { width: `${progresso * 100}%`, backgroundColor: quiz.cor },
          ]}
        />
      </View>

      <Text style={styles.enunciado} accessibilityRole="header">
        {pergunta.enunciado}
      </Text>

      <View style={styles.opcoes}>
        {pergunta.opcoes.map((opcao, i) => {
          const correta = i === pergunta.correta;
          const escolhida = i === selecionada;
          const mostrarCerta = respondida && correta;
          const mostrarErrada = respondida && escolhida && !correta;

          return (
            <AnimatedPressable
              key={i}
              onPress={() => responder(i)}
              disabled={respondida}
              pressScale={respondida ? 1 : 0.97}
              style={[
                styles.opcao,
                !mostrarCerta && !mostrarErrada && styles.opcaoIdle,
                mostrarCerta && styles.opcaoCerta,
                mostrarErrada && styles.opcaoErrada,
              ]}
              accessibilityLabel={opcao}
              accessibilityState={{ disabled: respondida, selected: escolhida }}
            >
              <Text style={styles.opcaoText}>{opcao}</Text>
              {respondida && correta ? (
                <Check size={20} color={Colors.success} />
              ) : null}
              {respondida && escolhida && !correta ? (
                <X size={20} color={Colors.danger} />
              ) : null}
            </AnimatedPressable>
          );
        })}
      </View>

      {respondida ? (
        <Card flat style={styles.explicacaoCard}>
          <Text style={styles.explicacaoLabel}>
            {selecionada === pergunta.correta ? 'Correto!' : 'Quase lá'}
          </Text>
          <Text style={styles.explicacaoText}>{pergunta.explicacao}</Text>
        </Card>
      ) : null}

      {respondida ? (
        <AnimatedPressable
          onPress={avancar}
          style={[styles.primaryBtn, { backgroundColor: quiz.cor }]}
          accessibilityLabel={
            indice + 1 >= quiz.perguntas.length ? 'Ver resultado' : 'Próxima pergunta'
          }
        >
          <Text style={styles.primaryBtnText}>
            {indice + 1 >= quiz.perguntas.length ? 'Ver resultado' : 'Próxima'}
          </Text>
        </AnimatedPressable>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.cloud },
  content: { paddingHorizontal: Spacing.lg },
  notFound: { ...Typography.body, color: Colors.gray, marginTop: Spacing.lg },

  progressRow: { marginBottom: Spacing.sm },
  progressLabel: { ...Typography.caption, color: Colors.gray },
  progressTrack: {
    height: 6,
    borderRadius: Radius.pill,
    backgroundColor: Colors.border,
    overflow: 'hidden',
    marginBottom: Spacing.xl,
  },
  progressFill: { height: '100%', borderRadius: Radius.pill },

  enunciado: { ...Typography.title, color: Colors.ink, marginBottom: Spacing.lg },

  opcoes: { gap: Spacing.md },
  opcao: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
    padding: Spacing.lg,
    borderRadius: Radius.lg,
    borderWidth: 1.5,
    backgroundColor: Colors.surface,
  },
  opcaoIdle: { borderColor: Colors.border },
  opcaoCerta: { borderColor: Colors.success, backgroundColor: '#2E7D5214' },
  opcaoErrada: { borderColor: Colors.danger, backgroundColor: '#C0392B14' },
  opcaoText: { ...Typography.bodyStrong, color: Colors.ink, flex: 1 },

  explicacaoCard: {
    marginTop: Spacing.lg,
    backgroundColor: Colors.institutionalSoft,
    borderColor: 'transparent',
    gap: 4,
  },
  explicacaoLabel: { ...Typography.bodyStrong, color: Colors.institutional },
  explicacaoText: { ...Typography.body, color: Colors.graphite },

  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    marginTop: Spacing.xl,
    paddingVertical: Spacing.lg,
    borderRadius: Radius.lg,
  },
  primaryBtnText: { ...Typography.bodyStrong, color: Colors.white },

  resultCard: { alignItems: 'center', gap: Spacing.sm, paddingVertical: Spacing.xl },
  resultIcon: {
    width: 64,
    height: 64,
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  resultTitle: { ...Typography.title, color: Colors.ink, textAlign: 'center' },
  resultPct: { ...Typography.bodyStrong, color: Colors.gray },
  resultMsg: {
    ...Typography.body,
    color: Colors.graphite,
    textAlign: 'center',
    marginTop: Spacing.xs,
  },
});
