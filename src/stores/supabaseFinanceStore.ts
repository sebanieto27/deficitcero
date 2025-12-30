import { create } from 'zustand';
import { api, type Transaction, type MonthlyBalance } from '../lib/api';

interface FinanceState {
  currentYear: number;
  currentMonth: number;
  transactions: Transaction[];
  monthlyBalance: MonthlyBalance | null;
  loading: boolean;
  error: string | null;
  
  // Actions
  setMonth: (year: number, month: number) => Promise<void>;
  loadTransactions: () => Promise<void>;
  addTransaction: (type: 'income' | 'expense', amount: number, description: string) => Promise<void>;
  updateTransaction: (id: string, amount: number, description: string) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;
  getTotalIncome: () => number;
  getTotalExpenses: () => number;
  getBalance: () => number;
}

export const useSupabaseFinance = create<FinanceState>((set, get) => ({
  currentYear: new Date().getFullYear(),
  currentMonth: new Date().getMonth() + 1,
  transactions: [],
  monthlyBalance: null,
  loading: false,
  error: null,

  setMonth: async (year: number, month: number) => {
    set({ loading: true, error: null });
    
    try {
      console.log('📅 Cargando transacciones para:', year, month);
      const data = await api.getTransactions(year, month);
      console.log('✅ Datos recibidos:', data);
      
      set({ 
        currentYear: year, 
        currentMonth: month,
        monthlyBalance: data.balance,
        transactions: data.transactions || []
      });
      
      console.log('💾 Estado actualizado. Transacciones:', data.transactions?.length || 0);
    } catch (err: any) {
      console.error('❌ Error cargando transacciones:', err);
      set({ error: err.message });
    } finally {
      set({ loading: false });
    }
  },

  loadTransactions: async () => {
    const { currentYear, currentMonth } = get();
    await get().setMonth(currentYear, currentMonth);
  },

  addTransaction: async (type: 'income' | 'expense', amount: number, description: string) => {
    set({ loading: true, error: null });
    
    try {
      const { currentYear, currentMonth } = get();
      await api.createTransaction(type, amount, description, currentYear, currentMonth);
      
      // Recargar transacciones
      await get().loadTransactions();
    } catch (err: any) {
      set({ error: err.message });
      throw err;
    } finally {
      set({ loading: false });
    }
  },

  updateTransaction: async (id: string, amount: number, description: string) => {
    set({ loading: true, error: null });
    
    try {
      await api.updateTransaction(id, amount, description);
      
      // Recargar transacciones
      await get().loadTransactions();
    } catch (err: any) {
      set({ error: err.message });
      throw err;
    } finally {
      set({ loading: false });
    }
  },

  deleteTransaction: async (id: string) => {
    set({ loading: true, error: null });
    
    try {
      await api.deleteTransaction(id);
      
      // Recargar transacciones
      await get().loadTransactions();
    } catch (err: any) {
      set({ error: err.message });
      throw err;
    } finally {
      set({ loading: false });
    }
  },

  getTotalIncome: () => {
    const { transactions } = get();
    return transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + Number(t.amount), 0);
  },

  getTotalExpenses: () => {
    const { transactions } = get();
    return transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + Number(t.amount), 0);
  },

  getBalance: () => {
    return get().getTotalIncome() - get().getTotalExpenses();
  },
}));
