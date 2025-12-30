# Financial Bubble - Guía Docker

Esta guía te ayudará a ejecutar Financial Bubble completamente en Docker.

## Prerrequisitos

- Docker Desktop instalado y corriendo
- Git (para clonar el repositorio)

## Inicio Rápido

### 1. Iniciar la aplicación

```bash
./start-docker.sh
```

Este script hará lo siguiente:
- Detendrá cualquier contenedor previo
- Limpiará volúmenes huérfanos
- Construirá las imágenes necesarias
- Iniciará MySQL y la aplicación
- Mostrará el estado de los contenedores

### 2. Acceder a la aplicación

Una vez que los contenedores estén corriendo:

- **Aplicación web**: http://localhost:5173
- **Backend API**: http://localhost:3001
- **MySQL**: localhost:3306
  - Usuario root: `root` / `root123`
  - Usuario app: `financial_user` / `financial_pass`
  - Base de datos: `financial_bubble`

### 3. Crear un usuario

La primera vez que uses la aplicación, necesitas registrarte:

1. Abre http://localhost:5173 en tu navegador
2. Haz clic en "Registrarse"
3. Ingresa tu email y contraseña
4. ¡Empieza a usar la aplicación!

### 3. Detener la aplicación

```bash
./stop-docker.sh
```

O manualmente:

```bash
docker-compose down
```

## Comandos Útiles

### Ver logs del backend

```bash
docker-compose logs -f backend
```

### Ver logs de la aplicación

```bash
docker-compose logs -f financial-bubble
```

### Ver logs de MySQL

```bash
docker-compose logs -f mysql
```

### Ver estado de los contenedores

```bash
docker-compose ps
```

### Reiniciar la aplicación

```bash
docker-compose restart financial-bubble
```

### Reconstruir la imagen

Si haces cambios en el código:

```bash
docker-compose build financial-bubble
docker-compose restart financial-bubble
```

### Limpiar todo (incluyendo volúmenes)

⚠️ Esto eliminará todos los datos de la base de datos:

```bash
docker-compose down -v
```

## Estructura de Servicios

### MySQL (financial_bubble_db)
- Puerto: 3306
- Volumen persistente: `mysql_data`
- Script de inicialización: `./server/init.sql`

### Backend API (financial_bubble_backend)
- Puerto: 3001
- Framework: Express.js
- Autenticación: JWT
- Conexión a MySQL

### Aplicación (financial_bubble_app)
- Puerto: 5173
- Framework: React + Vite
- Hot reload activado
- Volumen sincronizado con el código local

## Solución de Problemas

### La aplicación no inicia

1. Verificar que Docker Desktop esté corriendo
2. Verificar que los puertos 3306 y 5173 no estén ocupados:
   ```bash
   lsof -i :3306
   lsof -i :5173
   ```
3. Reiniciar los contenedores:
   ```bash
   ./stop-docker.sh
   ./start-docker.sh
   ```

### Cambios en el código no se reflejan

1. Verificar que el volumen esté montado correctamente:
   ```bash
   docker-compose ps
   ```
2. Reiniciar el contenedor:
   ```bash
   docker-compose restart financial-bubble
   ```

### Error de conexión a MySQL

1. Verificar que MySQL esté saludable:
   ```bash
   docker-compose ps
   ```
2. Ver los logs de MySQL:
   ```bash
   docker-compose logs mysql
   ```
3. Esperar a que MySQL esté completamente iniciado (puede tomar 10-15 segundos)

### Limpiar y empezar de cero

```bash
./stop-docker.sh
docker-compose down -v
docker volume prune -f
./start-docker.sh
```

## Variables de Entorno

Las variables están configuradas en `docker-compose.yml`:

- `MYSQL_ROOT_PASSWORD`: root123
- `MYSQL_DATABASE`: financial_bubble
- `MYSQL_USER`: financial_user
- `MYSQL_PASSWORD`: financial_pass
- `NODE_ENV`: development

## Notas

- Los cambios en el código se reflejan automáticamente gracias al hot reload de Vite
- Los datos de MySQL se persisten en un volumen Docker
- El script `init.sql` solo se ejecuta en la primera inicialización de la base de datos
