# 💰 Financial Bubble

Aplicación web para visualizar tu flujo de caja personal de forma gráfica, intuitiva y con humor argentino.

## 🎯 Características Principales

### 💬 Mensajes Contextuales con Humor Argentino
El sistema muestra mensajes dinámicos en la parte superior que reflejan tu situación financiera:

- **Superávit**: "Superávit. Esto no pasa seguido, disfrutalo." 📈
- **Equilibrado**: "Venís bien. Equilibrio fiscal logrado." ⚖️
- **Ajustado**: "Ajustado. Cuidado con los gastos extras." ⚠️
- **Muy justo**: "Estás muy justo… esto ya lo vimos en Argentina." 🚨
- **Déficit**: "No hay equilibrio fiscal. Déficit confirmado." 💥

### 📊 Información Siempre Visible
Header con resumen financiero en tiempo real:
- **Total de Ingresos**: En verde
- **Total de Gastos**: En rojo
- **Saldo Resultante**: Color dinámico según estado

### 🎨 Sistema de Colores Inteligente

#### Burbuja Principal (Saldo)
Colores **verdes dinámicos** que se intensifican según el monto del saldo:
- Verde más brillante = Mayor saldo disponible
- Verde más suave = Saldo más bajo (pero positivo)
- Amarillo = Saldo bajo (< 30% de ingresos)
- Naranja = Crítico (< 10% de ingresos)
- Rojo = Déficit (saldo negativo)

#### Burbujas de Gastos
Colores que comunican el **peso** del gasto sobre tus ingresos:
- **Amarillo** 🟡: Gastos pequeños (< 5% de ingresos)
- **Naranja** 🟠: Gastos medios (5-15% de ingresos)
- **Rojo** 🔴: Gastos altos (15-30% de ingresos)
- **Rojo oscuro/Púrpura** 🔴: Gastos muy altos (> 30% de ingresos)

### 💼 Gestión de Ingresos
Panel lateral dedicado para administrar tus entradas de dinero:
- Lista completa de todos los ingresos
- Cada ingreso es editable y eliminable
- Total de ingresos siempre visible
- Interfaz limpia y ordenada

### ✏️ Edición Mejorada
Modales rediseñados con:
- **Alto contraste** para mejor legibilidad
- **Separación visual clara** del fondo
- **Información de impacto** en gastos (% sobre ingresos totales)
- Botones diferenciados:
  - **Guardar**: Acción principal (verde/azul)
  - **Cancelar**: Neutral (gris)
  - **Eliminar**: Destructiva (rojo)

## Características

- 💰 Gestión de ingresos y gastos
- 🫧 Visualización mediante burbujas animadas flotantes
- 🎨 Diseño dark mode elegante y minimalista
- ✨ Animaciones suaves con efecto de pinchazo al gastar
- 🌟 Efectos de glow y glassmorphism
- 💨 Partículas dinámicas en transacciones
- 📱 Diseño mobile-first y responsive
- 💾 Persistencia local con LocalStorage
- ⚡ 60 FPS con animaciones optimizadas

## Tecnologías

- React 18
- TypeScript
- Vite
- Zustand (manejo de estado)
- Framer Motion (animaciones)
- Docker & Docker Compose

## 🚀 Inicio Rápido

### Con Docker (Recomendado) 🐳

La forma más fácil de ejecutar el proyecto localmente:

```bash
./start-docker.sh
```

Accede a la aplicación en: **http://localhost:5173**

**Primera vez**: Regístrate con tu email y contraseña en la pantalla de login.

Para detener:
```bash
./stop-docker.sh
```

**Probando que todo funcione**:
```bash
./test-docker.sh
```

📖 **[Ver guía completa de Docker](DOCKER.md)**  
🔐 **[Ver guía de autenticación](AUTH.md)**

### Sin Docker

Requiere Node.js 18+ instalado:

```bash
npm install
npm run dev
```

## Instalación

### Opción 1: Docker (Recomendado)

1. Asegúrate de tener Docker Desktop instalado y corriendo
2. Clona el repositorio:
   ```bash
   git clone [url-del-repo]
   cd FinancialBubble
   ```
3. Ejecuta el script de inicio:
   ```bash
   ./start-docker.sh
   ```

La aplicación estará disponible en `http://localhost:5173`

### Opción 2: Instalación Local

```bash
npm install
```

### Opción 2: Instalación Local

Requiere Node.js 18+ instalado:

```bash
npm install
```

## Desarrollo

### Con Docker 🐳

```bash
./start-docker.sh
```

Ver logs en tiempo real:
```bash
docker-compose logs -f financial-bubble
```

### Sin Docker

```bash
npm run dev
```

El servidor se ejecutará en `http://localhost:5173` con hot-reload habilitado.

## Build

Para producción:

```bash
npm run build
```

Con Docker:

```bash
docker-compose build
```

## 🐳 Comandos Docker Útiles

```bash
# Ver estado de los contenedores
docker-compose ps

# Ver logs de la aplicación
docker-compose logs -f financial-bubble

# Ver logs de MySQL
docker-compose logs -f mysql

# Reiniciar solo la aplicación
docker-compose restart financial-bubble

# Detener todo
./stop-docker.sh
# o
docker-compose down

# Limpiar todo (incluye datos)
docker-compose down -v
```

**📖 Para más información sobre Docker, consulta [DOCKER.md](DOCKER.md)**

## Estructura del Proyecto

```
src/
├── components/       # Componentes reutilizables
│   ├── MainBubble.tsx
│   ├── ExpenseBubble.tsx
│   └── TransactionForm.tsx
├── screens/         # Pantallas principales
│   └── HomeScreen.tsx
├── store/           # Estado global
│   └── useFinanceStore.ts
└── main.tsx         # Punto de entrada
```

## Concepto

- La **burbuja principal** representa el saldo disponible (crece con ingresos)
- Las **burbujas rojas** representan gastos individuales
- El saldo se calcula dinámicamente: `ingresos - gastos`
- Animaciones suaves indican cambios en el flujo de caja

## Cómo Usar

1. **Agregar un Ingreso**:
   - Toca el botón verde "Ingreso"
   - Ingresa el monto y descripción (opcional)
   - La burbuja principal crecerá

2. **Agregar un Gasto**:
   - Toca el botón rojo "Gasto"
   - Ingresa el monto y descripción (opcional)
   - Aparecerá una burbuja roja y la principal se achicará

3. **Saldo Negativo**:
   - Si tus gastos superan tus ingresos, la burbuja se rompe
   - El mensaje te indica que estás sin fondos

## Capturas

```
┌─────────────────────────┐
│  Financial Bubble       │
│  Saldo disponible       │
├─────────────────────────┤
│                         │
│       ╭───────╮         │
│       │ $2450 │  ← Burbuja principal
│       ╰───────╯         │
│   ●        ●            │  ← Burbujas de gastos
│     ●    ●              │
│                         │
├─────────────────────────┤
│  [+ Ingreso]  [- Gasto] │
└─────────────────────────┘
```

## Documentación Adicional

- [DEVELOPMENT.md](DEVELOPMENT.md): Arquitectura, extensiones futuras y guía de desarrollo
- [VISUAL_IMPROVEMENTS.md](VISUAL_IMPROVEMENTS.md): Detalles completos sobre mejoras visuales y animaciones

## Diseño Visual

### Paleta de Colores
- **Fondo**: Negro elegante (#000)
- **Burbuja Principal**: Gradiente púrpura translúcido con glow
- **Gastos**: Burbujas rojas transparentes flotantes
- **UI**: Glassmorphism con backdrop blur

### Animaciones
- Flotación continua orgánica en todas las burbujas
- Efecto de "pinchazo" con partículas al gastar
- Crecimiento suave al agregar ingresos
- Transiciones fluidas de 60 FPS

### Estética
Diseño moderno, minimalista y profesional, sin aspecto infantil. Prioriza elegancia visual y claridad en la comunicación del flujo de caja.
