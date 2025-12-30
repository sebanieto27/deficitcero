# 💰 Financial Bubble - Guía de Configuración

## Sistema Multi-Usuario con Autenticación

Esta aplicación ahora soporta múltiples usuarios con autenticación segura y almacenamiento de balances mensuales en Supabase.

---

## 🚀 Pasos de Configuración

### 1. Crear Proyecto en Supabase

1. Ir a [https://supabase.com](https://supabase.com) y crear una cuenta gratuita
2. Hacer clic en "New Project"
3. Elegir un nombre, contraseña y región
4. Esperar a que el proyecto se cree (~2 minutos)

### 2. Configurar la Base de Datos

1. En el dashboard de Supabase, ir a **SQL Editor**
2. Hacer clic en "New Query"
3. Copiar TODO el contenido del archivo `supabase-schema.sql`
4. Pegar en el editor y hacer clic en **Run**
5. Verificar que se crearon las tablas: `monthly_balances` y `transactions`

### 3. Obtener Credenciales

1. En el dashboard, ir a **Settings > API**
2. Copiar:
   - **Project URL** (ejemplo: `https://abcdefgh.supabase.co`)
   - **Anon/Public Key** (una key larga que empieza con `eyJ...`)

### 4. Configurar Variables de Entorno

1. En la carpeta del proyecto, copiar `.env.template` a `.env.local`:
   ```bash
   cp .env.template .env.local
   ```

2. Abrir `.env.local` y reemplazar con tus credenciales:
   ```env
   VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJ...tu-key-aqui
   ```

### 5. Habilitar Autenticación con Google (Opcional)

1. En Supabase, ir a **Authentication > Providers**
2. Habilitar el proveedor **Google**
3. Seguir las instrucciones para:
   - Crear un proyecto en Google Cloud Console
   - Obtener Client ID y Client Secret
   - Configurar la URL de callback

### 6. Iniciar la Aplicación

```bash
npm install
npm run dev
```

---

## 📁 Estructura de Datos

### Usuario
- Autenticación con email/password o Google OAuth
- Datos aislados por Row Level Security (RLS)

### Balance Mensual
- Cada usuario tiene balances separados por mes/año
- Se crean automáticamente al cambiar de mes
- Un usuario solo puede ver sus propios balances

### Transacciones
- Vinculadas a un balance mensual específico
- Tipos: `income` (ingreso) o `expense` (gasto)
- Incluyen: monto, descripción, fecha

---

## 🔒 Seguridad

### Row Level Security (RLS)
- Las políticas RLS garantizan que cada usuario solo pueda:
  - Ver sus propias transacciones
  - Modificar solo sus datos
  - No acceder a datos de otros usuarios

### Políticas Implementadas:
- `SELECT`: Solo datos del usuario autenticado
- `INSERT`: Solo puede crear sus propios registros
- `UPDATE`: Solo puede editar sus registros
- `DELETE`: Solo puede eliminar sus registros

---

## 🎨 Características Nuevas

### Autenticación
- ✅ Registro con email/password
- ✅ Login con email/password
- ✅ Login con Google OAuth
- ✅ Confirmación por email
- ✅ Gestión de sesiones

### Navegación Mensual
- ✅ Selector de mes/año
- ✅ Navegación entre meses anteriores
- ✅ No permite meses futuros
- ✅ Badge "Actual" en el mes corriente

### Persistencia
- ✅ Datos guardados en PostgreSQL (Supabase)
- ✅ Sincronización automática
- ✅ Estados de carga
- ✅ Manejo de errores

---

## 🐛 Solución de Problemas

### Error: "supabase is not defined"
- Verificar que `.env.local` existe con las credenciales correctas
- Reiniciar el servidor de desarrollo

### Error: "Invalid API key"
- Verificar que copiaste la **Anon Key** correcta de Supabase
- La key debe empezar con `eyJ`

### Error: "relation does not exist"
- Ejecutar el SQL del archivo `supabase-schema.sql`
- Verificar en Supabase > Table Editor que las tablas existen

### No puedo ver mis transacciones
- Verificar que estás autenticado
- Revisar la consola del navegador por errores
- Verificar las políticas RLS en Supabase

### Google OAuth no funciona
- Configurar el proveedor en Supabase
- Agregar el dominio a las URLs autorizadas en Google Cloud Console

---

## 📚 Archivos Importantes

- `src/lib/supabase.ts`: Cliente de Supabase y tipos TypeScript
- `supabase-schema.sql`: Esquema completo de la base de datos
- `src/stores/supabaseFinanceStore.ts`: Store con lógica de datos
- `src/hooks/useAuth.ts`: Hook para autenticación
- `src/components/Auth/Auth.tsx`: Pantalla de login/registro
- `.env.template`: Plantilla para variables de entorno

---

## 🎯 Próximos Pasos

Una vez configurado todo:

1. Registrar tu primera cuenta
2. Agregar ingresos del mes actual
3. Agregar gastos y ver el balance en tiempo real
4. Navegar entre meses anteriores
5. Editar/eliminar transacciones existentes

---

## 💡 Tips

- **Gratuito**: El plan gratuito de Supabase es suficiente para uso personal
- **Backup**: Tus datos están seguros en PostgreSQL, pero considera exportarlos periódicamente
- **Mobile**: La app es responsive y funciona en móviles
- **Offline**: Actualmente requiere conexión. Considera implementar cache local en el futuro

---

**¿Necesitás ayuda?** Revisa la documentación de Supabase o abre un issue en el proyecto.
