# 🔧 Guía de Uso Completa - Financial Bubble

## ✅ Estado del Sistema

Todos los servicios están funcionando correctamente:
- ✅ MySQL corriendo y con datos
- ✅ Backend API funcionando
- ✅ Frontend desplegado

## 🔑 Credenciales de Prueba

**Usuario de prueba pre-configurado:**
- **Email:** `test@test.com`
- **Password:** `test123`

Este usuario ya tiene transacciones de ejemplo cargadas.

## 📱 Cómo Usar la Aplicación

### 1. Acceder a la Aplicación

Abre tu navegador en: **http://localhost:5173**

### 2. Iniciar Sesión

1. Verás la pantalla de login
2. Ingresa:
   - Email: `test@test.com`
   - Password: `test123`
3. Haz clic en "Iniciar Sesión"
4. **IMPORTANTE:** Espera unos segundos, puede tardar un poco en cargar

### 3. Si no ves los gastos

**Solución rápida:**
1. Abre la consola del navegador (F12)
2. Ejecuta:
   ```javascript
   localStorage.clear()
   location.reload()
   ```
3. Vuelve a hacer login

### 4. Usar la Aplicación

Una vez dentro verás:
- **Header superior:** Totales de ingresos, gastos y saldo
- **Selector de mes:** Cambiar entre meses
- **Saldo disponible:** Grande en el centro
- **Lista de gastos:** Abajo con todos los gastos

**Botones disponibles:**
- 💰 **Ver Ingresos:** Lista de todos los ingresos
- ➕ **Ingreso:** Agregar nuevo ingreso
- ➖ **Gasto:** Agregar nuevo gasto

## 🐛 Problemas Conocidos y Soluciones

### Problema 1: "No veo los gastos"

**Causa:** Los datos están en la base de datos pero no se cargan en el frontend.

**Solución:**
1. Abre la consola del navegador (F12)
2. Busca mensajes que digan:
   - `📅 Cargando transacciones para:...`
   - `✅ Datos recibidos:...`
   - `💾 Estado actualizado. Transacciones:...`

3. Si no ves estos mensajes:
   ```javascript
   // Forzar recarga de datos
   location.reload()
   ```

4. Si aún no funciona:
   ```javascript
   // Limpiar todo y empezar de nuevo
   localStorage.clear()
   location.reload()
   ```

### Problema 2: "Al hacer login se refresca la página"

**Causa:** Algún error en el proceso de autenticación.

**Solución:**
1. Limpia el localStorage:
   ```javascript
   localStorage.clear()
   ```
2. Recarga la página
3. Intenta login nuevamente
4. Verifica en la consola si hay errores rojos

### Problema 3: "Saldo disponible muestra $0"

**Causa:** El cálculo del balance no se está haciendo correctamente.

**Verificación:**
1. Abre la consola (F12)
2. Ejecuta:
   ```javascript
   // Ver el estado interno
   console.log('Transactions:', window.localStorage.getItem('financial-storage'))
   ```

**Solución:**
1. Si no hay datos, recargar:
   ```javascript
   location.reload()
   ```

### Problema 4: "Error 401 en consola"

**Esto es NORMAL** - Son verificaciones de sesión que fallan cuando no estás logueado. No afectan el funcionamiento.

## 🧪 Verificar que Todo Funciona

### Desde la Terminal

```bash
# Ejecutar test completo
./test-complete.sh
```

Debería mostrar:
- ✅ Login exitoso
- ✅ Transacciones obtenidas
- ✅ Transacción creada

### Desde el Navegador

1. **Abrir DevTools (F12)**
2. **Ir a pestaña "Console"**
3. **Hacer login**
4. **Buscar estos mensajes:**
   ```
   📅 Cargando transacciones para: 2025 12
   ✅ Datos recibidos: {balance: {...}, transactions: Array(6)}
   💾 Estado actualizado. Transacciones: 6
   ```

5. **Si ves estos mensajes = TODO BIEN ✅**

### Verificar Manualmente la API

```bash
# 1. Hacer login y guardar token
TOKEN=$(curl -s -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test123"}' \
  | grep -o '"token":"[^"]*' | sed 's/"token":"//')

echo "Token: $TOKEN"

# 2. Obtener transacciones
curl -s http://localhost:3001/api/transactions/2025/12 \
  -H "Authorization: Bearer $TOKEN" | python3 -m json.tool

# Deberías ver 6-7 transacciones
```

## 📊 Datos de Prueba Disponibles

El usuario `test@test.com` tiene:

- **Ingreso:** $4.000.000 (Sueldo)
- **Gastos:**
  - $1.500.000 (Alquiler)
  - $800.000 (Supermercado)
  - $500.000 (Servicios)
  - $300.000 (Transporte)
  - $320.000 (Varios)
  
**Saldo esperado:** $580.000

## 🔄 Reiniciar Todo de Cero

Si nada funciona:

```bash
# 1. Detener todo
./stop-docker.sh

# 2. Limpiar volúmenes (BORRA DATOS)
docker-compose down -v

# 3. Iniciar todo de nuevo
./start-docker.sh

# 4. Esperar 30 segundos

# 5. Crear datos de prueba
./test-complete.sh

# 6. Abrir navegador
open http://localhost:5173
```

## 🎯 Flujo Completo de Uso

```
1. Abrir http://localhost:5173
   ↓
2. Ver pantalla de Login
   ↓
3. Ingresar: test@test.com / test123
   ↓
4. Hacer clic en "Iniciar Sesión"
   ↓
5. Esperar 2-3 segundos (cargando datos)
   ↓
6. Ver la aplicación con:
   - Ingresos: $4.000.000
   - Gastos: $3.420.000
   - Saldo: $580.000
   - Lista de 5 gastos
   ↓
7. Agregar/editar/eliminar transacciones
```

## 🆘 Ayuda Adicional

### Ver logs en tiempo real

```bash
# Logs del frontend
docker-compose logs -f financial-bubble

# Logs del backend
docker-compose logs -f backend

# Logs de MySQL
docker-compose logs -f mysql
```

### Verificar estado de servicios

```bash
docker-compose ps
```

Deberían estar todos "Up" y MySQL "healthy".

### Acceder a MySQL directamente

```bash
docker exec -it financial_bubble_db mysql -ufinancial_user -pfinancial_pass financial_bubble

# Luego ejecutar:
SELECT COUNT(*) FROM transactions;
SELECT * FROM transactions WHERE user_id = 1;
```

## 📝 Crear Tu Propio Usuario

Si quieres crear tu propio usuario (en lugar de usar el de prueba):

1. En la pantalla de login, haz clic en **"Registrarse"**
2. Ingresa tu email y contraseña (mínimo 6 caracteres)
3. Haz clic en "Registrarse"
4. ¡Ya puedes usar la app!

**Nota:** Empezarás sin transacciones. Debes agregar tus propios ingresos y gastos.

## 🎉 ¡Todo Listo!

Si seguiste todos estos pasos, la aplicación debería funcionar perfectamente.

**Recuerda:**
- Los errores 401 en consola son normales
- El login puede tardar 2-3 segundos
- Si no ves datos, recarga la página
- Limpia localStorage si algo falla
