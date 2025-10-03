#!/bin/bash

echo "🍕 SmartOrder Setup Script"
echo "=========================="
echo ""

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo -e "${RED}❌ Docker is not installed. Please install Docker first.${NC}"
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo -e "${RED}❌ Docker Compose is not installed. Please install Docker Compose first.${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Docker and Docker Compose are installed${NC}"
echo ""

# Stop any existing containers
echo -e "${YELLOW}Stopping existing containers...${NC}"
docker-compose down 2>/dev/null

# Build and start services
echo -e "${YELLOW}Building and starting services...${NC}"
echo "This may take a few minutes on first run..."
echo ""

docker-compose up -d --build

# Wait for services to be ready
echo ""
echo -e "${YELLOW}Waiting for services to start...${NC}"
sleep 10

# Check service health
echo ""
echo -e "${YELLOW}Checking service health...${NC}"

# Check PostgreSQL
if docker-compose ps | grep -q "smartorder-db.*Up"; then
    echo -e "${GREEN}✓ PostgreSQL is running${NC}"
else
    echo -e "${RED}❌ PostgreSQL failed to start${NC}"
fi

# Check Backend
if docker-compose ps | grep -q "smartorder-backend.*Up"; then
    echo -e "${GREEN}✓ Backend is running${NC}"
else
    echo -e "${RED}❌ Backend failed to start${NC}"
fi

# Check Notification Service
if docker-compose ps | grep -q "smartorder-notifications.*Up"; then
    echo -e "${GREEN}✓ Notification Service is running${NC}"
else
    echo -e "${RED}❌ Notification Service failed to start${NC}"
fi

# Check Frontend
if docker-compose ps | grep -q "smartorder-frontend.*Up"; then
    echo -e "${GREEN}✓ Frontend is running${NC}"
else
    echo -e "${RED}❌ Frontend failed to start${NC}"
fi

echo ""
echo -e "${GREEN}=========================="
echo "🎉 SmartOrder is ready!"
echo "==========================${NC}"
echo ""
echo "Access the application:"
echo "  📱 Customer Menu:    http://localhost:4200/menu"
echo "  👨‍💼 Staff Login:      http://localhost:4200/login"
echo "  🔌 Backend API:      http://localhost:8080/api"
echo "  📡 Notifications:    http://localhost:3000"
echo ""
echo "Demo Credentials:"
echo "  Waiter:  waiter / waiter123"
echo "  Kitchen: kitchen / kitchen123"
echo "  Admin:   admin / admin123"
echo ""
echo "Useful commands:"
echo "  View logs:        docker-compose logs -f"
echo "  Stop services:    docker-compose down"
echo "  Restart services: docker-compose restart"
echo ""
