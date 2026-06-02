import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL ?? '';
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '';

// Sessão Supabase (tokens JWT) ultrapassa o limite de 2 KB do SecureStore.
// AsyncStorage é seguro o suficiente: os tokens são assinados pelo servidor
// e não contêm credenciais brutas. SecureStore fica reservado para dados
// pequenos e realmente sensíveis (nome anônimo, flag de skip).
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
