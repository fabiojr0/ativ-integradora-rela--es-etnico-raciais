/**
 * Tela Início (Dashboard).
 *
 * Reúne os pontos de partida do app:
 *   1. Saudação + missão
 *   2. Botão de "Denúncia Urgente" (acesso rápido e destacado)
 *   3. Dica do Dia (animada)
 *   4. Atalhos para as demais áreas
 *   5. Artigos em destaque
 *
 * Construída com os componentes "estilo Reacticx" (Reanimated + haptics + a11y)
 * definidos em `components/`.
 */

import React, { useCallback, useState } from 'react';
import {
  Alert,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronRight, UserRound } from 'lucide-react-native';

import { AnimatedPressable } from '@/components/base/AnimatedPressable';
import { Card } from '@/components/base/Card';
import { ContentCard } from '@/components/molecules/ContentCard';
import { EmergencyButton } from '@/components/molecules/EmergencyButton';
import { PerfilModal } from '@/components/molecules/PerfilModal';
import { SectionHeader } from '@/components/molecules/SectionHeader';
import { TipOfDayCard } from '@/components/molecules/TipOfDayCard';
import { useAuth } from '@/context/AuthContext';
import { acessosRapidos, artigosDestaque, dicaDoDia } from '@/constants/content';
import { Colors, Radius, Spacing, Typography } from '@/constants/theme';

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user, nomeAnonimo } = useAuth();
  const [perfilVisivel, setPerfilVisivel] = useState(false);

  const inicial = (
    (user?.user_metadata?.nome_completo as string | undefined) ??
    nomeAnonimo ??
    ''
  ).trim().charAt(0).toUpperCase() || null;

  // Ação do botão de emergência: oferece ligar para o Disque 100
  // ou abrir a central de apoio.
  const handleEmergencia = useCallback(() => {
    Alert.alert(
      'Denúncia urgente',
      'Você pode acionar agora um canal de proteção:',
      [
        {
          text: 'Ligar 100 (Direitos Humanos)',
          onPress: () => Linking.openURL('tel:100').catch(() => {}),
        },
        {
          text: 'Ver canais de apoio',
          onPress: () => router.push('/apoio'),
        },
        { text: 'Cancelar', style: 'cancel' },
      ],
      { cancelable: true }
    );
  }, [router]);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + Spacing.md },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* 1. Cabeçalho */}
      <View style={styles.headerRow}>
        <View style={styles.headerTexts}>
          <Text style={styles.kicker}>AfroConecta</Text>
          <Text style={styles.title}>
            Conhecimento que combate o racismo
          </Text>
          <Text style={styles.subtitle}>
            Aprenda, conheça seus direitos e encontre apoio — tudo em um só lugar.
          </Text>
        </View>

        <AnimatedPressable
          onPress={() => setPerfilVisivel(true)}
          style={styles.avatarBtn}
          accessibilityLabel="Abrir perfil"
        >
          {inicial ? (
            <Text style={styles.avatarLetra}>{inicial}</Text>
          ) : (
            <UserRound size={22} color={Colors.white} />
          )}
        </AnimatedPressable>
      </View>

      <PerfilModal visivel={perfilVisivel} onFechar={() => setPerfilVisivel(false)} />

      {/* 2. Acesso rápido para denúncia */}
      <EmergencyButton onPress={handleEmergencia} />

      {/* 3. Dica do dia */}
      <TipOfDayCard dica={dicaDoDia} />

      {/* 4. Atalhos */}
      <View style={styles.section}>
        <SectionHeader titulo="Comece por aqui" />
        <View style={styles.quickGrid}>
          {acessosRapidos.map((item) => (
            <AnimatedPressable
              key={item.id}
              style={styles.quickItem}
              onPress={() => router.push(item.rota as never)}
              accessibilityLabel={`${item.titulo}. ${item.descricao}.`}
            >
              <Card flat style={styles.quickCard}>
                <Text style={styles.quickTitle}>{item.titulo}</Text>
                <Text style={styles.quickDesc}>{item.descricao}</Text>
                <ChevronRight
                  size={18}
                  color={Colors.institutional}
                  style={styles.quickChevron}
                />
              </Card>
            </AnimatedPressable>
          ))}
        </View>
      </View>

      {/* 5. Artigos em destaque */}
      <View style={styles.section}>
        <SectionHeader
          titulo="Em destaque"
          acaoLabel="Ver tudo"
          onAcaoPress={() => router.push('/educacao')}
        />
        <View style={styles.articles}>
          {artigosDestaque.map((artigo) => (
            <ContentCard key={artigo.id} artigo={artigo} />
          ))}
        </View>
      </View>

      <View style={{ height: insets.bottom + Spacing.xl }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.cloud },
  content: { paddingHorizontal: Spacing.lg, gap: Spacing.xl },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
  },
  headerTexts: { flex: 1, gap: Spacing.xs },
  avatarBtn: {
    width: 44,
    height: 44,
    borderRadius: Radius.pill,
    backgroundColor: Colors.institutional,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  avatarLetra: { ...Typography.bodyStrong, color: Colors.white },
  kicker: {
    ...Typography.caption,
    color: Colors.terracotta,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  title: { ...Typography.display, color: Colors.ink },
  subtitle: { ...Typography.body, color: Colors.gray },

  section: { gap: 0 },

  quickGrid: { flexDirection: 'row', gap: Spacing.md },
  quickItem: { flex: 1 },
  quickCard: {
    backgroundColor: Colors.institutionalSoft,
    borderColor: 'transparent',
    minHeight: 96,
    justifyContent: 'flex-start',
    paddingRight: Spacing.xl,
  },
  quickTitle: { ...Typography.bodyStrong, color: Colors.institutional },
  quickDesc: { ...Typography.caption, color: Colors.graphite, marginTop: 2 },
  quickChevron: { position: 'absolute', right: Spacing.md, top: Spacing.md },

  articles: { gap: Spacing.md },
});
