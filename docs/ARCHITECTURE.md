# AfroConecta — Arquitetura técnica

## Visão geral

```
┌─────────────────────────────────────────────────────┐
│                   React Native (Expo)                │
│                                                     │
│  ┌──────────┐  ┌──────────┐  ┌────────────────────┐ │
│  │  /auth   │  │  (tabs)  │  │  artigo/ · quiz/   │ │
│  └──────────┘  └──────────┘  └────────────────────┘ │
│                                                     │
│  ┌──────────────────────────────────────────────┐   │
│  │           AuthContext (global)               │   │
│  │  user · session · nomeAnonimo · NomeModal    │   │
│  └──────────────────────────────────────────────┘   │
│                                                     │
│  ┌─────────────────┐   ┌──────────────────────────┐ │
│  │  AsyncStorage   │   │  expo-secure-store       │ │
│  │  ocorrências    │   │  sessão · skip · nome    │ │
│  └─────────────────┘   └──────────────────────────┘ │
└──────────────────────────┬──────────────────────────┘
                           │ HTTPS
                    ┌──────▼──────┐
                    │  Supabase   │
                    │  Auth · DB  │
                    └─────────────┘
```

---

## Roteamento (Expo Router v5)

O Expo Router usa a estrutura de pastas dentro de `app/` para gerar rotas automaticamente:

| Arquivo | Rota | Tipo |
|---|---|---|
| `app/auth.tsx` | `/auth` | Tela estática |
| `app/(tabs)/index.tsx` | `/` (tab) | Tab 1 |
| `app/(tabs)/educacao.tsx` | `/educacao` | Tab 2 |
| `app/(tabs)/direito.tsx` | `/direito` | Tab 3 |
| `app/(tabs)/apoio.tsx` | `/apoio` | Tab 4 |
| `app/(tabs)/registro.tsx` | `/registro` | Tab 5 |
| `app/artigo/[id].tsx` | `/artigo/:id` | Detalhe dinâmico |
| `app/quiz/[id].tsx` | `/quiz/:id` | Detalhe dinâmico |

### Guard de navegação

`NavigationGuard` (componente em `_layout.tsx`) roda um `useEffect` que:
1. Aguarda `carregando = false` do `AuthContext`
2. Se `authDecisionMade = false` e não está em `/auth` → redireciona para `/auth`
3. Se `authDecisionMade = true` e está em `/auth` → redireciona para `/(tabs)`

---

## AuthContext — estado global

```typescript
// Leitura de estado
user: User | null           // usuário Supabase (null se anônimo)
session: Session | null     // sessão ativa
carregando: boolean         // true enquanto lê SecureStore + Supabase
authDecisionMade: boolean   // true se logou OU clicou "pular"
nomeAnonimo: string | null  // nome salvo localmente para usuário sem conta

// Ações
signIn(email, senha)        // login com e-mail/senha
signUp(email, senha, nome)  // cadastro, salva nome em user_metadata
signOut()                   // limpa sessão + chaves SecureStore
pularAuth()                 // grava @afroconecta/auth_skip no SecureStore
atualizarNomeAnonimo(nome)  // atualiza nomeAnonimo no estado e SecureStore
obterNomeParaSalvar()       // Promise<string|null>: retorna nome ou abre NomeModal

// NomeModal (controlado pelo contexto)
nomeModalVisivel: boolean
confirmarNome(nome)         // grava nome e resolve a Promise
cancelarNome()              // resolve a Promise com null
```

### `obterNomeParaSalvar()` — fluxo

```
chamado (registro ou quiz)
  ├─ user logado?    → resolve(user.metadata.nome_completo ?? user.email)
  ├─ nomeAnonimo?    → resolve(nomeAnonimo)
  └─ nenhum         → abre NomeModal
                          ├─ confirmar → grava SecureStore, atualiza estado, resolve(nome)
                          └─ cancelar  → resolve(null) — dado salvo só localmente
```

---

## Camada de dados

### Local (AsyncStorage)

Gerenciado pelo hook `useOcorrencias`:

```typescript
type Ocorrencia = {
  id: string;         // `${Date.now()}-${random}`
  data: string;       // texto livre ("28/05/2026")
  local: string;
  descricao: string;  // obrigatório
  testemunhas: string;
  criadoEm: number;   // timestamp Unix
};
```

Chave: `@raizes/ocorrencias` (array JSON, mais recentes primeiro).

### Nuvem (Supabase)

Funções em `lib/db.ts`:

```typescript
salvarOcorrencia(ocorrencia, userId, nomeUsuario)
salvarResultadoQuiz({ userId, nomeUsuario, quizId, quizTitulo, acertos, total, percentagem })
```

Ambas são no-op silenciosas se `EXPO_PUBLIC_SUPABASE_URL` não estiver definida (permite rodar o app sem Supabase configurado).

### SecureStore (expo-secure-store)

| Chave | Valor | Quando |
|---|---|---|
| `@afroconecta/auth_skip` | `"1"` | Usuário clicou "Continuar sem conta" |
| `@afroconecta/nome_anonimo` | `"Nome Completo"` | Usuário forneceu nome no NomeModal |
| `sb-*` (Supabase interno) | tokens de sessão | Login ativo |

---

## Componentes-base

### `AnimatedPressable`

Toda interação tátil usa este componente. Internamente:
- `useSharedValue` + `withSpring` para escala na UI thread (sem janking)
- `expo-haptics` no `onPressIn` (fire-and-forget)
- Props relevantes: `pressScale` (default 0.96), `hapticStyle` (light/medium/heavy), `haptics` (bool)

### `Card`

Superfície com sombra adaptativa (iOS shadow + Android elevation), borda hairline e `borderRadius: Radius.lg`. Prop `flat` remove a sombra.

---

## Design system (`constants/theme.ts`)

### Colors (paleta)
- **Terracota** (`#C0623F`) — identidade, categoria
- **Institucional** (`#1F4E79`) — ações primárias, links, avatar
- **Danger** (`#C0392B`) — emergência, apagar
- **Success** (`#2E7D52`) — privacidade, correto
- **Cloud** (`#F4F4F1`) — fundo do app
- **Surface** (`#FFFFFF`) — cartões

### Typography
```
display    28/800  → títulos de tela
title      22/700  → subtítulos e resultados
heading    18/700  → títulos de seção
body       16/400  → texto corrido
bodyStrong 16/600  → labels e botões
caption    13/500  → metadados e labels de campo
```

---

## Diagrama de fluxo de salvamento

```
Usuário clica "Salvar" em registro.tsx
  │
  ├─ 1. adicionar() → AsyncStorage (local, imediato)
  │
  ├─ 2. obterNomeParaSalvar()
  │       ├─ logado com nome → nome do metadata
  │       ├─ anônimo com nome salvo → nomeAnonimo
  │       └─ sem nome → NomeModal aparece na frente de tudo
  │
  └─ 3. se nome !== null → salvarOcorrencia() → Supabase

Usuário termina quiz em quiz/[id].tsx
  │
  ├─ useEffect([finalizado]) dispara uma vez
  ├─ obterNomeParaSalvar() (mesmo fluxo acima)
  └─ se nome !== null → salvarResultadoQuiz() → Supabase
```
