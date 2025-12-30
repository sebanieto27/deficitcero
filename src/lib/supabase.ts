import { createClient } from '@supabase/supabase-js';

// Estas son las credenciales de tu proyecto Supabase
// IMPORTANTE: Crear un proyecto en https://supabase.com y reemplazar estos valores
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'YOUR_SUPABASE_URL';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'YOUR_SUPABASE_ANON_KEY';

// Validar configuración
if (supabaseUrl === 'YOUR_SUPABASE_URL' || supabaseUrl.includes('placeholder')) {
  console.warn('⚠️ Supabase no configurado correctamente.');
  console.warn('📖 Ver SETUP.md para instrucciones de configuración.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Tipos para TypeScript
export interface User {
  id: string;
  email: string;
  created_at: string;
}

export interface MonthlyBalance {
  id: string;
  user_id: string;
  year: number;
  month: number;
  created_at: string;
}

export interface Transaction {
  id: string;
  user_id: string;
  monthly_balance_id: string;
  type: 'income' | 'expense';
  amount: number;
  description: string;
  date: string;
  created_at: string;
}
