import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { AnimatedPressable } from '@/components/base/AnimatedPressable';
import { useAuth } from '@/context/AuthContext';
import { Colors, Radius, Spacing, Typography } from '@/constants/theme';

export function NomeModal() {
  const { nomeModalVisivel, confirmarNome, cancelarNome } = useAuth();
  const [nome, setNome] = useState('');

  const handleConfirmar = () => {
    if (!nome.trim()) return;
    confirmarNome(nome);
    setNome('');
  };

  const handleCancelar = () => {
    cancelarNome();
    setNome('');
  };

  return (
    <Modal
      visible={nomeModalVisivel}
      transparent
      animationType="fade"
      statusBarTranslucent
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.overlay}
      >
        <View style={styles.card}>
          <Text style={styles.titulo}>Antes de salvar</Text>
          <Text style={styles.subtitulo}>
            Como devemos identificar esse registro? Seu nome não será compartilhado publicamente.
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Seu nome completo"
            placeholderTextColor={Colors.mist}
            value={nome}
            onChangeText={setNome}
            autoCapitalize="words"
            autoFocus
            returnKeyType="done"
            onSubmitEditing={handleConfirmar}
          />

          <View style={styles.acoes}>
            <AnimatedPressable
              onPress={handleCancelar}
              style={styles.btnSecundario}
              accessibilityLabel="Cancelar"
            >
              <Text style={styles.btnSecundarioText}>Cancelar</Text>
            </AnimatedPressable>
            <AnimatedPressable
              onPress={handleConfirmar}
              disabled={!nome.trim()}
              hapticStyle="medium"
              style={[styles.btnPrimario, !nome.trim() && styles.btnDisabled]}
              accessibilityLabel="Confirmar nome"
            >
              <Text style={styles.btnPrimarioText}>Confirmar</Text>
            </AnimatedPressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    gap: Spacing.md,
  },
  titulo: { ...Typography.heading, color: Colors.ink },
  subtitulo: { ...Typography.body, color: Colors.graphite },
  input: {
    ...Typography.body,
    color: Colors.ink,
    backgroundColor: Colors.cloud,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
  },
  acoes: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.xs,
  },
  btnSecundario: {
    flex: 1,
    borderRadius: Radius.md,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  btnSecundarioText: { ...Typography.bodyStrong, color: Colors.graphite },
  btnPrimario: {
    flex: 1,
    backgroundColor: Colors.institutional,
    borderRadius: Radius.md,
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  btnPrimarioText: { ...Typography.bodyStrong, color: Colors.white },
  btnDisabled: { opacity: 0.45 },
});
