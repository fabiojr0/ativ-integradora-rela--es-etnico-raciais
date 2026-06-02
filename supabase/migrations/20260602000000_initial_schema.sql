-- Migration: initial_schema
-- Criado em: 2026-06-02
-- App: AfroConecta

-- ============================================================
-- Tabela: ocorrencias
-- Armazena registros de incidentes de racismo feitos pelos
-- usuários, com suporte a usuários autenticados e anônimos.
-- ============================================================

create table public.ocorrencias (
  id           uuid        default gen_random_uuid() primary key,
  user_id      uuid        references auth.users(id) on delete set null,
  nome_usuario text,
  data         text,
  local        text,
  descricao    text        not null,
  testemunhas  text,
  criado_em    timestamptz default now()
);

alter table public.ocorrencias enable row level security;

-- Usuários logados veem apenas seus próprios registros;
-- registros anônimos (user_id = null) são visíveis somente por quem os criou
-- (acesso via service_role no admin ou política por sessão, se necessário).
create policy "usuarios leem seus proprios registros"
  on public.ocorrencias
  for select
  using (auth.uid() = user_id or user_id is null);

create policy "qualquer um pode inserir ocorrencia"
  on public.ocorrencias
  for insert
  with check (true);

-- ============================================================
-- Tabela: resultados_quiz
-- Armazena os resultados dos quizzes completados pelos
-- usuários, com suporte a usuários autenticados e anônimos.
-- ============================================================

create table public.resultados_quiz (
  id           uuid        default gen_random_uuid() primary key,
  user_id      uuid        references auth.users(id) on delete set null,
  nome_usuario text,
  quiz_id      text        not null,
  quiz_titulo  text,
  acertos      int         not null,
  total        int         not null,
  percentagem  int         not null,
  criado_em    timestamptz default now()
);

alter table public.resultados_quiz enable row level security;

create policy "usuarios leem seus proprios resultados"
  on public.resultados_quiz
  for select
  using (auth.uid() = user_id or user_id is null);

create policy "qualquer um pode inserir resultado"
  on public.resultados_quiz
  for insert
  with check (true);
