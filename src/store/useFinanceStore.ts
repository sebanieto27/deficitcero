import { create } from 'zustand';

export interface Transaction {
  id: string;
  amount: number;
  description: string;
  date: string;
  type: 'income' | 'expense';
}

interface FinanceStore {
  transactions: Transaction[];
  addIncome: (amount: number, description: string, date?: Date) => void;
  addExpense: (amount: number, description: string, date?: Date) => void;
  editTransaction: (id: string, amount: number, description: string) => void;
  deleteTransaction: (id: string) => void;
  getTotalIncome: () => number;
  getTotalExpenses: () => number;
  getBalance: () => number;
  getExpenses: () => Transaction[];
  getTransaction: (id: string) => Transaction | undefined;
}

// Inicializar desde localStorage
const getInitialState = (): Transaction[] => {
  try {
    const stored = localStorage.getItem('finance-storage');
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed.transactions || [];
    }
  } catch (error) {
    console.error('Error loading from localStorage:', error);
  }
  return [];
};

export const useFinanceStore = create<FinanceStore>((set, get) => ({
  transactions: getInitialState(),

  addIncome: (amount: number, description: string, date: Date = new Date()) => {
    const newTransaction: Transaction = {
      id: crypto.randomUUID(),
      amount,
      description,
      date: date.toISOString(),
      type: 'income',
    };
    set((state) => {
      const newTransactions = [...state.transactions, newTransaction];
      // Guardar en localStorage
      localStorage.setItem(
        'finance-storage',
        JSON.stringify({ transactions: newTransactions })
      );
      return { transactions: newTransactions };
    });
  },

  addExpense: (amount: number, description: string, date: Date = new Date()) => {
    const newTransaction: Transaction = {
      id: crypto.randomUUID(),
      amount,
      description,
      date: date.toISOString(),
      type: 'expense',
    };
    set((state) => {
      const newTransactions = [...state.transactions, newTransaction];
      // Guardar en localStorage
      localStorage.setItem(
        'finance-storage',
        JSON.stringify({ transactions: newTransactions })
      );
      return { transactions: newTransactions };
    });
  },

  editTransaction: (id: string, amount: number, description: string) => {
    set((state) => {
      const newTransactions = state.transactions.map((t: Transaction) =>
        t.id === id ? { ...t, amount, description } : t
      );
      localStorage.setItem(
        'finance-storage',
        JSON.stringify({ transactions: newTransactions })
      );
      return { transactions: newTransactions };
    });
  },

  deleteTransaction: (id: string) => {
    set((state) => {
      const newTransactions = state.transactions.filter((t: Transaction) => t.id !== id);
      localStorage.setItem(
        'finance-storage',
        JSON.stringify({ transactions: newTransactions })
      );
      return { transactions: newTransactions };
    });
  },

  getTotalIncome: () => {
    return get().transactions
      .filter((t: Transaction) => t.type === 'income')
      .reduce((sum: number, t: Transaction) => sum + t.amount, 0);
  },

  getTotalExpenses: () => {
    return get().transactions
      .filter((t: Transaction) => t.type === 'expense')
      .reduce((sum: number, t: Transaction) => sum + t.amount, 0);
  },

  getBalance: () => {
    return get().getTotalIncome() - get().getTotalExpenses();
  },

  getExpenses: () => {
    return get().transactions.filter((t: Transaction) => t.type === 'expense');
  },

  getTransaction: (id: string) => {
    return get().transactions.find((t: Transaction) => t.id === id);
  },
}));
