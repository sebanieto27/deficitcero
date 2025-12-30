import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { HomeScreen } from './screens/HomeScreen';
import { ShareView } from './screens/ShareView';
import { AuthCallback } from './screens/AuthCallback';
import { LandingPage } from './screens/LandingPage';
import { Login } from './components/Auth/Login';
import { Register } from './components/Auth/Register';
import { useAuth } from './hooks/useAuth';
import { useSupabaseFinance } from './stores/supabaseFinanceStore';
import './App.css';

function App() {
  const { user, loading, initialized } = useAuth();
  const { setMonth } = useSupabaseFinance();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (user && initialized) {
      // Inicializar mes actual cuando el usuario se autentica
      const now = new Date();
      console.log('🔐 Usuario autenticado, cargando datos del mes:', now.getFullYear(), now.getMonth() + 1);
      setMonth(now.getFullYear(), now.getMonth() + 1);
    }
  }, [user, initialized, setMonth]);

  // Pantalla de carga inicial (solo al cargar la app)
  if (!initialized) {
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
        Cargando aplicación...
      </div>
    );
  }

  return (
    <Routes>
      {/* Ruta pública: compartir */}
      <Route path="/share/:token" element={<ShareView />} />
      
      {/* Callback de OAuth */}
      <Route path="/auth/callback" element={<AuthCallback />} />
      
      {/* Rutas de autenticación con URLs amigables */}
      <Route 
        path="/login" 
        element={user ? <Navigate to="/dashboard" replace /> : <Login />} 
      />
      <Route 
        path="/registrar" 
        element={user ? <Navigate to="/dashboard" replace /> : <Register />} 
      />
      
      {/* Ruta protegida: dashboard */}
      <Route 
        path="/dashboard" 
        element={
          user ? <HomeScreen /> : <Navigate to="/login" replace />
        } 
      />
      
      {/* Redirecciones */}
      <Route 
        path="/" 
        element={
          user ? <Navigate to="/dashboard" replace /> : <LandingPage />
        } 
      />
      <Route path="*" element={<Navigate to={user ? "/dashboard" : "/"} replace />} />
    </Routes>
  );
}

export default App;
