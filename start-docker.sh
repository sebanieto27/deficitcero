#!/bin/bash

# Script para iniciar Financial Bubble con Docker

echo "🚀 Iniciando Financial Bubble con Docker..."
echo ""

# Detener contenedores previos si existen
echo "📦 Deteniendo contenedores previos..."
docker-compose down

# Limpiar volúmenes huérfanos
echo "🧹 Limpiando volúmenes huérfanos..."
docker volume prune -f

# Construir imágenes
echo "🔨 Construyendo imágenes..."
docker-compose build

# Iniciar servicios
echo "▶️  Iniciando servicios..."
docker-compose up -d

# Esperar a que MySQL esté listo
echo "⏳ Esperando a que MySQL esté listo..."
sleep 15

# Iniciar los servicios (por si no se iniciaron automáticamente)
echo "🚀 Iniciando backend y aplicación..."
docker-compose start backend financial-bubble

# Esperar un poco para que todo esté listo
sleep 3

# Mostrar estado de los contenedores
echo ""
echo "📊 Estado de los contenedores:"
docker-compose ps

echo ""
echo "✅ Financial Bubble está corriendo!"
echo "🌐 Aplicación web: http://localhost:5173"
echo "🔧 Backend API: http://localhost:3001"
echo "🗄️  MySQL: localhost:3306"
echo ""
echo "👤 Para probar, puedes registrar un usuario:"
echo "   Email: tu-email@example.com"
echo "   Password: tu-password"
echo ""
echo "📝 Para ver logs:"
echo "   - App: docker-compose logs -f financial-bubble"
echo "   - Backend: docker-compose logs -f backend"
echo "   - MySQL: docker-compose logs -f mysql"
echo ""
echo "🛑 Para detener: ./stop-docker.sh o docker-compose down"
echo ""
