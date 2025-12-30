# Guía de Desarrollo - Financial Bubble

## Arquitectura del Proyecto

### Principios de Diseño

1. **Cálculo Dinámico del Saldo**: El saldo nunca se guarda como estado fijo, siempre se calcula en tiempo real a partir de las transacciones.

2. **Mobile-First**: Todos los componentes están optimizados para móviles primero, y se adaptan a pantallas más grandes.

3. **Animaciones Suaves**: Se utiliza Framer Motion para transiciones naturales que comunican cambios de estado.

### Estructura de Componentes

```
src/
├── components/
│   ├── MainBubble.tsx      # Burbuja principal (saldo)
│   ├── ExpenseBubble.tsx   # Burbujas de gastos individuales
│   └── TransactionForm.tsx # Formulario para agregar transacciones
├── screens/
│   └── HomeScreen.tsx      # Pantalla principal
├── store/
│   └── useFinanceStore.ts  # Estado global con Zustand
└── main.tsx
```

### Estado Global (Zustand)

El store maneja:
- Array de transacciones (ingresos y gastos)
- Métodos para agregar transacciones
- Getters para cálculos dinámicos

```typescript
interface Transaction {
  id: string;
  amount: number;
  description: string;
  date: string;
  type: 'income' | 'expense';
}
```

### Persistencia

- Los datos se guardan automáticamente en `localStorage`
- Se cargan al iniciar la aplicación
- No requiere backend para el MVP

## Flujo de Usuario

1. **Pantalla Principal**: Muestra la burbuja principal con el saldo actual
2. **Agregar Ingreso**: Botón verde en el footer → la burbuja crece
3. **Agregar Gasto**: Botón rojo en el footer → aparece burbuja roja y la principal se achica
4. **Saldo Negativo**: La burbuja se rompe y muestra un mensaje

## Animaciones

### MainBubble
- Crece/decrece con spring animation al cambiar el saldo
- Se rompe cuando el saldo es negativo

### ExpenseBubble
- Aparece con animación de escala desde 0 a 1
- Se posiciona en círculo alrededor de la burbuja principal
- Hover muestra interacción

### TransactionForm
- Aparece con fade in y backdrop blur
- Se cierra con fade out

## Estilos

### Paleta de Colores

- **Burbuja Principal**: Gradiente púrpura (`#667eea` a `#764ba2`)
- **Burbujas de Gasto**: Gradiente rojo (`#ef4444` a `#dc2626`)
- **Fondo**: Blanco/Gris claro
- **Texto**: Gris oscuro (`#1f2937`)

### Responsive

- **Mobile** (< 640px): Layout vertical, burbujas más pequeñas
- **Desktop** (> 640px): Layout optimizado, burbujas más grandes

## Extensiones Futuras

### Funcionalidades Potenciales

1. **Categorías de Gastos**: Diferentes colores por categoría
2. **Histórico**: Ver transacciones pasadas
3. **Gráficos**: Visualizar tendencias en el tiempo
4. **Metas de Ahorro**: Establecer objetivos
5. **Exportar Datos**: Descargar CSV/PDF
6. **Múltiples Cuentas**: Manejar diferentes fuentes de dinero
7. **Sincronización Cloud**: Backend para sincronizar entre dispositivos

### Mejoras Técnicas

1. **Tests**: Agregar tests unitarios y de integración
2. **PWA**: Convertir en Progressive Web App
3. **Optimización**: Code splitting y lazy loading
4. **Accesibilidad**: Mejorar soporte para screen readers
5. **i18n**: Soporte multiidioma

## Comandos Útiles

```bash
# Desarrollo
npm run dev

# Build de producción
npm run build

# Preview del build
npm run preview

# Linting
npm run lint

# Con Docker
docker-compose up
docker-compose down
```

## Troubleshooting

### El servidor no inicia

1. Verificar que el puerto 5173 esté libre
2. Eliminar `node_modules` y reinstalar: `rm -rf node_modules && npm install`
3. Verificar versión de Node (requiere 18+)

### Las animaciones no funcionan

1. Verificar que Framer Motion esté instalado: `npm list framer-motion`
2. Verificar la consola del navegador por errores

### Los datos no persisten

1. Verificar que localStorage esté habilitado en el navegador
2. Verificar que no estés en modo incógnito
3. Abrir DevTools → Application → Local Storage

## Contribuir

Este es un MVP. Para agregar funcionalidades:

1. Crear una nueva rama
2. Implementar la funcionalidad
3. Mantener el código limpio y tipado
4. Probar en mobile y desktop
5. Actualizar la documentación
