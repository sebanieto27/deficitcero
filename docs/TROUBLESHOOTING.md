# 🔧 Solución a Errores de Login (401 Unauthorized)

## ¿Qué está pasando?

Los errores 401 en la consola son **normales** y ocurren cuando:
1. Hay un token antiguo o inválido en localStorage
2. Estás intentando hacer login con credenciales incorrectas
3. El usuario no existe aún

## ✅ Solución Rápida

### Opción 1: Limpiar sesión desde el navegador

1. Abre: **http://localhost:5173/clear-session.html**
2. Haz clic en "🗑️ Limpiar Sesión"
3. Serás redirigido automáticamente
4. Ahora **regístrate** con tu email

### Opción 2: Limpiar manualmente

1. Abre las DevTools (F12)
2. Ve a la pestaña "Console"
3. Ejecuta:
   ```javascript
   localStorage.clear()
   location.reload()
   ```

## 📝 Cómo Usar la Aplicación

### Primera Vez (Registro)

1. Abre http://localhost:5173
2. Verás la pantalla de login
3. Haz clic en **"Registrarse"** o **"Sign Up"**
4. Ingresa:
   - Email: `tu@email.com` (cualquier email)
   - Contraseña: mínimo 6 caracteres
5. Haz clic en "Registrarse"
6. ¡Listo! Ya estás dentro

### Ya Tengo Cuenta (Login)

1. Abre http://localhost:5173
2. Haz clic en **"Iniciar Sesión"** o **"Login"**
3. Ingresa tu email y contraseña **exactos**
4. Haz clic en "Iniciar Sesión"

## ⚠️ Errores Comunes

### Error: "Credenciales inválidas"

**Causa**: Email o contraseña incorrectos.

**Solución**:
- Verifica que el email sea exacto
- Verifica que la contraseña sea exacta (case-sensitive)
- Si no recuerdas tu contraseña, regístrate con otro email

### Error: "El email ya está registrado"

**Causa**: Ya existe una cuenta con ese email.

**Solución**:
- Usa "Iniciar Sesión" en lugar de "Registrarse"
- O usa un email diferente

### Error: "Failed to fetch"

**Causa**: El backend no está corriendo.

**Solución**:
```bash
# Verificar que todos los servicios estén corriendo
docker-compose ps

# Si el backend no está corriendo
docker-compose restart backend

# O reiniciar todo
./stop-docker.sh
./start-docker.sh
```

### Errores 401 en la consola al cargar

**Causa**: Token antiguo o inválido en localStorage.

**Solución**:
- Esto es **normal** y **no afecta** la funcionalidad
- Si quieres limpiarlos: http://localhost:5173/clear-session.html
- O ignora estos errores, no causan problemas

## 🧪 Probar que Todo Funciona

### Desde la Terminal

```bash
# Crear un usuario de prueba
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"prueba@test.com","password":"test123"}'

# Hacer login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"prueba@test.com","password":"test123"}'
```

Deberías recibir un token JWT si todo funciona.

### Desde el Navegador

1. Abre http://localhost:5173
2. Limpia la sesión si hay errores: http://localhost:5173/clear-session.html
3. Regístrate con cualquier email
4. Deberías ver la aplicación funcionando

## 🔍 Verificar Estado del Sistema

```bash
# Ver todos los contenedores
docker-compose ps

# Deberías ver:
# - financial_bubble_db (healthy)
# - financial_bubble_backend (up)
# - financial_bubble_app (up)

# Probar el backend
curl http://localhost:3001/api/auth/me
# Debería responder: {"error":"Token requerido"} ✓

# Ver logs del backend
docker-compose logs backend | tail -20

# Ver logs del frontend
docker-compose logs financial-bubble | tail -20
```

## 💡 Tips

1. **Los errores 401 en la consola son normales** cuando no estás logueado
2. **Usa emails únicos** para cada usuario
3. **Las contraseñas deben tener mínimo 6 caracteres**
4. **Las sesiones duran 7 días** - no necesitas login cada vez
5. **Si olvidas tu contraseña**, debes crear una nueva cuenta (no hay recuperación aún)

## 🚀 Reiniciar Todo

Si nada funciona, reinicia todo:

```bash
# Detener todo
./stop-docker.sh

# Limpiar volúmenes (BORRA TODOS LOS DATOS)
docker-compose down -v

# Iniciar de nuevo
./start-docker.sh

# Esperar 30 segundos y probar
# Abre http://localhost:5173 y regístrate
```

## 📱 Demo Rápida

Para probar rápidamente:

```bash
# 1. Limpiar sesión
open http://localhost:5173/clear-session.html

# 2. Crear usuario desde terminal
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@demo.com","password":"demo123"}'

# 3. Hacer login en el navegador
# Email: demo@demo.com
# Password: demo123
```

---

**¿Siguen los problemas?**

1. Verifica que Docker esté corriendo: `docker ps`
2. Verifica que los 3 servicios estén UP
3. Ejecuta el test: `./test-docker.sh`
4. Si todo pasa, el problema es con las credenciales

**Recuerda**: Debes **REGISTRARTE** primero antes de poder hacer login.
