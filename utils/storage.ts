/**
 * Camada fina de persistência local (JSON tipado) sobre AsyncStorage.
 *
 * Privacidade: os registros de ocorrência ficam SOMENTE no dispositivo.
 * Nada é enviado para servidores neste momento.
 *
 * Observação de segurança: AsyncStorage não é criptografado. Para dados
 * altamente sensíveis (ex.: anexos, identidade de testemunhas), avalie migrar
 * para `expo-secure-store` (limitado a ~2KB por chave) ou criptografar o
 * conteúdo antes de salvar.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

export async function readJSON<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    // Em caso de dado corrompido, retornamos o fallback em vez de quebrar a UI.
    return fallback;
  }
}

export async function writeJSON<T>(key: string, value: T): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}
