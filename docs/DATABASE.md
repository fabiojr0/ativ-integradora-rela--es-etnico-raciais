# AfroConecta — Banco de dados (Supabase)

## Projeto Supabase

- **URL:** `https://fbkfvhxbzsdvgweyrwzk.supabase.co`
- **Migration:** `supabase/migrations/20260602000000_initial_schema.sql`

---

## Tabelas

### `ocorrencias`

Registros de incidentes de racismo criados pelos usuários.

| Coluna | Tipo | Obrigatório | Descrição |
|---|---|---|---|
| `id` | `uuid` PK | sim | Gerado automaticamente |
| `user_id` | `uuid` FK → `auth.users` | não | Null se usuário anônimo |
| `nome_usuario` | `text` | não | Nome digitado pelo usuário |
| `data` | `text` | não | Quando ocorreu (texto livre) |
| `local` | `text` | não | Onde ocorreu |
| `descricao` | `text` | **sim** | Descrição do incidente |
| `testemunhas` | `text` | não | Nomes/contatos de testemunhas |
| `criado_em` | `timestamptz` | sim | `now()` por padrão |

### `resultados_quiz`

Resultados de quizzes completados.

| Coluna | Tipo | Obrigatório | Descrição |
|---|---|---|---|
| `id` | `uuid` PK | sim | Gerado automaticamente |
| `user_id` | `uuid` FK → `auth.users` | não | Null se usuário anônimo |
| `nome_usuario` | `text` | não | Nome do usuário |
| `quiz_id` | `text` | **sim** | ID do quiz (ex: `"microagressoes"`) |
| `quiz_titulo` | `text` | não | Título legível do quiz |
| `acertos` | `int` | **sim** | Número de acertos |
| `total` | `int` | **sim** | Total de perguntas |
| `percentagem` | `int` | **sim** | `round(acertos/total * 100)` |
| `criado_em` | `timestamptz` | sim | `now()` por padrão |

---

## Row Level Security (RLS)

Ambas as tabelas têm RLS habilitado.

### Políticas

| Tabela | Operação | Regra |
|---|---|---|
| `ocorrencias` | SELECT | `auth.uid() = user_id OR user_id IS NULL` |
| `ocorrencias` | INSERT | `true` (qualquer um, incluindo anônimo) |
| `resultados_quiz` | SELECT | `auth.uid() = user_id OR user_id IS NULL` |
| `resultados_quiz` | INSERT | `true` |

> Registros anônimos (`user_id = NULL`) são visíveis para qualquer SELECT autenticado ou anônimo via `anon key`. Para proteger registros anônimos no futuro, adicione uma política baseada em sessão ou troque para `service_role` no admin.

---

## Autenticação Supabase

O app usa **Email + Password** (provider padrão do Supabase Auth).

### `user_metadata` salvo no cadastro

```json
{
  "nome_completo": "Nome digitado no campo de cadastro"
}
```

Acessado em: `user.user_metadata?.nome_completo`

### Configuração do cliente (`lib/supabase.ts`)

```typescript
auth: {
  storage: SecureStoreAdapter,   // expo-secure-store
  autoRefreshToken: true,
  persistSession: true,
  detectSessionInUrl: false,     // obrigatório para React Native
}
```

---

## Como rodar as migrations

### Opção 1 — SQL Editor do Supabase (mais simples)

1. Acesse `dashboard.supabase.com → seu projeto → SQL Editor`
2. Cole o conteúdo de `supabase/migrations/20260602000000_initial_schema.sql`
3. Clique em **Run**

### Opção 2 — Supabase CLI

```bash
npm install -g supabase

supabase login
supabase link --project-ref fbkfvhxbzsdvgweyrwzk

supabase db push
```

---

## Variáveis de ambiente

Arquivo `.env.local` (não commitado, nunca versionar):

```env
EXPO_PUBLIC_SUPABASE_URL=https://fbkfvhxbzsdvgweyrwzk.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=<chave-anon-publica>
```

A `anon key` é pública por design (protegida pelas políticas RLS). Nunca use a `service_role key` no app mobile.

---

## Comportamento sem Supabase configurado

Se `EXPO_PUBLIC_SUPABASE_URL` estiver vazia (ou não definida), as funções `salvarOcorrencia` e `salvarResultadoQuiz` retornam `{ erro: null }` sem fazer requisição. O app funciona completamente offline usando apenas AsyncStorage.
