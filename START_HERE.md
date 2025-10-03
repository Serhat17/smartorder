# 🚀 SmartOrder - START HERE

Welcome to **SmartOrder**, your complete restaurant ordering system!

## ⚡ Quick Start (3 Steps)

### 1️⃣ Start the Application
```bash
cd SmartOrder
./setup.sh
```

### 2️⃣ Open Your Browser
- **Customer Menu**: http://localhost:4200/menu
- **Staff Login**: http://localhost:4200/login

### 3️⃣ Login (Staff)
- **Waiter**: `waiter` / `waiter123`
- **Kitchen**: `kitchen` / `kitchen123`
- **Admin**: `admin` / `admin123`

---

## 📚 Documentation Guide

### 🎯 New to the Project?
**Start with these files in order:**

1. **README.md** (5 min read)
   - Project overview
   - Features list
   - Quick start guide
   - Basic usage

2. **SETUP_GUIDE.md** (10 min read)
   - Detailed setup instructions
   - Troubleshooting
   - Development setup
   - Production deployment

3. **QUICK_REFERENCE.md** (Reference)
   - Common commands
   - API endpoints
   - Database queries
   - Docker commands

### 🏗️ Understanding the System?

4. **ARCHITECTURE.md** (15 min read)
   - System architecture diagrams
   - Data flow
   - Component relationships
   - Technology stack

5. **PROJECT_STRUCTURE.md** (10 min read)
   - File organization
   - Directory structure
   - Code organization
   - Dependencies

### 📊 Project Overview?

6. **PROJECT_SUMMARY.md** (8 min read)
   - Complete deliverables
   - Features implemented
   - Statistics
   - Success criteria

7. **COMPLETION_CHECKLIST.md** (5 min read)
   - All requirements met
   - Quality checks
   - Final status

---

## 🎯 What Do You Want to Do?

### 👨‍💻 I want to develop/modify the code
→ Read: **SETUP_GUIDE.md** → **PROJECT_STRUCTURE.md**
```bash
# Backend development
cd backend
mvn spring-boot:run

# Frontend development
cd frontend
npm install && ng serve

# Notification service
cd notification-service
npm install && npm start
```

### 🐳 I want to deploy with Docker
→ Read: **README.md** → **SETUP_GUIDE.md**
```bash
./setup.sh
# or
docker-compose up -d
```

### 🧪 I want to run tests
→ Read: **QUICK_REFERENCE.md** (Testing section)
```bash
# Backend tests
cd backend && mvn test

# Frontend tests
cd frontend && npm test

# Notification service tests
cd notification-service && npm test
```

### 🔌 I want to use the API
→ Read: **QUICK_REFERENCE.md** (API Endpoints section)
```bash
# Example: Get menu items
curl http://localhost:8080/api/menu

# Example: Login
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"waiter","password":"waiter123"}'
```

### 🗄️ I want to access the database
→ Read: **QUICK_REFERENCE.md** (Database Commands section)
```bash
docker exec -it smartorder-db psql -U postgres -d smartorder
```

### 🏗️ I want to understand the architecture
→ Read: **ARCHITECTURE.md**
- System overview diagrams
- Data flow diagrams
- Component architecture
- Security architecture

### 📱 I want to test as a customer
→ Open: http://localhost:4200/menu
1. Browse the menu
2. Add items to cart
3. Place an order
4. Watch for real-time updates

### 👨‍💼 I want to test as staff
→ Open: http://localhost:4200/login
1. Login with demo credentials
2. **Waiter**: View orders, see statistics
3. **Kitchen**: Manage order queue, update status

### 🔧 I'm having issues
→ Read: **SETUP_GUIDE.md** (Troubleshooting section)
```bash
# Check logs
docker-compose logs -f

# Check service status
docker-compose ps

# Restart services
docker-compose restart
```

---

## 📁 Project Structure Overview

```
SmartOrder/
│
├── 📖 Documentation (Start Here!)
│   ├── START_HERE.md ⭐ (You are here)
│   ├── README.md (Main documentation)
│   ├── SETUP_GUIDE.md (Setup instructions)
│   ├── QUICK_REFERENCE.md (Commands & API)
│   ├── ARCHITECTURE.md (System design)
│   ├── PROJECT_STRUCTURE.md (File organization)
│   ├── PROJECT_SUMMARY.md (Overview)
│   └── COMPLETION_CHECKLIST.md (Status)
│
├── 🔧 Backend (Spring Boot)
│   ├── src/main/java/com/smartorder/
│   │   ├── controller/ (REST endpoints)
│   │   ├── service/ (Business logic)
│   │   ├── repository/ (Data access)
│   │   ├── model/ (Entities)
│   │   ├── security/ (JWT & Auth)
│   │   └── dto/ (Data transfer objects)
│   ├── src/main/resources/
│   │   └── application.yml (Configuration)
│   └── pom.xml (Dependencies)
│
├── 🎨 Frontend (Angular)
│   ├── src/app/
│   │   ├── components/ (UI components)
│   │   ├── services/ (API & WebSocket)
│   │   └── models/ (TypeScript interfaces)
│   └── package.json (Dependencies)
│
├── 📡 Notification Service (Node.js)
│   ├── server.js (WebSocket server)
│   └── package.json (Dependencies)
│
├── 🐳 Docker
│   ├── docker-compose.yml (Orchestration)
│   ├── setup.sh (Quick setup)
│   └── */Dockerfile (Service images)
│
└── 🧪 Tests
    ├── backend/src/test/ (JUnit tests)
    ├── frontend/src/**/*.spec.ts (Jasmine tests)
    └── notification-service/test/ (Jest tests)
```

---

## 🎯 Common Tasks

### Start Everything
```bash
./setup.sh
```

### Stop Everything
```bash
docker-compose down
```

### View Logs
```bash
docker-compose logs -f
```

### Reset Database
```bash
docker-compose down -v
docker-compose up -d
```

### Access Services
- Frontend: http://localhost:4200
- Backend: http://localhost:8080/api
- Notifications: http://localhost:3000
- Database: localhost:5432

---

## 🎓 Learning Path

### Beginner
1. Run the application (`./setup.sh`)
2. Test as customer (browse menu, place order)
3. Test as staff (login, manage orders)
4. Read README.md

### Intermediate
1. Read ARCHITECTURE.md
2. Explore the code structure
3. Run tests
4. Modify menu items via API

### Advanced
1. Read PROJECT_STRUCTURE.md
2. Modify backend code
3. Add new features
4. Deploy to production

---

## 💡 Tips

- 🔖 **Bookmark this page** for quick reference
- 📝 **Check logs** if something doesn't work: `docker-compose logs -f`
- 🔄 **Restart services** if needed: `docker-compose restart`
- 🗄️ **Reset database** for fresh start: `docker-compose down -v`
- 📚 **Read docs** in order for best understanding
- 🧪 **Run tests** before making changes

---

## 🆘 Need Help?

### Quick Fixes
1. **Port already in use?**
   ```bash
   lsof -i :8080  # Check what's using the port
   ```

2. **Services not starting?**
   ```bash
   docker-compose down
   docker-compose up -d --build
   ```

3. **Database issues?**
   ```bash
   docker-compose down -v  # Remove volumes
   docker-compose up -d
   ```

### Documentation
- General issues → **SETUP_GUIDE.md** (Troubleshooting)
- Commands → **QUICK_REFERENCE.md**
- Architecture questions → **ARCHITECTURE.md**

---

## 🎉 You're Ready!

Everything you need is here. Choose your path:

- 🚀 **Just want to run it?** → `./setup.sh`
- 📖 **Want to learn?** → Read **README.md**
- 👨‍💻 **Want to develop?** → Read **SETUP_GUIDE.md**
- 🏗️ **Want to understand?** → Read **ARCHITECTURE.md**

---

## 📊 Project Stats

- **Total Files**: ~85 files
- **Lines of Code**: ~8,500 lines
- **Technologies**: 10+ technologies
- **Documentation**: 8 comprehensive guides
- **Tests**: Unit tests included
- **Deployment**: Docker-ready

---

## ✨ Features at a Glance

✅ QR Code Menu Access  
✅ Real-time Order Tracking  
✅ Staff Dashboards (Waiter & Kitchen)  
✅ Shopping Cart  
✅ Order Management  
✅ JWT Authentication  
✅ WebSocket Notifications  
✅ Responsive Design  
✅ Docker Deployment  
✅ Complete Documentation  

---

**Happy coding! 🍕**

*For questions or issues, check the documentation or review the code comments.*
