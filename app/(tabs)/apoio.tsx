/**
 * Tela Apoio e Denúncia — contatos úteis e órgãos de apoio.
 *
 * Os contatos abrem o discador (tel:) diretamente. A lista de ONGs/órgãos
 * locais é mock e deve ser alimentada por dados reais/geolocalizados depois.
 */

import React, { useCallback } from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';
import { ExternalLink, MapPin, Phone } from 'lucide-react-native';
import { AnimatedPressable } from '@/components/base/AnimatedPressable';
import { Card } from '@/components/base/Card';
import { ScreenScaffold } from '@/components/molecules/ScreenScaffold';
import { SectionHeader } from '@/components/molecules/SectionHeader';
import { Colors, Radius, Spacing, Typography } from '@/constants/theme';

type Contato = { nome: string; descricao: string; telefone: string };
type Orgao = { nome: string; tipo: string; cidade: string; buscaMaps: string };

const contatos: Contato[] = [
  {
    nome: 'Disque 100',
    descricao: 'Direitos Humanos · denúncias de discriminação',
    telefone: '100',
  },
  {
    nome: 'Polícia (190)',
    descricao: 'Emergência e risco imediato',
    telefone: '190',
  },
  {
    nome: 'Disque 180',
    descricao: 'Atendimento à mulher',
    telefone: '180',
  },
];

const orgaos: Orgao[] = [
  {
    nome: 'Defensoria Pública',
    tipo: 'Apoio jurídico gratuito',
    cidade: 'Sua cidade',
    buscaMaps: 'Defensoria Pública perto de mim',
  },
  {
    nome: 'Delegacia de Crimes Raciais',
    tipo: 'Registro especializado',
    cidade: 'Sua cidade',
    buscaMaps: 'Delegacia de crimes raciais perto de mim',
  },
  {
    nome: 'Centro de Referência (CRAS)',
    tipo: 'Apoio psicossocial',
    cidade: 'Sua cidade',
    buscaMaps: 'CRAS Centro de Referência de Assistência Social perto de mim',
  },
];

export default function ApoioScreen() {
  const ligar = useCallback((telefone: string) => {
    Linking.openURL(`tel:${telefone}`).catch(() => {});
  }, []);

  // URL universal do Google Maps: abre o app de mapas (ou o navegador)
  // com a busca já preenchida, em Android, iOS e web.
  const abrirMapa = useCallback((busca: string) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      busca
    )}`;
    Linking.openURL(url).catch(() => {});
  }, []);

  return (
    <ScreenScaffold
      titulo="Apoio e denúncia"
      subtitulo="Você não está só. Encontre canais de proteção e acolhimento."
    >
      <View>
        <SectionHeader titulo="Contatos úteis" />
        <View style={styles.list}>
          {contatos.map((c) => (
            <AnimatedPressable
              key={c.telefone}
              onPress={() => ligar(c.telefone)}
              hapticStyle="medium"
              accessibilityLabel={`Ligar para ${c.nome}. ${c.descricao}.`}
            >
              <Card style={styles.row}>
                <View style={styles.iconWrap}>
                  <Phone size={22} color={Colors.institutional} />
                </View>
                <View style={styles.rowBody}>
                  <Text style={styles.rowTitle}>{c.nome}</Text>
                  <Text style={styles.rowDesc}>{c.descricao}</Text>
                </View>
              </Card>
            </AnimatedPressable>
          ))}
        </View>
      </View>

      <View>
        <SectionHeader titulo="Órgãos e ONGs próximos" />
        <View style={styles.list}>
          {orgaos.map((o) => (
            <AnimatedPressable
              key={o.nome}
              onPress={() => abrirMapa(o.buscaMaps)}
              accessibilityLabel={`Ver ${o.nome} no mapa.`}
              accessibilityHint="Abre o aplicativo de mapas com a busca"
            >
              <Card style={styles.row}>
                <View style={[styles.iconWrap, styles.iconWrapSoft]}>
                  <MapPin size={22} color={Colors.terracotta} />
                </View>
                <View style={styles.rowBody}>
                  <Text style={styles.rowTitle}>{o.nome}</Text>
                  <Text style={styles.rowDesc}>
                    {o.tipo} · {o.cidade}
                  </Text>
                  <View style={styles.mapaCta}>
                    <ExternalLink size={14} color={Colors.institutional} />
                    <Text style={styles.mapaCtaText}>Ver no mapa</Text>
                  </View>
                </View>
              </Card>
            </AnimatedPressable>
          ))}
        </View>
      </View>
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  list: { gap: Spacing.md },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.institutionalSoft,
  },
  iconWrapSoft: { backgroundColor: Colors.sand },
  rowBody: { flex: 1 },
  rowTitle: { ...Typography.bodyStrong, color: Colors.ink },
  rowDesc: { ...Typography.caption, color: Colors.gray, marginTop: 2 },
  mapaCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: Spacing.xs,
  },
  mapaCtaText: { ...Typography.caption, color: Colors.institutional },
});
