# Landing Page - Déficit Cero

## Vista Previa

La landing page está disponible en: **http://localhost:5173/**

---

## Estructura de la Landing

### 1. **Hero Section** 🎯
**Mensaje principal**: "Tus cuentas, sin relato"

- Título impactante con destacado en verde
- Subtítulo claro: "Visualizá ingresos y gastos en segundos"
- Dos CTAs: "Empezar ahora" (primario) y "Ver cómo funciona" (secundario)
- Stats rápidos: Gratis, Seguro, Simple
- Visual de ejemplo: Card con gauge animado mostrando balance

### 2. **¿Qué es Déficit Cero?** 💡
**Mensaje**: "La realidad de tus números, sin vueltas"

- Explicación simple y directa
- Sin tecnicismos financieros
- Enfoque en flujo de caja mensual
- Copy honesto y claro

### 3. **Cómo Funciona** 📊
**4 pasos simples**:

1. **Registrás tus ingresos** (↑)
2. **Anotás tus gastos** (↓)
3. **Ves el balance** (⚖️)
4. **Tomás control** (🎯)

- Cards con hover effect
- Íconos coloridos según categoría
- Numeración clara
- Animaciones suaves al scroll

### 4. **Visual y Diferencial** ✨
**Mensaje**: "No es Excel. No es contabilidad. Es una forma clara de ver tu plata."

**3 Features principales**:
- 📊 **Visual e inmediato**: Balance en forma de "balanza fiscal"
- 🗓️ **Por mes**: Navegación independiente entre meses
- ⚡ **Carga rápida**: Agregar transacción en 5 segundos

### 5. **Mensajes y Humor** 😄
**Ejemplos reales de la app con humor argentino**:

- 🟡 "Estás muy justo. Esto ya es equilibrio fiscal creativo."
- 🟡 "Déficit cero… por ahora."
- 🟢 "Con estos números, el ministro dormiría tranquilo."

Cada mensaje incluye contexto de cuándo aparece.

### 6. **Seguridad** 🔒
**Mensaje**: "Tus datos son tuyos. Punto."

**3 pilares**:
- 🔐 Cuenta personal
- ✉️ Login fácil (Email o Google)
- 💾 Guardado automático

### 7. **CTA Final** 🚀
**Mensaje**: "Empezá a ordenar tus números hoy"

- Subtítulo: "Gratis. Sin tarjeta. Sin compromisos."
- Botón verde destacado: "Crear mi cuenta ahora"
- Background con gradiente verde sutil

### 8. **Footer** 
**Tagline**: "Menos verso, más números."

- Logo y nombre
- Tagline memorable
- Año © 2025

---

## Características de Diseño

### Paleta de Colores
- **Fondo principal**: `#0E0E0E` (gris muy oscuro, no negro puro)
- **Fondo secundario**: `#111111`
- **Verde (superávit)**: `#00c853`
- **Rojo (gastos)**: `#d32f2f`
- **Amarillo (alertas)**: `#ffa726`
- **Azul (info)**: `#3b82f6`

### Tipografía
- **Títulos principales**: 48-64px, weight 800
- **Subtítulos**: 18-22px, weight 500-600
- **Textos**: 15-18px, weight 400-500
- **Letter spacing**: -0.02em a -0.03em en títulos grandes

### Efectos y Animaciones
- **Glow reducido**: 30% menos que antes, solo en CTAs principales
- **Hover effects**: translateY(-4px a -8px)
- **Transiciones**: 0.3s ease
- **Animaciones de entrada**: Framer Motion con viewport detection
- **Scroll suave**: smooth scroll en navegación interna

### Responsive
- **Desktop first**: Optimizado para 1200px
- **Tablet**: 968px breakpoint
- **Mobile**: 640px breakpoint
- Grid a columna única en móvil
- Botones full-width en mobile

---

## Tono y Copy

### Principios
✅ **Claro y directo**
✅ **Argentino, con humor político sutil**
✅ **Honesto, sin marketing vacío**
✅ **Realista, sin promesas exageradas**

### Evitar
❌ Tecnicismos financieros
❌ Panfleto político
❌ Marketing genérico
❌ Dramatismo excesivo

### Ejemplos de Copy Implementado

**Bueno** ✅:
- "Tus cuentas, sin relato"
- "Menos verso, más números"
- "No es Excel. No es contabilidad."

**Malo** ❌ (evitado):
- "Revolucioná tus finanzas" (demasiado marketing)
- "El mejor software financiero" (genérico)
- "Adiós a las preocupaciones" (exagerado)

---

## Navegación

### Rutas
- **`/`** → Landing Page (no autenticado)
- **`/login`** → Página de login
- **`/dashboard`** → App principal (autenticado)

### CTAs en Landing
Todos los botones "Empezar ahora" / "Crear mi cuenta" redirigen a `/login`

### Scroll Interno
Botón "Ver cómo funciona" hace scroll suave a la sección `#como-funciona`

---

## Componentes Utilizados

### De Framer Motion
- `motion.div` con animaciones de entrada
- `initial`, `animate`, `whileInView`
- `viewport={{ once: true }}` para animar solo una vez

### React Router
- `useNavigate()` para navegación programática
- Botones con `onClick={() => navigate('/login')}`

---

## Testing

### Desktop
1. Abrir http://localhost:5173/
2. Verificar Hero Section con visual
3. Scroll por todas las secciones
4. Verificar hover en cards
5. Click en CTAs → debe ir a /login

### Mobile (DevTools)
1. Responsive mode 375px (iPhone)
2. Verificar layout de columna única
3. Verificar botones full-width
4. Verificar gauge visual en hero
5. Verificar legibilidad de textos

---

## Mejoras Futuras (Opcional)

- [ ] Agregar video demo de la app
- [ ] Testimonios de usuarios
- [ ] Estadísticas de uso (cuando haya)
- [ ] Comparación con otras apps
- [ ] Sección de preguntas frecuentes (FAQ)
- [ ] Integración con blog/artículos
- [ ] Dark/Light mode toggle
- [ ] Animaciones más elaboradas en scroll

---

## Archivos Creados

1. **src/screens/LandingPage.tsx** (450 líneas)
   - Componente React con todas las secciones
   - Navegación interna
   - Animaciones con Framer Motion

2. **src/screens/LandingPage.css** (730 líneas)
   - Estilos completos
   - Responsive design
   - Efectos hover y animaciones

3. **src/App.tsx** (modificado)
   - Ruta `/` muestra LandingPage cuando no hay usuario
   - Ruta `/` redirige a `/dashboard` cuando hay usuario

---

## Performance

### Optimizaciones Aplicadas
- ✅ Lazy animations (solo al entrar en viewport)
- ✅ CSS optimizado con will-change
- ✅ Transiciones GPU-accelerated (transform, opacity)
- ✅ No uso de background-attachment: fixed (causa repaint)
- ✅ Imágenes no usadas (solo gradientes y CSS)

### Métricas Esperadas
- **First Contentful Paint**: < 1s
- **Largest Contentful Paint**: < 2s
- **Cumulative Layout Shift**: < 0.1
- **Time to Interactive**: < 3s

---

## Accesibilidad

### Implementado
- ✅ Contraste WCAG AA (mínimo 4.5:1)
- ✅ Textos legibles (mínimo 15px)
- ✅ Botones con área de click suficiente (44x44px)
- ✅ Hover states claramente visibles
- ✅ Navegación por teclado funcional

### Por Mejorar
- [ ] Agregar alt texts si se usan imágenes
- [ ] Agregar aria-labels a secciones
- [ ] Verificar con lectores de pantalla
- [ ] Agregar skip links

---

## Coherencia Visual con la App

La landing mantiene consistencia con el diseño de la aplicación:

| Elemento | Landing | App |
|----------|---------|-----|
| Fondo principal | #0E0E0E | #0E0E0E ✅ |
| Verde (ingresos) | #00c853 | #00c853 ✅ |
| Rojo (gastos) | #d32f2f | #d32f2f ✅ |
| Glow reducido | 30% menos | 30% menos ✅ |
| Bordes sutiles | 0.08-0.1 opacity | 0.06-0.08 opacity ✅ |
| Tipografía | System fonts | System fonts ✅ |
| Tono argentino | Sí | Sí ✅ |

---

## Conclusión

Landing page completa, moderna y profesional que:
- ✅ Comunica claramente el valor de la app
- ✅ Mantiene coherencia visual con el producto
- ✅ Usa tono argentino sin exagerar
- ✅ Prioriza claridad sobre marketing vacío
- ✅ Es completamente responsive
- ✅ Tiene animaciones sutiles y profesionales
- ✅ Convierte visitantes en usuarios con CTAs claros

**Listo para producción** 🚀
