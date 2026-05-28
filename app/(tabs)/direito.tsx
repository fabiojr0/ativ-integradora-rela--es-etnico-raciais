/**
 * Tela Seus Direitos — guia prático de legislação e orientações.
 *
 * Conteúdo educativo inicial. Sempre que possível, oriente a vítima a buscar
 * apoio jurídico especializado (Defensoria Pública, OAB, etc.).
 */

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Card } from '@/components/base/Card';
import { ScreenScaffold } from '@/components/molecules/ScreenScaffold';
import { SectionHeader } from '@/components/molecules/SectionHeader';
import { Colors, Radius, Spacing, Typography } from '@/constants/theme';

type LeiCard = { titulo: string; texto: string };

const leis: LeiCard[] = [
  {
    titulo: 'Racismo (Lei 7.716/1989)',
    texto:
      'Crime inafiançável e imprescritível. Atinge toda a coletividade ofendida ' +
      '(ex.: negar emprego ou atendimento por raça/cor).',
  },
  {
    titulo: 'Injúria racial (Lei 14.532/2023)',
    texto:
      'Ofender a dignidade de alguém usando elementos de raça/cor passou a ser ' +
      'equiparado a racismo, com pena maior e inafiançável.',
  },
  {
    titulo: 'Estatuto da Igualdade Racial (Lei 12.288/2010)',
    texto:
      'Garante o direito à igualdade de oportunidades e ao combate à ' +
      'discriminação em saúde, educação, trabalho e cultura.',
  },
];

const passos: string[] = [
  'Garanta sua segurança e, se houver risco imediato, ligue 190.',
  'Reúna provas: prints, fotos, vídeos, áudios e nomes de testemunhas.',
  'Registre um Boletim de Ocorrência (presencial ou delegacia online).',
  'Procure a Defensoria Pública ou um(a) advogado(a) para orientação.',
];

export default function DireitoScreen() {
  return (
    <ScreenScaffold
      titulo="Seus direitos"
      subtitulo="O que diz a lei e como agir diante da discriminação."
    >
      <View>
        <SectionHeader titulo="A legislação" />
        <View style={styles.list}>
          {leis.map((lei) => (
            <Card key={lei.titulo}>
              <Text style={styles.leiTitulo}>{lei.titulo}</Text>
              <Text style={styles.leiTexto}>{lei.texto}</Text>
            </Card>
          ))}
        </View>
      </View>

      <View>
        <SectionHeader titulo="Sofri discriminação. E agora?" />
        <Card>
          {passos.map((passo, i) => (
            <View key={passo} style={styles.passoRow}>
              <View style={styles.passoNum}>
                <Text style={styles.passoNumText}>{i + 1}</Text>
              </View>
              <Text style={styles.passoTexto}>{passo}</Text>
            </View>
          ))}
        </Card>
      </View>
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  list: { gap: Spacing.md },
  leiTitulo: { ...Typography.heading, color: Colors.ink, marginBottom: 4 },
  leiTexto: { ...Typography.body, color: Colors.graphite },
  passoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  passoNum: {
    width: 26,
    height: 26,
    borderRadius: Radius.pill,
    backgroundColor: Colors.institutional,
    alignItems: 'center',
    justifyContent: 'center',
  },
  passoNumText: { ...Typography.caption, color: Colors.white },
  passoTexto: { ...Typography.body, color: Colors.ink, flex: 1 },
});
