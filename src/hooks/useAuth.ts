import { useEffect, useState } from 'react';
import { api, type User } from '../lib/api';

interface AuthState {
  user: User | null;
  loading: boolean;
  initialized: boolean;
}

interface AuthActions {
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  setToken: (token: string) => Promise<void>;
}

export const useAuth = (): AuthState & AuthActions => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    // Verificar sesión inicial
    const checkSession = async () => {
      try {
        const token = localStorage.getItem('auth_token');
        if (token) {
          const data = await api.getMe();
          setUser(data.user);
        }
      } catch (error) {
        // Si el token es inválido, lo limpiamos silenciosamente
        api.clearToken();
      } finally {
        setLoading(false);
        setInitialized(true);
      }
    };

    checkSession();
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const userData = await api.login(email, password);
      setUser(userData);
      return userData;
    } finally {
      setLoading(false);
    }
  };

  const register = async (email: string, password: string) => {
    setLoading(true);
    try {
      const userData = await api.register(email, password);
      setUser(userData);
      return userData;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      api.logout();
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const setToken = async (token: string) => {
    setLoading(true);
    try {
      // Guardar token
      localStorage.setItem('auth_token', token);
      
      // Obtener datos del usuario
      const data = await api.getMe();
      setUser(data.user);
    } catch (error) {
      console.error('Error al obtener datos del usuario:', error);
      api.clearToken();
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return {
    user,
    loading,
    initialized,
    login,
    register,
    logout,
    setToken,
  };
};
