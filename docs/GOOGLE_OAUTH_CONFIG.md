# Configuración de Google OAuth

## ⚠️ Error actual: "Falta API"

Este error ocurre porque las credenciales de Google OAuth no están configuradas. Seguí estos pasos para solucionarlo:

## 📋 Pasos para configurar Google OAuth

### 1. Ir a Google Cloud Console

1. Abrí [Google Cloud Console](https://console.cloud.google.com/)
2. Iniciá sesión con tu cuenta de Google

### 2. Crear un Proyecto (si no tenés uno)

1. Hacé clic en el selector de proyectos (arriba a la izquierda)
2. Clic en "Nuevo Proyecto"
3. Nombre: `Financial Bubble` (o el que prefieras)
4. Clic en "Crear"

### 3. Habilitar Google+ API

1. En el menú lateral, andá a **APIs y servicios** > **Biblioteca**
2. Buscá "Google+ API"
3. Clic en "Habilitar"

### 4. Configurar Pantalla de Consentimiento OAuth

1. Andá a **APIs y servicios** > **Pantalla de consentimiento de OAuth**
2. Seleccioná **Externo** (para pruebas)
3. Completá los campos requeridos:
   - **Nombre de la aplicación**: Financial Bubble
   - **Correo de asistencia**: tu email
   - **Correo del desarrollador**: tu email
4. Clic en "Guardar y continuar"
5. En "Permisos", clic en "Guardar y continuar" (sin agregar nada)
6. En "Usuarios de prueba", agregá tu email y cualquier otro email que quieras probar
7. Clic en "Guardar y continuar"

### 5. Crear Credenciales OAuth

1. Andá a **APIs y servicios** > **Credenciales**
2. Clic en "+ CREAR CREDENCIALES" > "ID de cliente de OAuth 2.0"
3. Tipo de aplicación: **Aplicación web**
4. Nombre: `Financial Bubble Web`
5. **URIs de redireccionamiento autorizados**:
   ```
   http://localhost:3001/api/auth/google/callback
   ```
   
6. Clic en "Crear"

### 6. Copiar las Credenciales

Después de crear, te va a mostrar:
- **ID de cliente**: algo como `123456789-abc123def456.apps.googleusercontent.com`
- **Secreto de cliente**: algo como `GOCSPX-abc123def456xyz789`

**IMPORTANTE**: Copiá estos valores, los vas a necesitar en el siguiente paso.

### 7. Configurar el archivo .env

1. Abrí el archivo `server/.env`
2. Reemplazá estas líneas con tus credenciales:

```env
GOOGLE_CLIENT_ID=tu-client-id-que-copiaste
GOOGLE_CLIENT_SECRET=tu-client-secret-que-copiaste
```

**Ejemplo real** (no uses este, usá el tuyo):
```env
GOOGLE_CLIENT_ID=123456789-abc123def456.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-abc123def456xyz789
```

### 8. Reiniciar el Backend

```bash
cd /Users/sbanieto27/Desktop/Proyectos/FinancialBubble
docker-compose restart backend
```

O si usás Docker:
```bash
docker-compose restart backend
```

### 9. Probar el Login con Google

1. Abrí http://localhost:5173/login
2. Hacé clic en el botón de Google
3. Deberías ser redirigido a la pantalla de login de Google
4. Después de autenticarte, volverás al dashboard

## 🔒 Producción

Cuando vayas a producción, necesitás:

1. Actualizar las URLs en `.env`:
```env
FRONTEND_URL=https://tu-dominio.com
BACKEND_URL=https://api.tu-dominio.com
```

2. En Google Cloud Console, agregar la URL de producción:
```
https://api.tu-dominio.com/api/auth/google/callback
```

3. Cambiar la pantalla de consentimiento de "Prueba" a "Producción"

## ❓ Solución de Problemas

### Error: "redirect_uri_mismatch"
- Verificá que la URL en Google Console sea exactamente: `http://localhost:3001/api/auth/google/callback`
- Asegurate de que no haya espacios ni caracteres extra

### Error: "invalid_client"
- Verificá que el CLIENT_ID y CLIENT_SECRET estén correctamente copiados en `.env`
- Asegurate de haber guardado el archivo `.env` y reiniciado el backend

### No redirige después del login
- Verificá que FRONTEND_URL en `.env` sea `http://localhost:5173`
- Verificá que el puerto 5173 esté corriendo

## 📝 Notas

- En modo "Prueba", solo los emails agregados como "Usuarios de prueba" podrán loguearse
- Google limita a 100 usuarios de prueba
- Para uso público, necesitás pasar el proceso de verificación de Google
