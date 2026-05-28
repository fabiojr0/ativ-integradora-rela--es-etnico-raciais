/**
 * useOcorrencias — gerencia o "diário seguro" de relatos de ocorrências.
 *
 * Mantém a lista em estado React e a persiste localmente (AsyncStorage).
 * Serve como memória técnica para futuras denúncias oficiais.
 */

import { useCallback, useEffect, useState } from 'react';
import { readJSON, writeJSON } from '@/utils/storage';

const STORAGE_KEY = '@raizes/ocorrencias';

export type Ocorrencia = {
  id: string;
  data: string; // quando ocorreu (texto livre por enquanto)
  local: string;
  descricao: string;
  testemunhas: string;
  criadoEm: number; // timestamp de criação do registro
};

export type NovaOcorrencia = Omit<Ocorrencia, 'id' | 'criadoEm'>;

export function useOcorrencias() {
  const [ocorrencias, setOcorrencias] = useState<Ocorrencia[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    let ativo = true;
    (async () => {
      const dados = await readJSON<Ocorrencia[]>(STORAGE_KEY, []);
      if (ativo) {
        setOcorrencias(dados);
        setCarregando(false);
      }
    })();
    return () => {
      ativo = false;
    };
  }, []);

  // Persiste e atualiza o estado de forma atômica.
  const persistir = useCallback(async (lista: Ocorrencia[]) => {
    setOcorrencias(lista);
    await writeJSON(STORAGE_KEY, lista);
  }, []);

  const adicionar = useCallback(
    async (nova: NovaOcorrencia) => {
      const registro: Ocorrencia = {
        ...nova,
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        criadoEm: Date.now(),
      };
      // Mais recentes primeiro.
      await persistir([registro, ...ocorrencias]);
      return registro;
    },
    [ocorrencias, persistir]
  );

  const remover = useCallback(
    async (id: string) => {
      await persistir(ocorrencias.filter((o) => o.id !== id));
    },
    [ocorrencias, persistir]
  );

  return { ocorrencias, carregando, adicionar, remover };
}
