const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

class ApiClient {
  private token: string | null;

  constructor() {
    this.token = localStorage.getItem('auth_token');
  }

  setToken(token: string) {
    this.token = token;
    localStorage.setItem('auth_token', token);
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('auth_token');
  }

  async request(endpoint: string, options: RequestInit = {}) {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers,
      });

      if (!response.ok) {
        const error = await response.json().catch(() => ({ 
          error: 'Error desconocido',
          code: 'UNKNOWN_ERROR'
        }));
        
        // Crear un error más descriptivo
        const errorMessage = error.error || 'Error en la petición';
        const errorCode = error.code || 'UNKNOWN_ERROR';
        
        const err: any = new Error(errorMessage);
        err.code = errorCode;
        err.status = response.status;
        throw err;
      }

      return response.json();
    } catch (error: any) {
      // Error de red o conexión
      if (error.name === 'TypeError' || error.message === 'Failed to fetch') {
        const networkError: any = new Error('No se pudo conectar al servidor. Verificá tu conexión.');
        networkError.code = 'NETWORK_ERROR';
        networkError.status = 0;
        throw networkError;
      }
      // Re-lanzar otros errores
      throw error;
    }
  }

  // Auth
  async register(email: string, password: string) {
    const data = await this.request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    this.setToken(data.token);
    return data.user;
  }

  async login(email: string, password: string) {
    const data = await this.request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    this.setToken(data.token);
    return data.user;
  }

  async getMe() {
    return this.request('/api/auth/me');
  }

  logout() {
    this.clearToken();
  }

  // Transactions
  async getTransactions(year: number, month: number) {
    return this.request(`/api/transactions/${year}/${month}`);
  }

  async createTransaction(type: 'income' | 'expense', amount: number, description: string, year: number, month: number) {
    const date = new Date().toISOString().split('T')[0];
    return this.request('/api/transactions', {
      method: 'POST',
      body: JSON.stringify({ type, amount, description, year, month, date }),
    });
  }

  async updateTransaction(id: string, amount: number, description: string) {
    return this.request(`/api/transactions/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ amount, description }),
    });
  }

  async deleteTransaction(id: string) {
    return this.request(`/api/transactions/${id}`, {
      method: 'DELETE',
    });
  }
}

export const api = new ApiClient();

// Tipos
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
