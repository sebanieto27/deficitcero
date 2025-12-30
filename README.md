# 💰 Déficit Cero

**Aplicación web de gestión financiera personal con identidad argentina.**

> *"Menos verso, más números."*

## 🚀 Descripción

Déficit Cero es una aplicación moderna de control de finanzas personales que te permite visualizar ingresos, gastos y balance mensual de forma clara y directa. Con mensajes contextuales al estilo argentino y una interfaz limpia, es la herramienta perfecta para mantener tus cuentas en orden.

## ✨ Características

- 📊 **Visualización en tiempo real** del balance mensual
- 💰 **Gestión de ingresos y gastos** con categorización inteligente
- 🎯 **Mensajes contextuales** según tu situación fiscal
- 🔒 **Autenticación segura** con email/password y Google OAuth
- 📱 **Responsive design** - funciona en desktop y mobile
- 🎨 **Interfaz moderna** con diseño oscuro optimizado
- 🔗 **Compartir vista** de balance (próximamente)

## 🛠️ Stack Tecnológico

### Frontend
- **React 18** con TypeScript
- **Vite** - Build tool ultrarrápido
- **React Router** - Navegación
- **Framer Motion** - Animaciones fluidas
- **Zustand** - State management

### Backend
- **Node.js** + Express
- **MySQL** - Base de datos
- **JWT** - Autenticación
- **Google OAuth 2.0**

### DevOps
- **Docker** + Docker Compose
- **Vite HMR** para desarrollo

## 📋 Requisitos Previos

- Node.js 18+
- MySQL 8+
- Docker (opcional, recomendado)

## 🚀 Instalación y Configuración

### Opción 1: Con Docker (Recomendado)

```bash
# Clonar repositorio
git clone https://github.com/tu-usuario/FinancialBubble.git
cd FinancialBubble

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus credenciales

# Iniciar con Docker
./start-docker.sh
```

La aplicación estará disponible en:
- Frontend: http://localhost:5173
- Backend: http://localhost:3001

### Opción 2: Instalación Manual

```bash
# Instalar dependencias del frontend
npm install

# Instalar dependencias del backend
cd server
npm install

# Configurar base de datos
mysql -u root -p < server/init.sql

# Iniciar backend
cd server
npm run dev

# Iniciar frontend (en otra terminal)
npm run dev
```

## ⚙️ Configuración

### Variables de Entorno

Crear archivo `.env` en la raíz:

```env
VITE_API_URL=http://localhost:3001
```

Crear archivo `.env` en `/server`:

```env
PORT=3001
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=financial_bubble
JWT_SECRET=tu_secret_aqui

# Google OAuth (opcional)
GOOGLE_CLIENT_ID=tu_client_id
GOOGLE_CLIENT_SECRET=tu_client_secret
GOOGLE_CALLBACK_URL=http://localhost:3001/api/auth/google/callback
FRONTEND_URL=http://localhost:5173
```

## 📖 Documentación

La documentación completa está disponible en la carpeta [`/docs`](./docs/):

- [Guía de Desarrollo](./docs/DEVELOPMENT.md)
- [Configuración Docker](./docs/DOCKER.md)
- [Autenticación](./docs/AUTH.md)
- [Google OAuth Setup](./docs/GOOGLE_OAUTH_SETUP.md)
- [Troubleshooting](./docs/TROUBLESHOOTING.md)

## 🎨 Diseño UX/UI

La aplicación sigue principios de diseño modernos:
- Fondos oscuros optimizados para uso diurno y nocturno
- Sistema de colores inteligente para gastos (gris → amarillo → naranja → rojo)
- Mensajes contextuales con identidad argentina
- Microanimaciones sutiles y transiciones fluidas

## 🔐 Seguridad

- Autenticación JWT con tokens seguros
- Contraseñas hasheadas con bcrypt
- Validación de datos en frontend y backend
- Sanitización de inputs
- Protección contra XSS y SQL injection

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add: AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👤 Autor

Desarrollado con ❤️ en Argentina

---

**Déficit Cero** - Tus cuentas, sin relato.
