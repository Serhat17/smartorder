# 🍕 SmartOrder - Restaurant Ordering System

A modern, full-stack restaurant ordering system with QR code menu access, real-time order tracking, and staff dashboards.

## 🎯 Features

### Customer Features
- **QR Code Menu Access** - Scan table QR code to view menu
- **Digital Menu** - Browse menu by categories (Pizza, Pasta, Salads, Drinks, etc.)
- **Shopping Cart** - Add/remove items, adjust quantities
- **Order Placement** - Submit orders with special instructions
- **Real-time Updates** - Get notified when order status changes

### Waiter Dashboard
- **Order Management** - View all active orders by status
- **Table Overview** - Monitor all restaurant tables
- **Order Statistics** - View popular items and trends
- **Real-time Notifications** - Instant alerts for new orders and status changes

### Kitchen Dashboard
- **Order Queue** - See all incoming orders in chronological order
- **Status Management** - Update order status (Confirmed → In Progress → Ready in 10 min → Ready → Completed)
- **Real-time Updates** - Automatic refresh when new orders arrive
- **Priority Indicators** - Visual alerts for pending orders

## 🏗️ Architecture

### Backend (Spring Boot)
- **Framework**: Spring Boot 3.2.0
- **Database**: PostgreSQL
- **Security**: JWT-based authentication
- **API**: RESTful endpoints

### Frontend (Angular)
- **Framework**: Angular 17
- **State Management**: RxJS
- **Styling**: Custom CSS with responsive design
- **Real-time**: Socket.IO client

### Notification Service (Node.js)
- **Framework**: Express.js
- **WebSockets**: Socket.IO
- **Purpose**: Real-time order notifications

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose
- Java 17+ (for local development)
- Node.js 18+ (for local development)
- Maven 3.9+ (for local development)

### Run with Docker Compose (Recommended)

```bash
# Clone the repository
git clone <repository-url>
cd SmartOrder

# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

**Access the application:**
- Frontend: http://localhost:4200
- Backend API: http://localhost:8080/api
- Notification Service: http://localhost:3000

### Run Locally (Development)

#### 1. Start PostgreSQL
```bash
docker run -d \
  --name smartorder-postgres \
  -e POSTGRES_DB=smartorder \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -p 5432:5432 \
  postgres:15-alpine
```

#### 2. Start Backend
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

#### 3. Start Notification Service
```bash
cd notification-service
npm install
npm start
```

#### 4. Start Frontend
```bash
cd frontend
npm install
npm start
```

## 👥 Demo Credentials

### Staff Login
- **Waiter**: `waiter` / `waiter123`
- **Kitchen**: `kitchen` / `kitchen123`
- **Admin**: `admin` / `admin123`

### Customer Access
Customers don't need login - they access the menu via QR code:
- Navigate to: `http://localhost:4200/menu/{qrCode}`
- Example: `http://localhost:4200/menu/table-01-qr-code`

## 📱 QR Code Access

Each table has a unique QR code that links to the menu. The QR codes are generated automatically when tables are created.

### Example QR Code URLs
After starting the application, tables are auto-created with QR codes. You can:

1. **Get table QR codes** via API:
   ```bash
   curl http://localhost:8080/api/tables
   ```

2. **Access menu directly**:
   - Visit `http://localhost:4200/menu` (general menu)
   - Or scan QR code to access table-specific menu

### Generate QR Code Image
You can use any QR code generator to create a scannable code:
- URL format: `http://localhost:4200/menu/{qrCode}`
- Example: `http://localhost:4200/menu/abc123-def456-ghi789`

**Online QR Code Generators:**
- https://www.qr-code-generator.com/
- https://www.qrcode-monkey.com/

## 🗄️ Database Schema

### Main Entities
- **User** - Staff accounts (Waiter, Kitchen, Admin)
- **MenuItem** - Menu items with categories and prices
- **RestaurantTable** - Tables with QR codes
- **Order** - Customer orders
- **OrderItem** - Individual items in an order

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/login` - Staff login

### Menu
- `GET /api/menu` - Get all available menu items
- `GET /api/menu/{id}` - Get specific menu item
- `POST /api/menu` - Create menu item (Admin only)
- `PUT /api/menu/{id}` - Update menu item (Admin only)
- `DELETE /api/menu/{id}` - Delete menu item (Admin only)

### Tables
- `GET /api/tables` - Get all tables (Staff only)
- `GET /api/tables/qr/{qrCode}` - Get table by QR code
- `POST /api/tables` - Create table (Admin only)

### Orders
- `GET /api/orders` - Get all orders (Staff only)
- `GET /api/orders/active` - Get active orders (Staff only)
- `GET /api/orders/{id}` - Get specific order
- `POST /api/orders` - Create new order
- `PUT /api/orders/{id}/status` - Update order status (Staff only)
- `GET /api/orders/statistics/popular` - Get popular items (Staff only)

## 🧪 Testing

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

## 📊 Sample Data

The application automatically seeds sample data on first run:

### Menu Items
- **Pizzas**: Margherita, Pepperoni, Quattro Formaggi, Vegetariana
- **Pasta**: Carbonara, Arrabbiata, Alfredo, Lasagna
- **Salads**: Caesar, Caprese
- **Desserts**: Tiramisu, Panna Cotta
- **Drinks**: Coca Cola, Sprite, Water, Juice, Coffee

### Tables
- 10 tables (T01 - T10) with unique QR codes

## 🔄 Real-time Notifications

The system uses WebSockets for real-time updates:

### Customer Notifications
- Order confirmed
- Order in progress
- Order ready in 10 minutes
- Order ready for pickup

### Staff Notifications
- New order received (Kitchen)
- Order status updates (Waiter)

## 🛠️ Technology Stack

### Backend
- Spring Boot 3.2.0
- Spring Security (JWT)
- Spring Data JPA
- PostgreSQL
- Lombok
- JUnit 5

### Frontend
- Angular 17
- RxJS
- Socket.IO Client
- TypeScript
- Responsive CSS

### Notification Service
- Node.js
- Express.js
- Socket.IO
- Jest (testing)

### DevOps
- Docker
- Docker Compose
- Maven
- npm

## 📝 License

MIT License

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues and questions, please open an issue on GitHub.

---

**Built with ❤️ for modern restaurants**
