# 🔐 Autenticación en Financial Bubble

Financial Bubble utiliza un sistema de autenticación basado en JWT (JSON Web Tokens) con backend en Express y MySQL.

## Cómo Funciona

1. **Registro**: Creas una cuenta con email y contraseña
2. **Login**: Recibes un token JWT válido por 7 días
3. **Sesión**: El token se guarda en localStorage y se envía en cada petición
4. **Protección**: Todas las transacciones están asociadas a tu usuario

## Primer Uso

### 1. Asegúrate de que Docker esté corriendo

```bash
./start-docker.sh
```

Verifica que los 3 servicios estén corriendo:
- ✅ MySQL (puerto 3306)
- ✅ Backend (puerto 3001)  
- ✅ Frontend (puerto 5173)

### 2. Abre la aplicación

Navega a: **http://localhost:5173**

### 3. Regístrate

- Haz clic en "Registrarse" o "Sign Up"
- Ingresa tu email (ejemplo: tu@email.com)
- Ingresa una contraseña segura
- Haz clic en "Registrarse"

### 4. ¡Listo!

Una vez registrado, automáticamente estarás logueado y podrás:
- Agregar ingresos
- Registrar gastos
- Ver tu balance
- Editar transacciones

## Login en Futuras Sesiones

Si ya tienes una cuenta:

1. Abre http://localhost:5173
2. Si no estás logueado, verás el formulario de login
3. Ingresa tu email y contraseña
4. Haz clic en "Iniciar Sesión"

## Resolución de Problemas

### Error "Failed to fetch"

**Causa**: El backend no está corriendo o no es accesible.

**Solución**:
```bash
# Verificar que todos los contenedores estén corriendo
docker-compose ps

# Si el backend no está corriendo, reiniciarlo
docker-compose restart backend

# Ver los logs del backend
docker-compose logs backend
```

### Error "Credenciales inválidas"

**Causa**: Email o contraseña incorrectos.

**Solución**:
- Verifica que estés usando el email y contraseña correctos
- Si olvidaste tu contraseña, actualmente debes registrarte con otro email (la función de recuperación de contraseña no está implementada aún)

### Error "El email ya está registrado"

**Causa**: Ya existe una cuenta con ese email.

**Solución**:
- Usa el formulario de login en lugar de registro
- O usa un email diferente

### No puedo registrarme ni loguearme

**Verificaciones**:

1. **Backend corriendo**:
   ```bash
   curl http://localhost:3001/api/auth/login -X POST \
     -H "Content-Type: application/json" \
     -d '{"email":"test@test.com","password":"test"}'
   ```
   Debería devolver un error de credenciales (no "failed to fetch")

2. **MySQL corriendo**:
   ```bash
   docker-compose logs mysql | grep "ready for connections"
   ```
   Debería mostrar que MySQL está listo

3. **Frontend corriendo**:
   ```bash
   curl http://localhost:5173
   ```
   Debería devolver HTML

Si alguno falla, reinicia todo:
```bash
./stop-docker.sh
./start-docker.sh
```

## Variables de Entorno

### Frontend (.env en la raíz)
```env
VITE_API_URL=http://localhost:3001
```

### Backend (server/.env)
```env
PORT=3001
DB_HOST=localhost  # o "mysql" si está en Docker
DB_USER=financial_user
DB_PASSWORD=financial_pass
DB_NAME=financial_bubble
JWT_SECRET=tu-secret-key-super-segura
```

## Seguridad

⚠️ **Importante para producción**:

1. Cambia `JWT_SECRET` a un valor aleatorio y seguro
2. Usa HTTPS en producción
3. Considera implementar rate limiting
4. Agrega validación de email
5. Implementa recuperación de contraseña
6. Considera 2FA para mayor seguridad

## API Endpoints

### POST /api/auth/register
Registra un nuevo usuario.

**Request**:
```json
{
  "email": "usuario@example.com",
  "password": "tu-password-seguro"
}
```

**Response**:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 1,
    "email": "usuario@example.com"
  }
}
```

### POST /api/auth/login
Inicia sesión con un usuario existente.

**Request**:
```json
{
  "email": "usuario@example.com",
  "password": "tu-password-seguro"
}
```

**Response**:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 1,
    "email": "usuario@example.com"
  }
}
```

### GET /api/auth/me
Obtiene información del usuario actual (requiere autenticación).

**Headers**:
```
Authorization: Bearer <tu-token>
```

**Response**:
```json
{
  "user": {
    "id": 1,
    "email": "usuario@example.com"
  }
}
```

## Duración de la Sesión

- El token JWT dura **7 días**
- Se guarda en localStorage del navegador
- Al cerrar y abrir el navegador, la sesión persiste
- Después de 7 días, debes volver a loguearte

## Logout

Para cerrar sesión:
1. Haz clic en el botón de "Cerrar Sesión" / "Logout"
2. El token se elimina del localStorage
3. Serás redirigido al formulario de login

## Testeo Manual

Para probar la API manualmente con curl:

```bash
# Registrar usuario
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test123"}'

# Login
TOKEN=$(curl -s -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test123"}' \
  | jq -r '.token')

# Obtener info del usuario
curl http://localhost:3001/api/auth/me \
  -H "Authorization: Bearer $TOKEN"
```
