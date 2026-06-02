# AfroConecta — Guia de contexto para o Claude

> Leia este arquivo antes de qualquer tarefa no projeto.

## O que é o app

**AfroConecta** é um app mobile (React Native + Expo) focado em educação antirracista e apoio a vítimas de discriminação racial no Brasil. Seu público-alvo são pessoas negras e aliadas que querem aprender, conhecer seus direitos e registrar/denunciar ocorrências de racismo.

---

## Stack técnica

| Camada | Tecnologia |
|---|---|
| Framework | React Native 0.79 + Expo SDK 53 |
| Roteamento | Expo Router v5 (file-based, pasta `app/`) |
| Animações | React Native Reanimated 3 + expo-haptics |
| Backend/Auth | Supabase (PostgreSQL + Auth) |
| Persistência local | AsyncStorage (listas) + expo-secure-store (credenciais/nome) |
| Linguagem | TypeScript estrito |
| Ícones | lucide-react-native |

---

## Mapa de arquivos

```
app/
  _layout.tsx          ← Layout raiz: AuthProvider + NavigationGuard + NomeModal
  auth.tsx             ← Tela de login/cadastro/pular (mostrada no início se não autenticado)
  (tabs)/
    _layout.tsx        ← Navegação por abas (5 abas)
    index.tsx          ← Home: cabeçalho com avatar de perfil, botão emergência, dica, atalhos
    educacao.tsx       ← Artigos + quizzes de fixação
    direito.tsx        ← Legislação (Lei 7716, 14532, Estatuto Igualdade Racial) + passos
    apoio.tsx          ← Contatos (Disque 100, 190, 180) + órgãos com link para Maps
    registro.tsx       ← Formulário de ocorrência + lista de registros salvos
  artigo/[id].tsx      ← Artigo completo (rota dinâmica)
  quiz/[id].tsx        ← Quiz interativo com pontuação (salva resultado no Supabase)

components/
  base/
    AnimatedPressable.tsx  ← Botão com spring animation + haptics (use este sempre)
    Card.tsx               ← Superfície com sombra e borda
  molecules/
    ScreenScaffold.tsx     ← Wrapper padrão de tela (título, subtítulo, ScrollView)
    ContentCard.tsx        ← Card de artigo com navegação
    QuizCard.tsx           ← Card de quiz com navegação
    DetailHeader.tsx       ← Header com botão voltar para telas de detalhe
    EmergencyButton.tsx    ← Botão vermelho pulsante de denúncia urgente
    TipOfDayCard.tsx       ← Dica do dia com animação de entrada
    SectionHeader.tsx      ← Título de seção com ação opcional
    NomeModal.tsx          ← Modal global que pede nome completo ao usuário anônimo
    PerfilModal.tsx        ← Bottom sheet de perfil (logout, editar nome, fazer login)

context/
  AuthContext.tsx      ← Estado global de auth + nome anônimo + controle do NomeModal

hooks/
  useOcorrencias.ts    ← CRUD de ocorrências no AsyncStorage local

lib/
  supabase.ts          ← Cliente Supabase com SecureStore como storage de sessão
  db.ts                ← salvarOcorrencia() e salvarResultadoQuiz() para o Supabase

utils/
  storage.ts           ← readJSON / writeJSON sobre AsyncStorage

constants/
  theme.ts             ← Design tokens: Colors, Spacing, Radius, Typography, Shadow
  content.ts           ← Conteúdo estático: artigos, quizzes, dica, acessos rápidos

supabase/
  migrations/
    20260602000000_initial_schema.sql  ← Tabelas ocorrencias + resultados_quiz com RLS
```

---

## Fluxo de autenticação

```
App abre
  └─ AuthContext carrega sessão Supabase + chave "skip" do SecureStore
       ├─ Tem sessão ativa → vai direto para (tabs)
       ├─ Tem chave skip   → vai direto para (tabs) como anônimo
       └─ Nenhum           → redireciona para /auth

/auth
  ├─ "Entrar"          → signIn → (tabs)
  ├─ "Cadastrar"       → signUp (com nome completo) → (tabs)
  └─ "Continuar sem conta" → grava skip no SecureStore → (tabs)
```

**Ao salvar dados sem login:**
- `obterNomeParaSalvar()` verifica: logado → usa e-mail/nome do metadata; anônimo com nome salvo → retorna; anônimo sem nome → abre `NomeModal` → retorna Promise que resolve quando usuário digita.
- Nome anônimo fica salvo no `expo-secure-store` e no estado do `AuthContext`.

---

## Convenções de código

- **Componente de botão**: sempre use `AnimatedPressable` (nunca `TouchableOpacity`).
- **Tela nova**: use `ScreenScaffold` se tiver título/subtítulo padrão; caso contrário crie `ScrollView` com `paddingTop: insets.top`.
- **Cores**: sempre via `Colors.*` de `constants/theme.ts`. Nunca hex inline.
- **Espaçamento**: sempre via `Spacing.*`. Nunca número avulso.
- **Bordas**: sempre via `Radius.*`.
- **Tipografia**: sempre via `Typography.*` (spread no style). Nunca `fontSize` inline.
- **Ícones**: `lucide-react-native`. Tamanho padrão 20–24, cor via `Colors.*`.
- **Comentários**: só onde o "por quê" não é óbvio. Sem docstrings longas.

---

## Persistência de dados

| Dado | Onde |
|---|---|
| Sessão Supabase | `expo-secure-store` (via adaptador no cliente Supabase) |
| Decisão de pular auth (`auth_skip`) | `expo-secure-store` chave `@afroconecta/auth_skip` |
| Nome do usuário anônimo | `expo-secure-store` chave `@afroconecta/nome_anonimo` |
| Ocorrências (diário local) | `AsyncStorage` chave `@raizes/ocorrencias` |
| Ocorrências (nuvem) | Supabase tabela `ocorrencias` |
| Resultados de quiz (nuvem) | Supabase tabela `resultados_quiz` |

---

## Variáveis de ambiente

Arquivo `.env.local` (não commitado):

```
EXPO_PUBLIC_SUPABASE_URL=https://<projeto>.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=<chave-anon>
```

Prefixo `EXPO_PUBLIC_` obrigatório para variáveis acessíveis no cliente Expo.

---

## Conteúdo educativo (estático)

Tudo em `constants/content.ts`. Tipos exportados:

- `Artigo` — `id`, `categoria`, `titulo`, `resumo`, `cor`, `corpo: ArtigoSecao[]`
- `Quiz` — `id`, `titulo`, `descricao`, `cor`, `perguntas: QuizPergunta[]`
- `QuizPergunta` — `enunciado`, `opcoes[]`, `correta` (índice), `explicacao`
- `AcessoRapido` — `id`, `titulo`, `descricao`, `rota`
- `DicaDoDia` — `titulo`, `texto`

Conteúdo atual: 3 artigos, 3 quizzes (total ~16 perguntas), 3 acessos rápidos, 1 dica do dia.

---

## O que ainda é mock / pendente

- Conteúdo de artigos/quizzes: estático em `content.ts` → futuro CMS/API
- Lista de órgãos em `apoio.tsx`: mock sem geolocalização → futuro API por CEP/GPS
- Contatos de apoio: hardcoded → futuro dinâmico
- Anexos em ocorrências: não implementado
- Notificações push: não implementado
