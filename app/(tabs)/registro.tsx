/**
 * Tela Registrar Ocorrência — diário privado e local.
 *
 * Espaço seguro para a pessoa registrar relatos (data, local, descrição,
 * testemunhas) que servem como memória técnica para futuras denúncias.
 *
 * Privacidade: tudo é salvo SOMENTE no dispositivo, via `useOcorrencias`
 * (AsyncStorage). Nada é enviado para a internet.
 */

import React, { useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Lock, Trash2 } from 'lucide-react-native';
import { AnimatedPressable } from '@/components/base/AnimatedPressable';
import { Card } from '@/components/base/Card';
import { ScreenScaffold } from '@/components/molecules/ScreenScaffold';
import { SectionHeader } from '@/components/molecules/SectionHeader';
import { useOcorrencias } from '@/hooks/useOcorrencias';
import { Colors, Radius, Spacing, Typography } from '@/constants/theme';

const VAZIO = { data: '', local: '', descricao: '', testemunhas: '' };

export default function RegistroScreen() {
  const { ocorrencias, adicionar, remover } = useOcorrencias();
  const [form, setForm] = useState(VAZIO);
  const [salvando, setSalvando] = useState(false);

  const atualizar = (campo: keyof typeof VAZIO) => (valor: string) =>
    setForm((f) => ({ ...f, [campo]: valor }));

  const salvar = async () => {
    if (!form.descricao.trim()) {
      Alert.alert('Descrição obrigatória', 'Descreva o que aconteceu para salvar o registro.');
      return;
    }
    setSalvando(true);
    await adicionar({
      data: form.data.trim(),
      local: form.local.trim(),
      descricao: form.descricao.trim(),
      testemunhas: form.testemunhas.trim(),
    });
    setForm(VAZIO);
    setSalvando(false);
  };

  const confirmarRemocao = (id: string) => {
    Alert.alert('Apagar registro', 'Esta ação não pode ser desfeita.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Apagar', style: 'destructive', onPress: () => remover(id) },
    ]);
  };

  return (
    <ScreenScaffold
      titulo="Registrar ocorrência"
      subtitulo="Um diário privado para guardar o que aconteceu."
    >
      {/* Aviso de privacidade */}
      <View style={styles.privacy}>
        <Lock size={16} color={Colors.success} />
        <Text style={styles.privacyText}>
          Seus registros ficam apenas neste aparelho.
        </Text>
      </View>

      {/* Formulário */}
      <Card style={styles.form}>
        <Field
          label="Quando aconteceu?"
          placeholder="Ex.: 28/05/2026, por volta das 14h"
          value={form.data}
          onChangeText={atualizar('data')}
        />
        <Field
          label="Onde aconteceu?"
          placeholder="Ex.: ônibus linha 800, mercado, trabalho..."
          value={form.local}
          onChangeText={atualizar('local')}
        />
        <Field
          label="O que aconteceu? *"
          placeholder="Descreva os fatos com o máximo de detalhes."
          value={form.descricao}
          onChangeText={atualizar('descricao')}
          multiline
        />
        <Field
          label="Testemunhas"
          placeholder="Nomes e contatos, se houver."
          value={form.testemunhas}
          onChangeText={atualizar('testemunhas')}
        />

        <AnimatedPressable
          onPress={salvar}
          disabled={salvando}
          hapticStyle="medium"
          style={[styles.saveBtn, salvando && styles.saveBtnDisabled]}
          accessibilityLabel="Salvar registro de ocorrência"
        >
          <Text style={styles.saveBtnText}>
            {salvando ? 'Salvando...' : 'Salvar registro'}
          </Text>
        </AnimatedPressable>
      </Card>

      {/* Registros salvos */}
      <View>
        <SectionHeader titulo={`Registros salvos (${ocorrencias.length})`} />
        {ocorrencias.length === 0 ? (
          <Text style={styles.vazio}>
            Nenhum registro ainda. O que você salvar aparece aqui.
          </Text>
        ) : (
          <View style={styles.list}>
            {ocorrencias.map((o) => (
              <Card key={o.id}>
                <View style={styles.itemHeader}>
                  <Text style={styles.itemData}>
                    {o.data || 'Data não informada'}
                  </Text>
                  <AnimatedPressable
                    onPress={() => confirmarRemocao(o.id)}
                    hitSlop={10}
                    accessibilityLabel="Apagar este registro"
                  >
                    <Trash2 size={18} color={Colors.danger} />
                  </AnimatedPressable>
                </View>
                {o.local ? <Text style={styles.itemLocal}>{o.local}</Text> : null}
                <Text style={styles.itemDesc}>{o.descricao}</Text>
                {o.testemunhas ? (
                  <Text style={styles.itemTest}>
                    Testemunhas: {o.testemunhas}
                  </Text>
                ) : null}
              </Card>
            ))}
          </View>
        )}
      </View>
    </ScreenScaffold>
  );
}

// Campo de formulário rotulado e acessível.
function Field({
  label,
  multiline,
  ...inputProps
}: {
  label: string;
  placeholder?: string;
  value: string;
  onChangeText: (v: string) => void;
  multiline?: boolean;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        {...inputProps}
        accessibilityLabel={label}
        placeholderTextColor={Colors.mist}
        multiline={multiline}
        style={[styles.input, multiline && styles.inputMultiline]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  privacy: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: '#E9F3EC',
    borderRadius: Radius.md,
    padding: Spacing.md,
  },
  privacyText: { ...Typography.caption, color: Colors.success },

  form: { gap: Spacing.md },
  field: { gap: 6 },
  label: { ...Typography.caption, color: Colors.graphite },
  input: {
    ...Typography.body,
    color: Colors.ink,
    backgroundColor: Colors.cloud,
    borderRadius: Radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
  },
  inputMultiline: { minHeight: 96, textAlignVertical: 'top' },

  saveBtn: {
    backgroundColor: Colors.institutional,
    borderRadius: Radius.md,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  saveBtnDisabled: { opacity: 0.6 },
  saveBtnText: { ...Typography.bodyStrong, color: Colors.white },

  vazio: { ...Typography.body, color: Colors.gray },
  list: { gap: Spacing.md },
  itemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  itemData: { ...Typography.bodyStrong, color: Colors.ink },
  itemLocal: { ...Typography.caption, color: Colors.gray, marginTop: 2 },
  itemDesc: { ...Typography.body, color: Colors.graphite, marginTop: Spacing.sm },
  itemTest: { ...Typography.caption, color: Colors.gray, marginTop: Spacing.sm },
});
