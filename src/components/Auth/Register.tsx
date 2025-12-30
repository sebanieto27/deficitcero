import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { motion } from 'framer-motion';
import { Alert, AlertType } from '../Alert/Alert';
import './Auth.css';

interface AlertState {
  type: AlertType;
  message: string;
}

export const Register = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState<AlertState | null>(null);
  const { register } = useAuth();

  const validateForm = (): boolean => {
    // Validar campos vacíos
    if (!email.trim() || !password.trim() || !confirmPassword.trim()) {
      setAlert({
        type: 'warning',
        message: 'Por favor completá todos los campos.',
      });
      return false;
    }

    // Validación de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setAlert({
        type: 'warning',
        message: 'Por favor ingresá un email válido.',
      });
      return false;
    }

    // Validar longitud de contraseña
    if (password.length < 6) {
      setAlert({
        type: 'warning',
        message: 'La contraseña debe tener al menos 6 caracteres.',
      });
      return false;
    }

    // Validar que las contraseñas coincidan
    if (password !== confirmPassword) {
      setAlert({
        type: 'warning',
        message: 'Las contraseñas no coinciden.',
      });
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlert(null);

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      await register(email, password);
      // Mostrar mensaje de éxito
      setAlert({
        type: 'success',
        message: '¡Cuenta creada exitosamente! Redirigiendo...',
      });
      
      // Redirección automática al dashboard con recarga completa
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 1500);
    } catch (err: any) {
      console.error('Error en registro:', err);

      // Mapear códigos de error específicos
      let alertType: AlertType = 'error';
      let alertMessage = err.message || 'Ocurrió un error inesperado.';

      switch (err.code) {
        case 'EMAIL_ALREADY_EXISTS':
          alertType = 'warning';
          alertMessage = 'Este email ya está registrado. Iniciá sesión en lugar de registrarte.';
          break;
        case 'PASSWORD_TOO_SHORT':
          alertType = 'warning';
          alertMessage = 'La contraseña debe tener al menos 6 caracteres.';
          break;
        case 'INVALID_EMAIL':
          alertType = 'warning';
          alertMessage = 'El email ingresado no es válido.';
          break;
        case 'MISSING_CREDENTIALS':
          alertType = 'warning';
          alertMessage = 'Completá todos los campos requeridos.';
          break;
        case 'NETWORK_ERROR':
          alertType = 'error';
          alertMessage = 'No se pudo conectar al servidor. Verificá tu conexión a internet.';
          break;
        case 'INTERNAL_ERROR':
          alertType = 'error';
          alertMessage = 'Error interno del servidor. Intentá nuevamente en unos momentos.';
          break;
        default:
          alertType = 'error';
          alertMessage = err.message || 'Error al crear la cuenta. Intentá nuevamente.';
      }

      setAlert({ type: alertType, message: alertMessage });
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = `${import.meta.env.VITE_API_URL || 'http://localhost:3001'}/api/auth/google`;
  };

  return (
    <div className="auth-container">
      <button className="back-to-home" onClick={() => navigate('/')}>
        ← Volver al inicio
      </button>

      <motion.div
        className="auth-card"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      >
        <div className="auth-header">
          <div className="auth-logo-container">
            <img src="/logo-deficit-cero.png" alt="Déficit Cero" className="auth-logo" />
            <h1 className="auth-brand">Déficit Cero</h1>
          </div>
          <p className="auth-subtitle">Creá tu cuenta gratis</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              required
              disabled={loading}
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              minLength={6}
              disabled={loading}
              autoComplete="new-password"
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirmar Contraseña</label>
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              required
              minLength={6}
              disabled={loading}
              autoComplete="new-password"
            />
          </div>

          {alert && (
            <Alert
              type={alert.type}
              message={alert.message}
              onClose={() => setAlert(null)}
              autoClose={alert.type === 'success'}
              autoCloseDelay={alert.type === 'success' ? 1500 : 6000}
            />
          )}

          <button type="submit" className="auth-button primary" disabled={loading}>
            {loading ? 'Creando cuenta...' : 'Crear Cuenta'}
          </button>

          <div className="auth-divider">
            <span>o continuá con</span>
          </div>

          <button
            type="button"
            onClick={handleGoogleLogin}
            className="auth-button google"
            disabled={loading}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.64 9.205c0-.639-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 01-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
              <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853"/>
              <path d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
              <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
            </svg>
            Google
          </button>
        </form>

        <div className="auth-toggle">
          ¿Ya tenés cuenta?
          <Link to="/login" className="auth-link">
            Iniciá sesión
          </Link>
        </div>
      </motion.div>
    </div>
  );
};
