import express from 'express';
import cors from 'cors';
import mysql from 'mysql2/promise';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import session from 'express-session';
import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';

dotenv.config();

const app = express();
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

// Configurar sesiones para Passport
app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-key-change-in-production',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    maxAge: 24 * 60 * 60 * 1000 // 24 horas
  }
}));

// Inicializar Passport
app.use(passport.initialize());
app.use(passport.session());

// Conexión a la base de datos
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Configurar Google OAuth Strategy
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: `${process.env.BACKEND_URL || 'http://localhost:3001'}/api/auth/google/callback`
  },
  async (accessToken, refreshToken, profile, done) => {
    try {
      const email = profile.emails[0].value;
      const googleId = profile.id;
      const name = profile.displayName;

      // Verificar si el usuario ya existe
      const [users] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);

      if (users.length > 0) {
        // Usuario existe, actualizar google_id si no lo tiene
        const user = users[0];
        if (!user.google_id) {
          await pool.query('UPDATE users SET google_id = ? WHERE id = ?', [googleId, user.id]);
        }
        return done(null, user);
      } else {
        // Crear nuevo usuario
        const [result] = await pool.query(
          'INSERT INTO users (email, google_id, created_at) VALUES (?, ?, NOW())',
          [email, googleId]
        );
        
        const newUser = {
          id: result.insertId,
          email,
          google_id: googleId
        };
        
        return done(null, newUser);
      }
    } catch (error) {
      return done(error, null);
    }
  }
));

// Serialización de usuario
passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const [users] = await pool.query('SELECT id, email, google_id FROM users WHERE id = ?', [id]);
    done(null, users[0]);
  } catch (error) {
    done(error, null);
  }
});

// Middleware de autenticación
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Token requerido' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Token inválido' });
    }
    req.user = user;
    next();
  });
};

// ============================================
// RUTAS DE AUTENTICACIÓN
// ============================================

// Registro
app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ 
        error: 'Email y contraseña requeridos',
        code: 'MISSING_CREDENTIALS'
      });
    }

    if (password.length < 6) {
      return res.status(400).json({ 
        error: 'La contraseña debe tener al menos 6 caracteres',
        code: 'PASSWORD_TOO_SHORT'
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const [result] = await pool.execute(
      'INSERT INTO users (email, password_hash) VALUES (?, ?)',
      [email, passwordHash]
    );

    const userId = result.insertId;
    const token = jwt.sign({ userId, email }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.json({ token, user: { id: userId, email } });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ 
        error: 'Este email ya está registrado. Iniciá sesión.',
        code: 'EMAIL_ALREADY_EXISTS'
      });
    }
    console.error('Error en registro:', error);
    res.status(500).json({ 
      error: 'Error interno del servidor. Intentá nuevamente.',
      code: 'INTERNAL_ERROR'
    });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ 
        error: 'Email y contraseña requeridos',
        code: 'MISSING_CREDENTIALS'
      });
    }

    const [users] = await pool.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      return res.status(401).json({ 
        error: 'No existe una cuenta con este email',
        code: 'USER_NOT_FOUND'
      });
    }

    const user = users[0];
    const validPassword = await bcrypt.compare(password, user.password_hash);

    if (!validPassword) {
      return res.status(401).json({ 
        error: 'La contraseña es incorrecta',
        code: 'INVALID_PASSWORD'
      });
    }

    const token = jwt.sign({ userId: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.json({ token, user: { id: user.id, email: user.email } });
  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ 
      error: 'Error interno del servidor. Intentá nuevamente.',
      code: 'INTERNAL_ERROR'
    });
  }
});

// Verificar sesión
app.get('/api/auth/me', authenticateToken, async (req, res) => {
  try {
    const [users] = await pool.execute(
      'SELECT id, email, created_at FROM users WHERE id = ?',
      [req.user.userId]
    );

    if (users.length === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    res.json({ user: users[0] });
  } catch (error) {
    res.status(500).json({ error: 'Error al verificar sesión' });
  }
});

// Google OAuth - Iniciar autenticación
app.get('/api/auth/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

// Google OAuth - Callback
app.get('/api/auth/google/callback',
  passport.authenticate('google', { failureRedirect: '/login' }),
  async (req, res) => {
    try {
      // Generar JWT para el usuario autenticado
      const token = jwt.sign(
        { userId: req.user.id, email: req.user.email },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
      );

      // Redirigir al frontend con el token
      const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
      res.redirect(`${frontendUrl}/auth/callback?token=${token}`);
    } catch (error) {
      console.error('Error en callback de Google:', error);
      res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:5173'}/login?error=auth_failed`);
    }
  }
);

// ============================================
// RUTAS DE TRANSACCIONES
// ============================================

// Obtener o crear balance mensual
async function getOrCreateMonthlyBalance(userId, year, month) {
  const [balances] = await pool.execute(
    'SELECT * FROM monthly_balances WHERE user_id = ? AND year = ? AND month = ?',
    [userId, year, month]
  );

  if (balances.length > 0) {
    return balances[0];
  }

  const [result] = await pool.execute(
    'INSERT INTO monthly_balances (user_id, year, month) VALUES (?, ?, ?)',
    [userId, year, month]
  );

  return {
    id: result.insertId,
    user_id: userId,
    year,
    month
  };
}

// Obtener transacciones de un mes
app.get('/api/transactions/:year/:month', authenticateToken, async (req, res) => {
  try {
    const { year, month } = req.params;
    const userId = req.user.userId;

    const balance = await getOrCreateMonthlyBalance(userId, parseInt(year), parseInt(month));

    const [transactions] = await pool.execute(
      `SELECT id, type, amount, description, date, created_at 
       FROM transactions 
       WHERE user_id = ? AND monthly_balance_id = ?
       ORDER BY date DESC, created_at DESC`,
      [userId, balance.id]
    );

    res.json({ balance, transactions });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener transacciones' });
  }
});

// Crear transacción
app.post('/api/transactions', authenticateToken, async (req, res) => {
  try {
    const { type, amount, description, year, month, date } = req.body;
    const userId = req.user.userId;

    if (!type || !amount || !year || !month) {
      return res.status(400).json({ error: 'Datos incompletos' });
    }

    const balance = await getOrCreateMonthlyBalance(userId, year, month);

    const [result] = await pool.execute(
      `INSERT INTO transactions (user_id, monthly_balance_id, type, amount, description, date) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [userId, balance.id, type, amount, description || '', date || new Date().toISOString().split('T')[0]]
    );

    const [newTransaction] = await pool.execute(
      'SELECT * FROM transactions WHERE id = ?',
      [result.insertId]
    );

    res.json({ transaction: newTransaction[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al crear transacción' });
  }
});

// Actualizar transacción
app.put('/api/transactions/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { amount, description } = req.body;
    const userId = req.user.userId;

    await pool.execute(
      'UPDATE transactions SET amount = ?, description = ? WHERE id = ? AND user_id = ?',
      [amount, description, id, userId]
    );

    const [updated] = await pool.execute(
      'SELECT * FROM transactions WHERE id = ?',
      [id]
    );

    res.json({ transaction: updated[0] });
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar transacción' });
  }
});

// Eliminar transacción
app.delete('/api/transactions/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    await pool.execute(
      'DELETE FROM transactions WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar transacción' });
  }
});

// ============================================
// RUTAS DE COMPARTIR (SHARE)
// ============================================

// Generar o obtener token de compartir
app.post('/api/share/generate', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;
    
    // Obtener usuario
    const [users] = await pool.execute('SELECT email, share_token FROM users WHERE id = ?', [userId]);
    const user = users[0];
    
    // Si ya tiene token, retornarlo
    if (user.share_token) {
      const slug = user.email.split('@')[0];
      return res.json({ 
        shareToken: user.share_token,
        shareUrl: `${req.protocol}://${req.get('host')}/share/${slug}-${user.share_token}`,
        shareSlug: `${slug}-${user.share_token}`
      });
    }
    
    // Generar token corto único (8 caracteres)
    const crypto = await import('crypto');
    const shareToken = crypto.randomBytes(4).toString('hex');
    const slug = user.email.split('@')[0];
    
    // Guardar en BD
    await pool.execute(
      `UPDATE users SET share_token = ?, share_enabled = 1 WHERE id = ?`,
      [shareToken, userId]
    );

    res.json({ 
      shareToken,
      shareUrl: `${req.protocol}://${req.get('host')}/share/${slug}-${shareToken}`,
      shareSlug: `${slug}-${shareToken}`
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al generar token de compartir' });
  }
});

// Obtener información de compartir
app.get('/api/share/info', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;
    
    const [rows] = await pool.execute(
      'SELECT email, share_token, share_enabled FROM users WHERE id = ?',
      [userId]
    );

    const user = rows[0];
    const slug = user.email.split('@')[0];
    
    res.json({ 
      shareToken: user.share_token,
      shareEnabled: Boolean(user.share_enabled),
      shareUrl: user.share_token ? `${req.protocol}://${req.get('host')}/share/${slug}-${user.share_token}` : null,
      shareSlug: user.share_token ? `${slug}-${user.share_token}` : null
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener información de compartir' });
  }
});

// Activar/desactivar compartir
app.post('/api/share/toggle', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;
    const { enabled } = req.body;

    await pool.execute(
      'UPDATE users SET share_enabled = ? WHERE id = ?',
      [enabled ? 1 : 0, userId]
    );

    res.json({ success: true, enabled });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al actualizar estado de compartir' });
  }
});

// Ver datos compartidos (público, sin autenticación)
app.get('/api/share/:slugToken', async (req, res) => {
  try {
    const { slugToken } = req.params;
    
    // Extraer token de formato slug-token
    const parts = slugToken.split('-');
    const token = parts[parts.length - 1]; // Último segmento es el token

    // Verificar que el usuario tenga compartir habilitado
    const [users] = await pool.execute(
      'SELECT id, email, share_enabled FROM users WHERE share_token = ?',
      [token]
    );

    if (users.length === 0 || !users[0].share_enabled) {
      return res.status(403).json({ error: 'Compartir deshabilitado' });
    }

    const userId = users[0].id;

    // Obtener mes actual
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;

    // Obtener transacciones del mes actual
    const balance = await getOrCreateMonthlyBalance(userId, year, month);
    const [transactions] = await pool.execute(
      'SELECT * FROM transactions WHERE monthly_balance_id = ? ORDER BY date DESC',
      [balance.id]
    );

    res.json({
      user: {
        email: users[0].email
      },
      year,
      month,
      transactions: transactions.map(t => ({
        ...t,
        amount: parseFloat(t.amount)
      }))
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener datos compartidos' });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
