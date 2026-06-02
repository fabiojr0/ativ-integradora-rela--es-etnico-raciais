import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AnimatedPressable } from '@/components/base/AnimatedPressable';
import { Card } from '@/components/base/Card';
import { useAuth } from '@/context/AuthContext';
import { Colors, Radius, Spacing, Typography } from '@/constants/theme';

type Modo = 'entrar' | 'cadastrar';

export default function AuthScreen() {
  const { signIn, signUp, pularAuth } = useAuth();
  const insets = useSafeAreaInsets();
  const [modo, setModo] = useState<Modo>('entrar');
  const [nomeCompleto, setNomeCompleto] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [carregando, setCarregando] = useState(false);

  const handleSubmit = async () => {
    if (modo === 'cadastrar' && !nomeCompleto.trim()) {
      Alert.alert('Nome obrigatório', 'Informe seu nome completo para criar a conta.');
      return;
    }
    if (!email.trim() || !senha.trim()) {
      Alert.alert('Campos obrigatórios', 'Preencha e-mail e senha para continuar.');
      return;
    }
    setCarregando(true);
    const { erro } = modo === 'entrar'
      ? await signIn(email.trim(), senha)
      : await signUp(email.trim(), senha, nomeCompleto.trim());
    setCarregando(false);
    if (erro) {
      Alert.alert('Não foi possível continuar', erro);
      return;
    }
    router.replace('/(tabs)');
  };

  const handlePular = async () => {
    await pularAuth();
    router.replace('/(tabs)');
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        style={styles.screen}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + Spacing.xxl, paddingBottom: insets.bottom + Spacing.xl },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.appNome}>AfroConecta</Text>
          <Text style={styles.subtitulo}>
            Entre para salvar seu progresso e registros na nuvem, ou continue sem conta.
          </Text>
        </View>

        <Card style={styles.form}>
          <View style={styles.modoToggle}>
            <AnimatedPressable
              onPress={() => setModo('entrar')}
              style={[styles.modoBtn, modo === 'entrar' && styles.modoBtnAtivo]}
              accessibilityLabel="Entrar com conta existente"
            >
              <Text style={[styles.modoBtnText, modo === 'entrar' && styles.modoBtnTextAtivo]}>
                Entrar
              </Text>
            </AnimatedPressable>
            <AnimatedPressable
              onPress={() => setModo('cadastrar')}
              style={[styles.modoBtn, modo === 'cadastrar' && styles.modoBtnAtivo]}
              accessibilityLabel="Criar nova conta"
            >
              <Text style={[styles.modoBtnText, modo === 'cadastrar' && styles.modoBtnTextAtivo]}>
                Cadastrar
              </Text>
            </AnimatedPressable>
          </View>

          {modo === 'cadastrar' && (
            <View style={styles.field}>
              <Text style={styles.label}>Nome completo</Text>
              <TextInput
                style={styles.input}
                placeholder="Como você se chama?"
                placeholderTextColor={Colors.mist}
                value={nomeCompleto}
                onChangeText={setNomeCompleto}
                autoCapitalize="words"
                accessibilityLabel="Campo de nome completo"
              />
            </View>
          )}

          <View style={styles.field}>
            <Text style={styles.label}>E-mail</Text>
            <TextInput
              style={styles.input}
              placeholder="seu@email.com"
              placeholderTextColor={Colors.mist}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              accessibilityLabel="Campo de e-mail"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Senha</Text>
            <TextInput
              style={styles.input}
              placeholder="Mínimo 6 caracteres"
              placeholderTextColor={Colors.mist}
              value={senha}
              onChangeText={setSenha}
              secureTextEntry
              accessibilityLabel="Campo de senha"
            />
          </View>

          <AnimatedPressable
            onPress={handleSubmit}
            disabled={carregando}
            hapticStyle="medium"
            style={[styles.primaryBtn, carregando && styles.btnDisabled]}
            accessibilityLabel={modo === 'entrar' ? 'Entrar na conta' : 'Criar conta'}
          >
            <Text style={styles.primaryBtnText}>
              {carregando
                ? (modo === 'entrar' ? 'Entrando...' : 'Cadastrando...')
                : (modo === 'entrar' ? 'Entrar' : 'Criar conta')}
            </Text>
          </AnimatedPressable>
        </Card>

        <AnimatedPressable
          onPress={handlePular}
          style={styles.pularBtn}
          accessibilityLabel="Continuar sem criar conta"
        >
          <Text style={styles.pularText}>Continuar sem conta</Text>
        </AnimatedPressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.cloud },
  content: { paddingHorizontal: Spacing.xl, gap: Spacing.xl },

  header: { alignItems: 'center', gap: Spacing.md },
  appNome: { ...Typography.display, color: Colors.institutional, textAlign: 'center' },
  subtitulo: {
    ...Typography.body,
    color: Colors.graphite,
    textAlign: 'center',
    paddingHorizontal: Spacing.md,
  },

  form: { gap: Spacing.md },

  modoToggle: {
    flexDirection: 'row',
    backgroundColor: Colors.cloud,
    borderRadius: Radius.md,
    padding: 4,
  },
  modoBtn: {
    flex: 1,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.sm,
    alignItems: 'center',
  },
  modoBtnAtivo: {
    backgroundColor: Colors.surface,
    shadowColor: Colors.ink,
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  modoBtnText: { ...Typography.bodyStrong, color: Colors.gray },
  modoBtnTextAtivo: { color: Colors.institutional },

  field: { gap: 6 },
  label: { ...Typography.caption, color: Colors.graphite },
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

  primaryBtn: {
    backgroundColor: Colors.institutional,
    borderRadius: Radius.md,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  btnDisabled: { opacity: 0.6 },
  primaryBtnText: { ...Typography.bodyStrong, color: Colors.white },

  pularBtn: { alignItems: 'center', paddingVertical: Spacing.md },
  pularText: { ...Typography.body, color: Colors.gray },
});
