import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export const AuthCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { setToken } = useAuth();

  useEffect(() => {
    const token = searchParams.get('token');
    const error = searchParams.get('error');

    if (error) {
      console.error('Error en autenticación de Google:', error);
      navigate('/login?error=google_auth_failed');
      return;
    }

    if (token) {
      // Guardar token en localStorage
      localStorage.setItem('token', token);
      
      // Actualizar estado de autenticación
      setToken(token);

      // Redirigir al dashboard
      navigate('/dashboard');
    } else {
      navigate('/login');
    }
  }, [searchParams, navigate, setToken]);

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      background: '#0E0E0E',
      color: '#fff',
      fontSize: '18px',
      fontWeight: 600,
    }}>
      Completando autenticación con Google...
    </div>
  );
};
