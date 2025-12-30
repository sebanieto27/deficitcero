# Guía de Personalización Visual

## Cómo Ajustar la Estética

### 1. Cambiar el Esquema de Colores

#### Burbuja Principal
Editar [MainBubble.css](src/components/MainBubble.css):
```css
.bubble-main {
  /* Cambiar el gradiente aquí */
  background: radial-gradient(
    circle at 30% 30%, 
    rgba(TU_COLOR_1), 
    rgba(TU_COLOR_2)
  );
}

.bubble-glow {
  /* Cambiar el color del glow */
  background: radial-gradient(
    circle,
    rgba(TU_COLOR_1, 0.3),
    transparent 70%
  );
}
```

#### Burbujas de Gastos
Editar [ExpenseBubble.css](src/components/ExpenseBubble.css):
```css
.expense-float-wrapper {
  background: radial-gradient(
    circle at 35% 35%, 
    rgba(TU_COLOR_GASTO_1), 
    rgba(TU_COLOR_GASTO_2)
  );
}
```

### 2. Ajustar Velocidad de Flotación

#### Burbuja Principal
En [MainBubble.tsx](src/components/MainBubble.tsx):
```typescript
y: {
  duration: 6, // Cambiar este valor (más alto = más lento)
  repeat: Infinity,
  ease: "easeInOut",
}
```

#### Burbujas de Gastos
En [ExpenseBubble.tsx](src/components/ExpenseBubble.tsx):
```typescript
const floatDuration = 5 + (index % 3); // Ajustar base y variación
const yOffset = 10 + (index % 8); // Ajustar distancia de flotación
```

### 3. Modificar Intensidad del Glow

En cualquier archivo CSS:
```css
box-shadow: 
  0 0 30px rgba(COLOR, INTENSIDAD), /* Glow cercano */
  0 0 60px rgba(COLOR, INTENSIDAD/2); /* Glow lejano */

/* Ejemplo: más intenso */
box-shadow: 
  0 0 50px rgba(102, 126, 234, 0.6),
  0 0 100px rgba(118, 75, 162, 0.4);
```

### 4. Cambiar Transparencias

```css
/* Más transparente (más sutil) */
background: rgba(102, 126, 234, 0.3);

/* Menos transparente (más vibrante) */
background: rgba(102, 126, 234, 0.8);
```

### 5. Ajustar el Efecto de Pinchazo

En [MainBubble.tsx](src/components/MainBubble.tsx):
```typescript
controls.start({
  scale: [1, 0.85, 1.05, 1], // Ajustar valores de escala
  opacity: [1, 0.7, 1], // Ajustar opacidades
  transition: {
    duration: 0.6, // Cambiar duración
    times: [0, 0.3, 0.7, 1], // Ajustar timing
  }
});
```

### 6. Modificar Tamaño de las Burbujas

#### Burbuja Principal
```typescript
const minSize = 140; // Tamaño mínimo
const maxSize = 300; // Tamaño máximo
const size = Math.min(maxSize, minSize + Math.sqrt(displayBalance) * 2.5); // Factor
```

#### Burbujas de Gastos
```typescript
const minSize = 70; // Tamaño mínimo
const maxSize = 140; // Tamaño máximo
const size = Math.min(maxSize, minSize + Math.sqrt(expense.amount) * 1.8); // Factor
```

### 7. Cambiar el Fondo

En [index.css](src/index.css):
```css
body {
  /* Negro sólido */
  background: #000000;

  /* O gradiente sutil */
  background: linear-gradient(to bottom, #000000, #0a0a0a);

  /* O con textura */
  background: #000000 url('pattern.png');
}
```

### 8. Personalizar Botones

En [HomeScreen.css](src/screens/HomeScreen.css):
```css
.btn-income {
  /* Cambiar color y transparencia */
  background: rgba(TU_COLOR, 0.15);
  border-color: rgba(TU_COLOR, 0.3);
}

.btn-income:hover::before {
  /* Efecto hover */
  background: linear-gradient(135deg, rgba(TU_COLOR, 0.3), rgba(TU_COLOR_2, 0.3));
}
```

### 9. Ajustar Blur de Glassmorphism

```css
/* Más blur (más efecto cristal) */
backdrop-filter: blur(20px);

/* Menos blur (más visible el fondo) */
backdrop-filter: blur(5px);
```

### 10. Modificar Animación de Partículas

En [BubbleParticles.tsx](src/components/BubbleParticles.tsx):
```typescript
const particles = Array.from({ length: 12 }, (_, i) => i); // Cantidad
const distance = 60 + Math.random() * 40; // Distancia de explosión

// En la animación:
transition: {
  duration: 0.6, // Duración
  ease: "easeOut", // Tipo de easing
}
```

## Paletas de Colores Sugeridas

### Azul Frío
```css
/* Burbuja principal */
rgba(59, 130, 246, 0.6) → rgba(37, 99, 235, 0.5)

/* Gastos */
rgba(239, 68, 68, 0.6) → rgba(220, 38, 38, 0.5)
```

### Verde Menta
```css
/* Burbuja principal */
rgba(16, 185, 129, 0.6) → rgba(5, 150, 105, 0.5)

/* Gastos */
rgba(251, 146, 60, 0.6) → rgba(249, 115, 22, 0.5)
```

### Morado Profundo
```css
/* Burbuja principal */
rgba(139, 92, 246, 0.6) → rgba(124, 58, 237, 0.5)

/* Gastos */
rgba(236, 72, 153, 0.6) → rgba(219, 39, 119, 0.5)
```

## Tips de Performance

### Para Dispositivos Menos Potentes
1. Reducir cantidad de partículas (de 12 a 6-8)
2. Disminuir duración de animaciones
3. Reducir el blur de backdrop-filter
4. Usar menos box-shadows

### Para Mejorar Suavidad
1. Usar `will-change: transform` en elementos animados
2. Evitar animar propiedades que causan reflow (width, height)
3. Preferir `transform` sobre `top/left`
4. Usar `requestAnimationFrame` para animaciones complejas

## Debugging Visual

### Ver Límites de las Burbujas
```css
.bubble-main,
.expense-float-wrapper {
  outline: 1px solid red; /* Temporal para debug */
}
```

### Desactivar Blur Temporalmente
```css
* {
  backdrop-filter: none !important;
  filter: none !important;
}
```

### Ralentizar Animaciones
```typescript
// En Framer Motion
transition: {
  duration: 3, // 3x más lento para analizar
}
```

## Recursos Útiles

- [Framer Motion Docs](https://www.framer.com/motion/)
- [CSS Gradients Generator](https://cssgradient.io/)
- [Glassmorphism Generator](https://hype4.academy/tools/glassmorphism-generator)
- [Color Picker with Transparency](https://rgbacolorpicker.com/)
- [Easing Functions](https://easings.net/)
