# 📁 SmartOrder Project Structure

Complete overview of the SmartOrder project architecture and file organization.

## 🏗️ High-Level Architecture

```
SmartOrder/
├── backend/              # Spring Boot REST API
├── frontend/             # Angular Web Application
├── notification-service/ # Node.js WebSocket Service
├── docker-compose.yml    # Docker orchestration
├── setup.sh             # Quick setup script
└── README.md            # Main documentation
```

## 🔧 Backend (Spring Boot)

```
backend/
├── src/
│   ├── main/
│   │   ├── java/com/smartorder/
│   │   │   ├── SmartOrderApplication.java          # Main application
│   │   │   ├── config/
│   │   │   │   └── AppConfig.java                  # Application configuration
│   │   │   ├── controller/
│   │   │   │   ├── AuthController.java             # Authentication endpoints
│   │   │   │   ├── MenuController.java             # Menu CRUD operations
│   │   │   │   ├── OrderController.java            # Order management
│   │   │   │   └── TableController.java            # Table management
│   │   │   ├── dto/
│   │   │   │   ├── LoginRequest.java               # Login payload
│   │   │   │   ├── LoginResponse.java              # JWT response
│   │   │   │   ├── OrderRequest.java               # Order creation payload
│   │   │   │   └── OrderStatusUpdate.java          # Status update payload
│   │   │   ├── model/
│   │   │   │   ├── User.java                       # User entity (staff)
│   │   │   │   ├── MenuItem.java                   # Menu item entity
│   │   │   │   ├── RestaurantTable.java            # Table entity
│   │   │   │   ├── Order.java                      # Order entity
│   │   │   │   └── OrderItem.java                  # Order item entity
│   │   │   ├── repository/
│   │   │   │   ├── UserRepository.java             # User data access
│   │   │   │   ├── MenuItemRepository.java         # Menu data access
│   │   │   │   ├── RestaurantTableRepository.java  # Table data access
│   │   │   │   ├── OrderRepository.java            # Order data access
│   │   │   │   └── OrderItemRepository.java        # Order item data access
│   │   │   ├── security/
│   │   │   │   ├── JwtUtil.java                    # JWT token utilities
│   │   │   │   ├── JwtRequestFilter.java           # JWT authentication filter
│   │   │   │   ├── SecurityConfig.java             # Security configuration
│   │   │   │   └── UserDetailsServiceImpl.java     # User details service
│   │   │   └── service/
│   │   │       ├── MenuService.java                # Menu business logic
│   │   │       ├── TableService.java               # Table business logic
│   │   │       ├── OrderService.java               # Order business logic
│   │   │       └── DataInitializationService.java  # Sample data seeding
│   │   └── resources/
│   │       └── application.yml                     # Application configuration
│   └── test/
│       ├── java/com/smartorder/
│       │   ├── controller/
│       │   │   └── MenuControllerTest.java         # Controller tests
│       │   └── service/
│       │       └── MenuServiceTest.java            # Service tests
│       └── resources/
│           └── application-test.yml                # Test configuration
├── pom.xml                                         # Maven dependencies
└── Dockerfile                                      # Docker build config
```

### Key Backend Features
- **JWT Authentication** - Secure staff login
- **RESTful API** - Clean endpoint design
- **JPA/Hibernate** - Database ORM
- **PostgreSQL** - Relational database
- **Data Seeding** - Auto-populate sample data
- **Unit Tests** - JUnit & Mockito

## 🎨 Frontend (Angular)

```
frontend/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── customer-menu/
│   │   │   │   ├── customer-menu.component.ts      # Customer menu logic
│   │   │   │   ├── customer-menu.component.html    # Menu template
│   │   │   │   └── customer-menu.component.css     # Menu styles
│   │   │   ├── cart/
│   │   │   │   ├── cart.component.ts               # Shopping cart logic
│   │   │   │   ├── cart.component.html             # Cart template
│   │   │   │   └── cart.component.css              # Cart styles
│   │   │   ├── waiter-dashboard/
│   │   │   │   ├── waiter-dashboard.component.ts   # Waiter dashboard logic
│   │   │   │   ├── waiter-dashboard.component.html # Dashboard template
│   │   │   │   └── waiter-dashboard.component.css  # Dashboard styles
│   │   │   ├── kitchen-dashboard/
│   │   │   │   ├── kitchen-dashboard.component.ts  # Kitchen dashboard logic
│   │   │   │   ├── kitchen-dashboard.component.html# Kitchen template
│   │   │   │   └── kitchen-dashboard.component.css # Kitchen styles
│   │   │   └── login/
│   │   │       ├── login.component.ts              # Login logic
│   │   │       ├── login.component.html            # Login template
│   │   │       └── login.component.css             # Login styles
│   │   ├── models/
│   │   │   ├── menu-item.model.ts                  # Menu item interface
│   │   │   ├── order.model.ts                      # Order interfaces
│   │   │   └── auth.model.ts                       # Auth interfaces
│   │   ├── services/
│   │   │   ├── api.service.ts                      # HTTP API service
│   │   │   ├── api.service.spec.ts                 # API service tests
│   │   │   ├── cart.service.ts                     # Cart state management
│   │   │   ├── cart.service.spec.ts                # Cart service tests
│   │   │   └── websocket.service.ts                # WebSocket client
│   │   ├── app.component.ts                        # Root component
│   │   ├── app.module.ts                           # App module
│   │   └── app-routing.module.ts                   # Route configuration
│   ├── environments/
│   │   ├── environment.ts                          # Dev environment
│   │   └── environment.prod.ts                     # Prod environment
│   ├── index.html                                  # HTML entry point
│   ├── main.ts                                     # Angular bootstrap
│   └── styles.css                                  # Global styles
├── angular.json                                    # Angular CLI config
├── package.json                                    # npm dependencies
├── tsconfig.json                                   # TypeScript config
├── karma.conf.js                                   # Test runner config
├── nginx.conf                                      # Nginx configuration
└── Dockerfile                                      # Docker build config
```

### Key Frontend Features
- **Responsive Design** - Mobile-friendly UI
- **Real-time Updates** - WebSocket integration
- **State Management** - RxJS observables
- **Role-based Views** - Customer, Waiter, Kitchen
- **Shopping Cart** - Add/remove items, quantities
- **Unit Tests** - Jasmine & Karma

## 📡 Notification Service (Node.js)

```
notification-service/
├── server.js                   # Main WebSocket server
├── test/
│   └── server.test.js         # Service tests
├── package.json               # npm dependencies
├── .env                       # Environment variables
└── Dockerfile                 # Docker build config
```

### Key Features
- **WebSocket Server** - Socket.IO implementation
- **Real-time Notifications** - Instant order updates
- **Role-based Rooms** - Customer, Waiter, Kitchen channels
- **REST Endpoint** - Notification trigger API
- **Connection Management** - Client tracking

## 🐳 Docker Configuration

```
SmartOrder/
├── docker-compose.yml         # Multi-container orchestration
├── backend/Dockerfile         # Backend image
├── frontend/Dockerfile        # Frontend image
└── notification-service/Dockerfile  # Notification image
```

### Services
1. **postgres** - PostgreSQL 15 database
2. **backend** - Spring Boot API (port 8080)
3. **notification-service** - WebSocket server (port 3000)
4. **frontend** - Angular app with Nginx (port 4200)

## 📊 Database Schema

### Tables
- **users** - Staff accounts (id, username, password, role, active)
- **menu_items** - Menu items (id, name, description, price, category, available)
- **restaurant_tables** - Tables (id, table_number, capacity, status, qr_code)
- **orders** - Orders (id, table_id, status, total_amount, created_at, updated_at)
- **order_items** - Order items (id, order_id, menu_item_id, quantity, price_at_order)

### Relationships
- Order → RestaurantTable (Many-to-One)
- Order → OrderItem (One-to-Many)
- OrderItem → MenuItem (Many-to-One)
- Order → User (Many-to-One, waiter)

## 🔐 Security

### Authentication Flow
1. Staff logs in with username/password
2. Backend validates credentials
3. JWT token generated and returned
4. Token stored in localStorage
5. Token sent in Authorization header for protected endpoints

### Protected Endpoints
- `/api/orders/**` - Requires authentication
- `/api/tables/**` - Requires WAITER or ADMIN role
- `/api/menu` (POST/PUT/DELETE) - Requires ADMIN role

### Public Endpoints
- `/api/auth/login` - Login
- `/api/menu` (GET) - View menu
- `/api/tables/qr/{qrCode}` - Get table by QR code
- `/api/orders` (POST) - Create order (customer)

## 🚀 Data Flow

### Customer Order Flow
1. Customer scans QR code → Opens menu
2. Browses menu, adds items to cart
3. Submits order → POST /api/orders
4. Backend saves order → Notifies kitchen via WebSocket
5. Kitchen receives notification → Updates status
6. Status update → Notifies customer & waiter
7. Customer receives real-time updates

### Staff Workflow
1. Staff logs in → Receives JWT token
2. Waiter views active orders → GET /api/orders/active
3. Kitchen updates order status → PUT /api/orders/{id}/status
4. Backend sends WebSocket notification
5. All connected clients receive update

## 📦 Dependencies

### Backend (Maven)
- Spring Boot 3.2.0
- Spring Security
- Spring Data JPA
- PostgreSQL Driver
- JWT (jjwt 0.12.3)
- Lombok

### Frontend (npm)
- Angular 17
- RxJS 7.8
- Socket.IO Client 4.6
- TypeScript 5.2

### Notification Service (npm)
- Express 4.18
- Socket.IO 4.6
- CORS 2.8
- Jest 29.7 (testing)

## 🧪 Testing

### Backend Tests
- **Unit Tests**: Service layer with Mockito
- **Integration Tests**: Controller tests with MockMvc
- **Test Database**: H2 in-memory database

### Frontend Tests
- **Unit Tests**: Component and service tests
- **Test Framework**: Jasmine + Karma
- **HTTP Mocking**: HttpClientTestingModule

### Notification Service Tests
- **Unit Tests**: Server functionality
- **Test Framework**: Jest
- **WebSocket Testing**: Socket.IO client

## 📝 Configuration Files

- **application.yml** - Backend configuration
- **environment.ts** - Frontend environment
- **docker-compose.yml** - Container orchestration
- **pom.xml** - Maven dependencies
- **package.json** - npm dependencies (x2)
- **angular.json** - Angular CLI config
- **tsconfig.json** - TypeScript config

## 🎯 Key Features Summary

✅ QR Code menu access
✅ Digital ordering system
✅ Real-time notifications
✅ Staff dashboards (Waiter, Kitchen)
✅ Order status tracking
✅ JWT authentication
✅ RESTful API
✅ WebSocket integration
✅ Responsive design
✅ Docker deployment
✅ Unit tests
✅ Sample data seeding

---

**Total Files**: ~80+ files
**Lines of Code**: ~8,000+ lines
**Technologies**: Spring Boot, Angular, Node.js, PostgreSQL, Docker
