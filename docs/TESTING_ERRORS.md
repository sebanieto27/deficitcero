# 🧪 Guía de Pruebas - Manejo de Errores

## ✅ Sistema de Alertas Implementado

Se ha implementado un sistema completo de manejo de errores con alertas visuales claras y específicas.

---

## 🎨 Tipos de Alertas

### 1. **ERROR (Rojo)** 🔴
- Color: Rojo institucional (#d32f2f)
- Uso: Errores críticos que impiden continuar
- Animación: Shake al aparecer

### 2. **WARNING (Amarillo)** 🟡
- Color: Amarillo/Naranja (#f59e0b)
- Uso: Advertencias que requieren atención
- Animación: Slide down suave

### 3. **SUCCESS (Verde)** 🟢
- Color: Verde institucional (#10b981)
- Uso: Acciones completadas exitosamente
- Animación: Fade in con bounce

### 4. **INFO (Azul)** 🔵
- Color: Azul (#3b82f6)
- Uso: Información contextual
- Animación: Fade in estándar

---

## 🧪 Casos de Prueba

### **Test 1: Usuario Inexistente**
```
Email: noexiste@test.com
Password: cualquiera
Resultado esperado: ❌ ERROR
Mensaje: "No existe una cuenta con este email. Verificá el email o registrate."
```

### **Test 2: Contraseña Incorrecta**
```
Email: test@test.com
Password: wrongpassword
Resultado esperado: ❌ ERROR
Mensaje: "La contraseña es incorrecta. Intentá nuevamente."
```

### **Test 3: Email Ya Registrado**
```
(Intentar registrar con email existente)
Email: test@test.com
Password: test123
Resultado esperado: ⚠️ WARNING
Mensaje: "Este email ya está registrado. Iniciá sesión en lugar de registrarte."
```

### **Test 4: Contraseña Muy Corta**
```
(En registro)
Email: nuevo@test.com
Password: 123
Resultado esperado: ⚠️ WARNING
Mensaje: "La contraseña debe tener al menos 6 caracteres."
```

### **Test 5: Campos Vacíos**
```
Email: (vacío)
Password: (vacío)
Resultado esperado: ⚠️ WARNING
Mensaje: "Completá todos los campos requeridos."
```

### **Test 6: Error de Conexión**
```
(Detener el backend: docker stop financial_bubble_backend)
Email: test@test.com
Password: test123
Resultado esperado: ❌ ERROR
Mensaje: "No se pudo conectar al servidor. Verificá tu conexión a internet y que el servidor esté corriendo."
```

### **Test 7: Login Exitoso** ✅
```
Email: test@test.com
Password: test123
Resultado esperado: ✓ SUCCESS (login exitoso, redirige a la app)
```

---

## 🎯 Características del Sistema

### ✅ Implementado

1. **Mensajes Específicos por Error**
   - Cada tipo de error tiene su mensaje claro
   - No más "Credenciales inválidas" genérico

2. **Códigos de Error**
   - Backend devuelve códigos: `USER_NOT_FOUND`, `INVALID_PASSWORD`, etc.
   - Frontend mapea códigos a mensajes comprensibles

3. **Alertas Visuales Distintivas**
   - Colores acordes al tipo de error
   - Iconos representativos
   - Animaciones apropiadas

4. **Auto-cierre Inteligente**
   - Las alertas se cierran automáticamente después de 6 segundos
   - Botón manual de cierre siempre disponible

5. **Detección de Errores de Red**
   - Maneja `Failed to fetch` y errores de conexión
   - Mensaje claro sobre el problema de conectividad

---

## 🔧 Arquitectura Técnica

### Backend (`server/index.js`)
```javascript
// Respuestas mejoradas con códigos de error
{
  error: "Mensaje descriptivo",
  code: "ERROR_CODE"
}
```

**Códigos implementados:**
- `USER_NOT_FOUND`: Usuario no existe
- `INVALID_PASSWORD`: Contraseña incorrecta
- `EMAIL_ALREADY_EXISTS`: Email duplicado
- `PASSWORD_TOO_SHORT`: Contraseña < 6 caracteres
- `MISSING_CREDENTIALS`: Campos requeridos vacíos
- `INTERNAL_ERROR`: Error del servidor
- `NETWORK_ERROR`: Sin conexión (frontend)

### Frontend (`src/lib/api.ts`)
```typescript
// Capa de API mejorada
async request() {
  try {
    // Request normal
  } catch (error) {
    // Detecta errores de red (Failed to fetch)
    // Propaga errores con código y mensaje
  }
}
```

### Componente de Alerta (`src/components/Alert/Alert.tsx`)
```typescript
interface AlertProps {
  type: 'error' | 'warning' | 'success' | 'info';
  message: string;
  onClose?: () => void;
  autoClose?: boolean;
  autoCloseDelay?: number;
}
```

### Componente Auth (`src/components/Auth/Auth.tsx`)
```typescript
// Mapea códigos de error a mensajes y tipos de alerta
switch (err.code) {
  case 'USER_NOT_FOUND':
    alertType = 'error';
    alertMessage = 'No existe una cuenta...';
    break;
  // ... más casos
}
```

---

## 🎨 Coherencia Visual

Las alertas siguen la misma paleta de colores definida en **ETAPA 2**:

- **Verde superávit**: `#00c853` → `#34d399`
- **Amarillo equilibrio**: `#ffa726` → `#fbbf24`
- **Rojo déficit**: `#d32f2f` → `#f87171`
- **Azul acento**: `#2196f3` → `#60a5fa`

---

## 📋 Checklist de Validación

- [x] Backend devuelve errores específicos con códigos
- [x] Frontend detecta errores de red/conexión
- [x] Alertas visuales con colores institucionales
- [x] Animaciones suaves y apropiadas
- [x] Auto-cierre después de 6 segundos
- [x] Botón de cierre manual
- [x] Mensajes en español argentino
- [x] Responsive (funciona en mobile)
- [x] Accesible (aria-live, roles ARIA)
- [x] Caché limpiado para reflejar cambios

---

## 🚀 Cómo Probar

1. **Abrir la aplicación:**
   ```
   http://localhost:5173
   ```

2. **Limpiar caché del navegador:**
   - Chrome/Edge: F12 → Application → Clear Storage → Clear site data
   - Firefox: F12 → Storage → Clear All
   - Safari: Develop → Empty Caches
   - O usar: `Cmd+Shift+R` (Mac) / `Ctrl+Shift+R` (Windows)

3. **Probar cada caso de prueba de la lista**

4. **Verificar:**
   - ✅ La alerta aparece inmediatamente
   - ✅ El color es correcto según el tipo
   - ✅ El mensaje es claro y específico
   - ✅ La animación es suave
   - ✅ Se puede cerrar manualmente
   - ✅ Se cierra automáticamente después de 6s

---

## 🐛 Debugging

Si las alertas no aparecen:

1. **Verificar consola del navegador (F12)**
   ```javascript
   // Buscar errores de importación o compilación
   ```

2. **Verificar servicios corriendo:**
   ```bash
   docker-compose ps
   ```

3. **Ver logs del frontend:**
   ```bash
   docker-compose logs financial-bubble
   ```

4. **Ver logs del backend:**
   ```bash
   docker-compose logs backend
   ```

5. **Limpiar todo y reconstruir:**
   ```bash
   docker-compose down -v
   rm -rf node_modules/.vite dist
   docker-compose build --no-cache
   docker-compose up -d
   ```

---

## ✨ Resultado Final

El usuario ahora tiene **feedback visual inmediato y claro** para:
- ✅ Entender qué salió mal
- ✅ Saber qué acción tomar
- ✅ Distinguir entre errores críticos y advertencias
- ✅ Nunca quedarse sin respuesta visual

**No más silencios visuales. Cada error tiene voz y color.**
