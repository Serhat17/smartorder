# 🚀 SmartOrder Setup Guide

Complete guide to set up and run the SmartOrder restaurant ordering system.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Docker Desktop** (v20.10+)
- **Docker Compose** (v2.0+)

For local development (optional):
- **Java 17+** (JDK)
- **Maven 3.9+**
- **Node.js 18+**
- **npm 9+**
- **PostgreSQL 15+**

## 🎯 Quick Start (Docker - Recommended)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd SmartOrder
```

### 2. Run Setup Script
```bash
chmod +x setup.sh
./setup.sh
```

The script will:
- Build all Docker images
- Start all services (PostgreSQL, Backend, Frontend, Notification Service)
- Initialize the database with sample data
- Check service health

### 3. Access the Application

Once setup is complete, access:
- **Customer Menu**: http://localhost:4200/menu
- **Staff Login**: http://localhost:4200/login
- **Backend API**: http://localhost:8080/api
- **API Documentation**: http://localhost:8080/api/swagger-ui.html (if enabled)

### 4. Login Credentials

**Staff Accounts:**
- Waiter: `waiter` / `waiter123`
- Kitchen: `kitchen` / `kitchen123`
- Admin: `admin` / `admin123`

**Customer Access:**
- No login required
- Access via QR code or direct URL: http://localhost:4200/menu

## 🔧 Manual Docker Setup

If you prefer manual setup:

```bash
# Build and start all services
docker-compose up -d --build

# View logs
docker-compose logs -f

# Stop all services
docker-compose down

# Stop and remove volumes (clean slate)
docker-compose down -v
```

## 💻 Local Development Setup

### Backend (Spring Boot)

1. **Start PostgreSQL**
```bash
docker run -d \
  --name smartorder-postgres \
  -e POSTGRES_DB=smartorder \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -p 5432:5432 \
  postgres:15-alpine
```

2. **Configure Backend**
```bash
cd backend
# Update src/main/resources/application.yml if needed
```

3. **Build and Run**
```bash
mvn clean install
mvn spring-boot:run
```

Backend will start on: http://localhost:8080

### Notification Service (Node.js)

```bash
cd notification-service
npm install
npm start
```

Service will start on: http://localhost:3000

### Frontend (Angular)

```bash
cd frontend
npm install
ng serve
```

Frontend will start on: http://localhost:4200

## 🧪 Running Tests

### Backend Tests
```bash
cd backend
mvn test
```

### Frontend Tests
```bash
cd frontend
npm test
```

### Notification Service Tests
```bash
cd notification-service
npm test
```

## 📊 Database Management

### Access PostgreSQL
```bash
# Using Docker
docker exec -it smartorder-db psql -U postgres -d smartorder

# Common commands
\dt          # List tables
\d users     # Describe users table
SELECT * FROM menu_items;
```

### Reset Database
```bash
docker-compose down -v
docker-compose up -d
```

## 🔍 Troubleshooting

### Port Already in Use

If you get port conflicts:

```bash
# Check what's using the port
lsof -i :8080  # Backend
lsof -i :4200  # Frontend
lsof -i :3000  # Notification Service
lsof -i :5432  # PostgreSQL

# Kill the process or change ports in docker-compose.yml
```

### Backend Not Starting

1. Check logs:
```bash
docker-compose logs backend
```

2. Verify PostgreSQL is running:
```bash
docker-compose ps
```

3. Check database connection:
```bash
docker exec smartorder-backend curl http://localhost:8080/api/actuator/health
```

### Frontend Build Errors

```bash
# Clear node_modules and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### WebSocket Connection Issues

1. Check notification service:
```bash
docker-compose logs notification-service
```

2. Test WebSocket endpoint:
```bash
curl http://localhost:3000/health
```

## 🎨 Customization

### Change Ports

Edit `docker-compose.yml`:
```yaml
services:
  frontend:
    ports:
      - "8081:80"  # Change 8081 to your preferred port
```

### Update Database Credentials

Edit `docker-compose.yml`:
```yaml
services:
  postgres:
    environment:
      POSTGRES_PASSWORD: your_secure_password
  backend:
    environment:
      DB_PASSWORD: your_secure_password
```

### Add Menu Items

1. Login as admin
2. Use API endpoint:
```bash
curl -X POST http://localhost:8080/api/menu \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Pizza",
    "description": "Delicious pizza",
    "price": 14.99,
    "category": "PIZZA",
    "available": true
  }'
```

## 📱 QR Code Setup

### Generate QR Codes for Tables

1. Get table QR codes from API:
```bash
curl http://localhost:8080/api/tables
```

2. Use a QR code generator:
   - Visit: https://www.qr-code-generator.com/
   - Enter URL: `http://your-domain.com/menu/{qrCode}`
   - Download and print QR codes

3. Place QR codes on restaurant tables

### Test QR Code Flow

1. Get a table's QR code from the database
2. Visit: `http://localhost:4200/menu/{qrCode}`
3. Menu should load with table information

## 🚀 Production Deployment

### Environment Variables

Create `.env` file:
```env
# Backend
DB_HOST=your-db-host
DB_PASSWORD=secure-password
JWT_SECRET=your-256-bit-secret-key

# Frontend
API_URL=https://api.yourdomain.com
WS_URL=https://ws.yourdomain.com
```

### Security Checklist

- [ ] Change default passwords
- [ ] Use strong JWT secret (256+ bits)
- [ ] Enable HTTPS
- [ ] Configure CORS properly
- [ ] Set up database backups
- [ ] Enable rate limiting
- [ ] Configure firewall rules
- [ ] Set up monitoring and logging

### Docker Production Build

```bash
# Build for production
docker-compose -f docker-compose.prod.yml up -d

# Use environment-specific configs
docker-compose --env-file .env.production up -d
```

## 📚 Additional Resources

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Angular Documentation](https://angular.io/docs)
- [Socket.IO Documentation](https://socket.io/docs/)
- [Docker Documentation](https://docs.docker.com/)

## 🆘 Getting Help

If you encounter issues:

1. Check the logs: `docker-compose logs -f`
2. Verify all services are running: `docker-compose ps`
3. Review this guide's troubleshooting section
4. Open an issue on GitHub

## 📝 Next Steps

After successful setup:

1. ✅ Test customer ordering flow
2. ✅ Test waiter dashboard
3. ✅ Test kitchen dashboard
4. ✅ Verify real-time notifications
5. ✅ Generate and test QR codes
6. ✅ Customize menu items
7. ✅ Configure for your restaurant

---

**Happy ordering! 🍕**
