/**
 * Helpers de banco de dados (Supabase).
 *
 * Tabelas necessárias no Supabase:
 *
 * -- ocorrencias
 * create table public.ocorrencias (
 *   id           uuid default gen_random_uuid() primary key,
 *   user_id      uuid references auth.users(id) on delete set null,
 *   nome_usuario text,
 *   data         text,
 *   local        text,
 *   descricao    text not null,
 *   testemunhas  text,
 *   criado_em    timestamptz default now()
 * );
 * alter table public.ocorrencias enable row level security;
 * create policy "usuarios leem seus próprios registros"
 *   on public.ocorrencias for select
 *   using (auth.uid() = user_id or user_id is null);
 * create policy "qualquer um pode inserir"
 *   on public.ocorrencias for insert
 *   with check (true);
 *
 * -- resultados_quiz
 * create table public.resultados_quiz (
 *   id           uuid default gen_random_uuid() primary key,
 *   user_id      uuid references auth.users(id) on delete set null,
 *   nome_usuario text,
 *   quiz_id      text not null,
 *   quiz_titulo  text,
 *   acertos      int  not null,
 *   total        int  not null,
 *   percentagem  int  not null,
 *   criado_em    timestamptz default now()
 * );
 * alter table public.resultados_quiz enable row level security;
 * create policy "usuarios leem seus próprios resultados"
 *   on public.resultados_quiz for select
 *   using (auth.uid() = user_id or user_id is null);
 * create policy "qualquer um pode inserir"
 *   on public.resultados_quiz for insert
 *   with check (true);
 */

import { supabase } from './supabase';
import type { Ocorrencia } from '@/hooks/useOcorrencias';

function supabaseConfigurado() {
  return Boolean(process.env.EXPO_PUBLIC_SUPABASE_URL);
}

export async function salvarOcorrencia(
  ocorrencia: Ocorrencia,
  userId: string | null,
  nomeUsuario: string
) {
  if (!supabaseConfigurado()) return { erro: null };
  const { error } = await supabase.from('ocorrencias').insert({
    user_id: userId ?? undefined,
    nome_usuario: nomeUsuario,
    data: ocorrencia.data || null,
    local: ocorrencia.local || null,
    descricao: ocorrencia.descricao,
    testemunhas: ocorrencia.testemunhas || null,
    criado_em: new Date(ocorrencia.criadoEm).toISOString(),
  });
  return { erro: error?.message ?? null };
}

export async function salvarResultadoQuiz(params: {
  userId: string | null;
  nomeUsuario: string;
  quizId: string;
  quizTitulo: string;
  acertos: number;
  total: number;
  percentagem: number;
}) {
  if (!supabaseConfigurado()) return { erro: null };
  const { error } = await supabase.from('resultados_quiz').insert({
    user_id: params.userId ?? undefined,
    nome_usuario: params.nomeUsuario,
    quiz_id: params.quizId,
    quiz_titulo: params.quizTitulo,
    acertos: params.acertos,
    total: params.total,
    percentagem: params.percentagem,
  });
  return { erro: error?.message ?? null };
}
