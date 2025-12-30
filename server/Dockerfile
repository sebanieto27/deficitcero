# Dockerfile para el backend de Financial Bubble
FROM node:18-alpine

# Instalar dependencias necesarias para bcrypt
RUN apk add --no-cache python3 make g++

WORKDIR /app

# Copiar package files
COPY package*.json ./

# Instalar dependencias en el contenedor (para la arquitectura correcta)
RUN npm install --production=false

# Copiar solo los archivos necesarios (no node_modules del host)
COPY index.js ./
COPY init.sql ./
COPY .env ./

# Exponer el puerto del backend
EXPOSE 3001

# Comando para iniciar el servidor
CMD ["npm", "start"]
