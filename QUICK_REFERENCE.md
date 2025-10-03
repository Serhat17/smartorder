# ⚡ SmartOrder Quick Reference

Fast reference guide for common tasks and commands.

## 🚀 Quick Start

```bash
# Start everything
./setup.sh

# Or manually
docker-compose up -d
```

## 🔗 URLs

| Service | URL | Purpose |
|---------|-----|---------|
| Customer Menu | http://localhost:4200/menu | Public menu access |
| Staff Login | http://localhost:4200/login | Staff authentication |
| Waiter Dashboard | http://localhost:4200/waiter | Order management |
| Kitchen Dashboard | http://localhost:4200/kitchen | Order preparation |
| Backend API | http://localhost:8080/api | REST API |
| Notifications | http://localhost:3000 | WebSocket service |

## 👥 Login Credentials

```
Waiter:  waiter  / waiter123
Kitchen: kitchen / kitchen123
Admin:   admin   / admin123
```

## 🐳 Docker Commands

```bash
# Start services
docker-compose up -d

# View logs
docker-compose logs -f
docker-compose logs -f backend
docker-compose logs -f frontend

# Stop services
docker-compose down

# Restart a service
docker-compose restart backend

# Rebuild and start
docker-compose up -d --build

# Clean everything
docker-compose down -v
```

## 🔌 API Endpoints

### Authentication
```bash
# Login
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"waiter","password":"waiter123"}'
```

### Menu
```bash
# Get all menu items
curl http://localhost:8080/api/menu

# Get specific item
curl http://localhost:8080/api/menu/1

# Create menu item (Admin only)
curl -X POST http://localhost:8080/api/menu \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Pizza",
    "description": "Delicious",
    "price": 14.99,
    "category": "PIZZA",
    "available": true
  }'
```

### Orders
```bash
# Get active orders (Staff only)
curl http://localhost:8080/api/orders/active \
  -H "Authorization: Bearer YOUR_TOKEN"

# Create order
curl -X POST http://localhost:8080/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "tableId": 1,
    "customerNotes": "No onions",
    "items": [
      {
        "menuItemId": 1,
        "quantity": 2,
        "specialInstructions": "Extra cheese"
      }
    ]
  }'

# Update order status (Staff only)
curl -X PUT http://localhost:8080/api/orders/1/status \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"status": "IN_PROGRESS"}'
```

### Tables
```bash
# Get all tables (Staff only)
curl http://localhost:8080/api/tables \
  -H "Authorization: Bearer YOUR_TOKEN"

# Get table by QR code
curl http://localhost:8080/api/tables/qr/abc123
```

### Statistics
```bash
# Get popular items (Staff only)
curl http://localhost:8080/api/orders/statistics/popular?days=7 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## 🗄️ Database Commands

```bash
# Connect to database
docker exec -it smartorder-db psql -U postgres -d smartorder

# Common SQL queries
SELECT * FROM users;
SELECT * FROM menu_items;
SELECT * FROM restaurant_tables;
SELECT * FROM orders ORDER BY created_at DESC LIMIT 10;
SELECT * FROM order_items WHERE order_id = 1;

# Check order counts by status
SELECT status, COUNT(*) FROM orders GROUP BY status;

# Find popular items
SELECT mi.name, COUNT(oi.id) as order_count
FROM order_items oi
JOIN menu_items mi ON oi.menu_item_id = mi.id
GROUP BY mi.name
ORDER BY order_count DESC
LIMIT 5;
```

## 🧪 Testing

```bash
# Backend tests
cd backend
mvn test

# Frontend tests
cd frontend
npm test

# Notification service tests
cd notification-service
npm test

# Run specific test
cd backend
mvn test -Dtest=MenuServiceTest
```

## 🔧 Development Commands

### Backend
```bash
cd backend

# Clean and build
mvn clean install

# Run without Docker
mvn spring-boot:run

# Skip tests
mvn clean install -DskipTests

# Run specific profile
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

### Frontend
```bash
cd frontend

# Install dependencies
npm install

# Run dev server
ng serve

# Build for production
ng build --configuration production

# Run tests
ng test

# Lint code
ng lint
```

### Notification Service
```bash
cd notification-service

# Install dependencies
npm install

# Run dev server
npm run dev

# Run production
npm start

# Run tests
npm test
```

## 📊 Order Status Flow

```
PENDING → CONFIRMED → IN_PROGRESS → READY_IN_10_MIN → READY → COMPLETED
                                                              ↓
                                                          CANCELLED
```

## 🎨 Menu Categories

- `PIZZA` - Pizza items
- `PASTA` - Pasta dishes
- `SALAD` - Salads
- `DESSERT` - Desserts
- `DRINK` - Beverages
- `APPETIZER` - Starters

## 🔐 User Roles

- `CUSTOMER` - No login required, can place orders
- `WAITER` - View orders, manage tables
- `KITCHEN` - Update order status
- `ADMIN` - Full access, manage menu

## 🚨 Troubleshooting

### Port conflicts
```bash
# Check what's using a port
lsof -i :8080
lsof -i :4200
lsof -i :3000
lsof -i :5432

# Kill process
kill -9 <PID>
```

### Clear Docker volumes
```bash
docker-compose down -v
docker volume prune
```

### Reset everything
```bash
docker-compose down -v
docker system prune -a
./setup.sh
```

### View service health
```bash
# Backend health
curl http://localhost:8080/api/actuator/health

# Notification service health
curl http://localhost:3000/health

# Database connection
docker exec smartorder-db pg_isready -U postgres
```

## 📝 Common Tasks

### Add a new menu item
1. Login as admin
2. POST to `/api/menu` with item details
3. Item appears in customer menu

### Process an order (Kitchen)
1. Login as kitchen staff
2. View order in dashboard
3. Click "Confirm Order"
4. Click "Start Preparation"
5. Click "Ready in 10 min"
6. Click "Mark as Ready"
7. Click "Complete Order"

### View order statistics (Waiter)
1. Login as waiter
2. Dashboard shows popular items
3. View active orders by status

### Customer ordering
1. Scan QR code or visit `/menu`
2. Browse and add items to cart
3. Review cart and add notes
4. Place order
5. Receive real-time status updates

## 🔄 WebSocket Events

### Client → Server
- `register` - Register client with role
- `ping` - Test connection

### Server → Client
- `registered` - Registration confirmation
- `order-update` - Order status changed
- `pong` - Ping response

## 📦 Project Structure

```
SmartOrder/
├── backend/           # Spring Boot API
├── frontend/          # Angular App
├── notification-service/  # WebSocket Service
├── docker-compose.yml
├── setup.sh
└── README.md
```

## 🎯 Key Files

| File | Purpose |
|------|---------|
| `backend/src/main/resources/application.yml` | Backend config |
| `frontend/src/environments/environment.ts` | Frontend config |
| `docker-compose.yml` | Container orchestration |
| `backend/pom.xml` | Backend dependencies |
| `frontend/package.json` | Frontend dependencies |

## 💡 Tips

- Use `docker-compose logs -f` to debug issues
- Check browser console for frontend errors
- Backend logs show SQL queries when `show-sql: true`
- WebSocket connection status shown in browser console
- JWT tokens expire after 24 hours
- Sample data auto-loads on first run

## 🆘 Getting Help

1. Check logs: `docker-compose logs -f`
2. Verify services: `docker-compose ps`
3. Review README.md and SETUP_GUIDE.md
4. Check database: `docker exec -it smartorder-db psql -U postgres -d smartorder`

---

**Quick tip**: Bookmark this page for fast reference! 🔖
