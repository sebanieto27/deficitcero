# 💰 Financial Bubble - Configuración con MySQL + Docker

## 🚀 Inicio Rápido

### 1. Levantar Base de Datos MySQL

```bash
# Levantar contenedor MySQL
docker-compose up -d mysql

# Esperar a que MySQL esté listo (20-30 segundos)
docker-compose logs -f mysql
# Esperar mensaje: "ready for connections"
```

### 2. Instalar Dependencias del Servidor

```bash
cd server
npm install
```

### 3. Iniciar Servidor Backend

```bash
# En la carpeta server/
npm run dev
```

El servidor estará corriendo en **http://localhost:3001**

### 4. Iniciar Frontend

```bash
# En la carpeta raíz del proyecto
npm run dev
```

La app estará en **http://localhost:5173**

---

## 🔐 Credenciales

### Base de Datos MySQL
- **Host:** localhost
- **Puerto:** 3306
- **Database:** financial_bubble
- **Usuario:** financial_user
- **Password:** financial_pass

### Usuario Demo
- **Email:** demo@test.com
- **Password:** test123

---

## 📁 Estructura

```
FinancialBubble/
├── server/
│   ├── index.js          # API REST con Express
│   ├── init.sql          # Schema MySQL
│   ├── package.json
│   └── .env
├── src/                  # Frontend React
├── docker-compose.yml    # MySQL container
└── README_MYSQL.md       # Este archivo
```

---

## 🛠️ Comandos Útiles

### Docker

```bash
# Ver logs de MySQL
docker-compose logs -f mysql

# Reiniciar MySQL
docker-compose restart mysql

# Detener todo
docker-compose down

# Eliminar volúmenes (borra datos)
docker-compose down -v
```

### MySQL CLI

```bash
# Conectarse a MySQL
docker exec -it financial_bubble_db mysql -ufinancial_user -pfinancial_pass financial_bubble

# Ver tablas
SHOW TABLES;

# Ver usuarios
SELECT * FROM users;

# Ver transacciones
SELECT * FROM transactions;
```

---

## 🔧 API Endpoints

### Autenticación
- **POST** `/api/auth/register` - Registro
- **POST** `/api/auth/login` - Login
- **GET** `/api/auth/me` - Usuario actual

### Transacciones
- **GET** `/api/transactions/:year/:month` - Obtener transacciones
- **POST** `/api/transactions` - Crear transacción
- **PUT** `/api/transactions/:id` - Actualizar transacción
- **DELETE** `/api/transactions/:id` - Eliminar transacción

---

## 🐛 Troubleshooting

### Error: "ECONNREFUSED"
- Verificar que MySQL esté corriendo: `docker ps`
- Esperar a que MySQL termine de inicializar

### Error: "ER_ACCESS_DENIED"
- Verificar credenciales en `server/.env`
- Reiniciar contenedor: `docker-compose restart mysql`

### Pantalla en blanco
- Verificar que el backend esté corriendo en puerto 3001
- Revisar consola del navegador por errores

### Puerto 3306 ocupado
- Cambiar puerto en `docker-compose.yml`: `"3307:3306"`
- Actualizar `DB_HOST` en `server/.env`

---

## 🎯 Características

✅ MySQL 8.0 local con Docker
✅ API REST con Express + JWT
✅ Autenticación email/password
✅ Balances mensuales por usuario
✅ Transacciones de ingresos y gastos
✅ Usuario demo pre-cargado

---

## 📦 Backup

```bash
# Exportar datos
docker exec financial_bubble_db mysqldump -ufinancial_user -pfinancial_pass financial_bubble > backup.sql

# Importar datos
docker exec -i financial_bubble_db mysql -ufinancial_user -pfinancial_pass financial_bubble < backup.sql
```

---

**¡Listo!** La app funciona 100% local sin servicios externos.
