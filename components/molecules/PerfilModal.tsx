import React, { useEffect, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { LogOut, Pencil, UserRound } from 'lucide-react-native';
import { AnimatedPressable } from '@/components/base/AnimatedPressable';
import { useAuth } from '@/context/AuthContext';
import { Colors, Radius, Spacing, Typography } from '@/constants/theme';

type Props = { visivel: boolean; onFechar: () => void };

export function PerfilModal({ visivel, onFechar }: Props) {
  const { user, nomeAnonimo, signOut, atualizarNomeAnonimo } = useAuth();

  const nomeExibido = user
    ? ((user.user_metadata?.nome_completo as string | undefined) ?? user.email ?? 'Usuário')
    : (nomeAnonimo ?? '');

  const [editando, setEditando] = useState(false);
  const [nomeEdit, setNomeEdit] = useState(nomeExibido);

  useEffect(() => {
    setNomeEdit(nomeExibido);
    setEditando(false);
  }, [visivel, nomeExibido]);

  const inicial = nomeExibido.trim().charAt(0).toUpperCase() || null;

  const handleSalvarNome = async () => {
    const novo = nomeEdit.trim();
    if (!novo) return;
    await atualizarNomeAnonimo(novo);
    setEditando(false);
    onFechar();
    Alert.alert('Nome atualizado', 'Seu nome foi salvo com sucesso.');
  };

  const handleLogout = () => {
    Alert.alert('Sair da conta', 'Deseja encerrar sua sessão?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Sair',
        style: 'destructive',
        onPress: async () => {
          onFechar();
          await signOut();
          router.replace('/auth');
        },
      },
    ]);
  };

  const handleFazerLogin = () => {
    onFechar();
    router.replace('/auth');
  };

  return (
    <Modal
      visible={visivel}
      transparent
      animationType="slide"
      statusBarTranslucent
      onRequestClose={onFechar}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.overlay}
      >
        <AnimatedPressable
          onPress={onFechar}
          style={styles.backdrop}
          haptics={false}
          accessibilityLabel="Fechar perfil"
        />

        <View style={styles.sheet}>
          {/* Indicador de arrasto */}
          <View style={styles.handle} />

          {/* Avatar */}
          <View style={styles.avatarRow}>
            <View style={styles.avatar}>
              {inicial ? (
                <Text style={styles.avatarLetra}>{inicial}</Text>
              ) : (
                <UserRound size={28} color={Colors.white} />
              )}
            </View>
            <View style={styles.avatarInfo}>
              {user ? (
                <>
                  <Text style={styles.nome} numberOfLines={1}>
                    {nomeExibido}
                  </Text>
                  <Text style={styles.email} numberOfLines={1}>
                    {user.email}
                  </Text>
                </>
              ) : (
                <>
                  <Text style={styles.nome} numberOfLines={1}>
                    {nomeExibido || 'Sem conta'}
                  </Text>
                  <Text style={styles.email}>Navegando anonimamente</Text>
                </>
              )}
            </View>
          </View>

          <View style={styles.divider} />

          {/* Editar nome (anônimo) ou nome faltante (logado sem nome) */}
          {(!user || !(user.user_metadata?.nome_completo as string | undefined)) && (
            editando ? (
              <View style={styles.editRow}>
                <TextInput
                  style={styles.editInput}
                  value={nomeEdit}
                  onChangeText={setNomeEdit}
                  placeholder="Seu nome completo"
                  placeholderTextColor={Colors.mist}
                  autoCapitalize="words"
                  autoFocus
                  returnKeyType="done"
                  onSubmitEditing={handleSalvarNome}
                />
                <AnimatedPressable
                  onPress={handleSalvarNome}
                  disabled={!nomeEdit.trim()}
                  style={[styles.editSalvar, !nomeEdit.trim() && styles.btnDisabled]}
                  accessibilityLabel="Salvar nome"
                >
                  <Text style={styles.editSalvarText}>Salvar</Text>
                </AnimatedPressable>
              </View>
            ) : (
              <AnimatedPressable
                onPress={() => setEditando(true)}
                style={styles.item}
                accessibilityLabel="Editar nome"
              >
                <Pencil size={20} color={Colors.institutional} />
                <Text style={styles.itemText}>
                  {nomeExibido ? 'Editar nome' : 'Adicionar nome completo'}
                </Text>
              </AnimatedPressable>
            )
          )}

          {/* Logout ou fazer login */}
          {user ? (
            <AnimatedPressable
              onPress={handleLogout}
              style={styles.item}
              accessibilityLabel="Sair da conta"
            >
              <LogOut size={20} color={Colors.danger} />
              <Text style={[styles.itemText, { color: Colors.danger }]}>Sair da conta</Text>
            </AnimatedPressable>
          ) : (
            <AnimatedPressable
              onPress={handleFazerLogin}
              style={styles.item}
              accessibilityLabel="Fazer login"
            >
              <UserRound size={20} color={Colors.institutional} />
              <Text style={styles.itemText}>Entrar ou criar conta</Text>
            </AnimatedPressable>
          )}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  sheet: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xxl,
    paddingTop: Spacing.md,
    gap: Spacing.xs,
  },
  handle: {
    alignSelf: 'center',
    width: 36,
    height: 4,
    borderRadius: Radius.pill,
    backgroundColor: Colors.border,
    marginBottom: Spacing.md,
  },

  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: Radius.pill,
    backgroundColor: Colors.institutional,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarLetra: { ...Typography.title, color: Colors.white },
  avatarInfo: { flex: 1, gap: 2 },
  nome: { ...Typography.bodyStrong, color: Colors.ink },
  email: { ...Typography.caption, color: Colors.gray },

  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.border,
    marginVertical: Spacing.sm,
  },

  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.md,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.sm,
  },
  itemText: { ...Typography.body, color: Colors.ink },

  editRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  editInput: {
    flex: 1,
    ...Typography.body,
    color: Colors.ink,
    backgroundColor: Colors.cloud,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  editSalvar: {
    backgroundColor: Colors.institutional,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  editSalvarText: { ...Typography.bodyStrong, color: Colors.white },
  btnDisabled: { opacity: 0.45 },
});
