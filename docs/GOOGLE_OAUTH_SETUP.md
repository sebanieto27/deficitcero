# Configuración de Google OAuth

## URLs Implementadas

### Frontend
- **Login**: `http://localhost:5173/login`
- **Dashboard**: `http://localhost:5173/dashboard`
- **Callback OAuth**: `http://localhost:5173/auth/callback`
- **Compartir**: `http://localhost:5173/share/:token`

### Backend
- **Google OAuth Inicio**: `http://localhost:3001/api/auth/google`
- **Google OAuth Callback**: `http://localhost:3001/api/auth/google/callback`

---

## Configuración de Google Cloud Console

Para activar el login con Google, seguí estos pasos:

### 1. Crear Proyecto en Google Cloud

1. Ir a [Google Cloud Console](https://console.cloud.google.com/)
2. Crear un nuevo proyecto o seleccionar uno existente
3. Nombre sugerido: "Financial Bubble"

### 2. Habilitar Google+ API

1. En el menú lateral, ir a **APIs & Services** > **Library**
2. Buscar "Google+ API"
3. Hacer clic en **Enable**

### 3. Configurar OAuth Consent Screen

1. Ir a **APIs & Services** > **OAuth consent screen**
2. Seleccionar **External** (para testing)
3. Completar la información:
   - **App name**: Financial Bubble
   - **User support email**: tu email
   - **Developer contact**: tu email
4. **Scopes**: agregar `email` y `profile`
5. **Test users**: agregar tu email de Google

### 4. Crear Credenciales OAuth

1. Ir a **APIs & Services** > **Credentials**
2. Hacer clic en **Create Credentials** > **OAuth client ID**
3. Seleccionar **Web application**
4. Configurar:
   - **Name**: Financial Bubble Web Client
   - **Authorized JavaScript origins**:
     - `http://localhost:5173`
   - **Authorized redirect URIs**:
     - `http://localhost:3001/api/auth/google/callback`

5. Copiar **Client ID** y **Client Secret**

### 5. Actualizar Variables de Entorno

Editar el archivo `server/.env`:

```env
# Google OAuth
GOOGLE_CLIENT_ID=tu-client-id-aqui.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=tu-client-secret-aqui
```

### 6. Reiniciar el Backend

```bash
docker-compose restart backend
```

---

## Probar Google OAuth

1. Ir a `http://localhost:5173/login`
2. Hacer clic en el botón **"Google"**
3. Seleccionar tu cuenta de Google
4. Autorizar la aplicación
5. Serás redirigido automáticamente al dashboard

---

## Arquitectura OAuth Implementada

### Flujo de Autenticación

```
1. Usuario → Click "Login con Google"
   ↓
2. Frontend → Redirige a /api/auth/google
   ↓
3. Backend → Redirige a Google OAuth
   ↓
4. Google → Usuario autoriza
   ↓
5. Google → Redirige a /api/auth/google/callback
   ↓
6. Backend → Crea/actualiza usuario en DB
   ↓
7. Backend → Genera JWT token
   ↓
8. Backend → Redirige a /auth/callback?token=XXX
   ↓
9. Frontend → Guarda token y obtiene datos de usuario
   ↓
10. Frontend → Redirige a /dashboard
```

### Base de Datos

La tabla `users` ahora soporta dos tipos de autenticación:

- **Email/Password**: `password_hash` requerido
- **Google OAuth**: `google_id` requerido

Estructura actualizada:
```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255),        -- Nullable para Google OAuth
    google_id VARCHAR(255) UNIQUE,     -- NUEVO: ID de Google
    share_token TEXT,
    share_enabled BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## Seguridad

### Producción

Para desplegar en producción, actualizar:

1. **CORS en backend**:
   - Cambiar `FRONTEND_URL` en `.env` a tu dominio real
   - Ejemplo: `https://tuapp.com`

2. **Google OAuth**:
   - Agregar tu dominio en **Authorized JavaScript origins**
   - Agregar tu callback en **Authorized redirect URIs**
   - Ejemplo: `https://tuapp.com` y `https://api.tuapp.com/api/auth/google/callback`

3. **Session Secret**:
   - Cambiar `SESSION_SECRET` en `.env` por un valor aleatorio largo
   - Generar con: `openssl rand -base64 32`

4. **JWT Secret**:
   - Cambiar `JWT_SECRET` en `.env` por un valor aleatorio largo

5. **HTTPS**:
   - Habilitar `cookie: { secure: true }` en la configuración de sesión
   - Requiere certificado SSL

---

## Troubleshooting

### Error: "redirect_uri_mismatch"

**Solución**: Verificar que la URL de callback en Google Cloud Console coincida exactamente con:
```
http://localhost:3001/api/auth/google/callback
```

### Error: "access_denied"

**Solución**: El usuario no está en la lista de test users. Agregarlo en OAuth consent screen.

### Error: "Invalid token"

**Solución**: Verificar que `JWT_SECRET` sea el mismo en backend y que no haya expirado.

### Token no se guarda

**Solución**: Verificar CORS. El frontend debe poder enviar cookies al backend.

---

## Testing

### Usuario Demo (Email/Password)
- **Email**: test@test.com
- **Password**: test123

### Usuario Google OAuth
- Usar cualquier cuenta de Google agregada como test user
- Se creará automáticamente en la base de datos

---

## Características Implementadas

✅ **URLs Amigables**
- `/login` para autenticación
- `/dashboard` para app principal
- `/share/:token` para vistas compartidas

✅ **Google OAuth**
- Login con un click
- Registro automático
- Sincronización con DB

✅ **Routing Protegido**
- Redirecciones automáticas
- Guards de autenticación
- Manejo de estados

✅ **UX Mejorado**
- Botón de Google con logo oficial
- Estados de carga
- Manejo de errores
- Mensajes informativos

---

## Próximos Pasos (Opcional)

- [ ] Agregar Facebook OAuth
- [ ] Agregar GitHub OAuth
- [ ] Implementar refresh tokens
- [ ] Agregar 2FA (autenticación de dos factores)
- [ ] Permitir vincular múltiples métodos de login
- [ ] Implementar "Recordarme" con cookies persistentes
