# 🏛️ SmartOrder System Architecture

## 📐 System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         SMARTORDER SYSTEM                        │
└─────────────────────────────────────────────────────────────────┘

┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│   Customer   │    │    Waiter    │    │   Kitchen    │
│   (Mobile)   │    │  (Dashboard) │    │ (Dashboard)  │
└──────┬───────┘    └──────┬───────┘    └──────┬───────┘
       │                   │                    │
       │    QR Code Scan   │                    │
       └───────────────────┴────────────────────┘
                           │
                    ┌──────▼──────┐
                    │   Angular   │
                    │  Frontend   │
                    │  (Port 4200)│
                    └──────┬──────┘
                           │
         ┌─────────────────┼─────────────────┐
         │                 │                 │
    ┌────▼────┐      ┌─────▼─────┐    ┌─────▼─────┐
    │  HTTP   │      │ WebSocket │    │   REST    │
    │  API    │      │  (Socket  │    │   API     │
    │         │      │    .IO)   │    │           │
    └────┬────┘      └─────┬─────┘    └─────┬─────┘
         │                 │                 │
    ┌────▼─────────────────▼─────────────────▼────┐
    │         Spring Boot Backend                  │
    │              (Port 8080)                     │
    │  ┌──────────────────────────────────────┐   │
    │  │  Controllers │ Services │ Security   │   │
    │  └──────────────────────────────────────┘   │
    └────────────────────┬─────────────────────────┘
                         │
                    ┌────▼────┐
                    │PostgreSQL│
                    │Database │
                    │(Port 5432)│
                    └──────────┘

    ┌─────────────────────────────────────────┐
    │   Node.js Notification Service          │
    │         (Port 3000)                     │
    │  ┌────────────────────────────────┐    │
    │  │  WebSocket Server (Socket.IO)  │    │
    │  │  Real-time Notifications       │    │
    │  └────────────────────────────────┘    │
    └─────────────────────────────────────────┘
```

## 🔄 Data Flow Diagrams

### Customer Order Flow

```
Customer                Frontend              Backend              Database         Notification
   │                       │                     │                     │                  │
   │  1. Scan QR Code      │                     │                     │                  │
   ├──────────────────────>│                     │                     │                  │
   │                       │  2. GET /tables/qr  │                     │                  │
   │                       ├────────────────────>│                     │                  │
   │                       │                     │  3. Query Table     │                  │
   │                       │                     ├────────────────────>│                  │
   │                       │                     │<────────────────────┤                  │
   │                       │<────────────────────┤                     │                  │
   │  4. Display Menu      │                     │                     │                  │
   │<──────────────────────┤                     │                     │                  │
   │                       │                     │                     │                  │
   │  5. Add to Cart       │                     │                     │                  │
   ├──────────────────────>│                     │                     │                  │
   │                       │                     │                     │                  │
   │  6. Place Order       │                     │                     │                  │
   ├──────────────────────>│  7. POST /orders    │                     │                  │
   │                       ├────────────────────>│                     │                  │
   │                       │                     │  8. Save Order      │                  │
   │                       │                     ├────────────────────>│                  │
   │                       │                     │<────────────────────┤                  │
   │                       │                     │  9. Notify Kitchen  │                  │
   │                       │                     ├─────────────────────────────────────>│
   │                       │<────────────────────┤                     │                  │
   │  10. Order Confirmed  │                     │                     │                  │
   │<──────────────────────┤                     │                     │                  │
   │                       │                     │                     │                  │
```

### Kitchen Status Update Flow

```
Kitchen                Frontend              Backend              Notification         Customer
   │                       │                     │                     │                  │
   │  1. View Orders       │                     │                     │                  │
   ├──────────────────────>│  2. GET /orders     │                     │                  │
   │                       ├────────────────────>│                     │                  │
   │                       │<────────────────────┤                     │                  │
   │  3. Display Orders    │                     │                     │                  │
   │<──────────────────────┤                     │                     │                  │
   │                       │                     │                     │                  │
   │  4. Update Status     │                     │                     │                  │
   ├──────────────────────>│  5. PUT /orders/1   │                     │                  │
   │                       ├────────────────────>│                     │                  │
   │                       │                     │  6. Update DB       │                  │
   │                       │                     ├────────────────────>│                  │
   │                       │                     │  7. Send Notification│                 │
   │                       │                     ├─────────────────────>│                 │
   │                       │                     │                     │  8. Push Update  │
   │                       │                     │                     ├─────────────────>│
   │                       │<────────────────────┤                     │                  │
   │  9. Status Updated    │                     │                     │                  │
   │<──────────────────────┤                     │                     │                  │
```

## 🗄️ Database Schema

```
┌─────────────────┐
│     USERS       │
├─────────────────┤
│ id (PK)         │
│ username        │
│ password        │
│ role            │
│ active          │
└─────────────────┘

┌─────────────────┐         ┌─────────────────┐
│   MENU_ITEMS    │         │ RESTAURANT_     │
├─────────────────┤         │    TABLES       │
│ id (PK)         │         ├─────────────────┤
│ name            │         │ id (PK)         │
│ description     │         │ table_number    │
│ price           │         │ capacity        │
│ category        │         │ status          │
│ image_url       │         │ qr_code         │
│ available       │         └────────┬────────┘
└────────┬────────┘                  │
         │                           │
         │                           │
         │         ┌─────────────────▼────────┐
         │         │      ORDERS              │
         │         ├──────────────────────────┤
         │         │ id (PK)                  │
         │         │ table_id (FK)            │
         │         │ status                   │
         │         │ total_amount             │
         │         │ created_at               │
         │         │ updated_at               │
         │         │ customer_notes           │
         │         │ waiter_id (FK)           │
         │         └────────┬─────────────────┘
         │                  │
         │         ┌────────▼─────────────────┐
         └─────────►   ORDER_ITEMS            │
                   ├──────────────────────────┤
                   │ id (PK)                  │
                   │ order_id (FK)            │
                   │ menu_item_id (FK)        │
                   │ quantity                 │
                   │ price_at_order           │
                   │ special_instructions     │
                   └──────────────────────────┘
```

## 🔐 Security Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Security Layers                       │
└─────────────────────────────────────────────────────────┘

┌──────────────┐
│   Client     │
└──────┬───────┘
       │
       │  1. Login Request (username/password)
       │
┌──────▼───────────────────────────────────────────────┐
│              Spring Security                         │
│  ┌──────────────────────────────────────────────┐   │
│  │  Authentication Manager                      │   │
│  │  - Validates credentials                     │   │
│  │  - Loads user from database                  │   │
│  └──────────────────┬───────────────────────────┘   │
│                     │                                │
│  ┌──────────────────▼───────────────────────────┐   │
│  │  JWT Token Generator                         │   │
│  │  - Creates signed token                      │   │
│  │  - Includes user role                        │   │
│  │  - Sets expiration (24 hours)                │   │
│  └──────────────────┬───────────────────────────┘   │
└───────────────────────────────────────────────────────┘
                      │
                      │  2. JWT Token
                      │
┌─────────────────────▼─────────────────────────────────┐
│                   Client Storage                       │
│              (localStorage: token)                     │
└─────────────────────┬─────────────────────────────────┘
                      │
                      │  3. Subsequent Requests
                      │     (Authorization: Bearer token)
                      │
┌─────────────────────▼─────────────────────────────────┐
│              JWT Request Filter                        │
│  ┌──────────────────────────────────────────────┐     │
│  │  1. Extract token from header                │     │
│  │  2. Validate token signature                 │     │
│  │  3. Check expiration                         │     │
│  │  4. Load user details                        │     │
│  │  5. Set security context                     │     │
│  └──────────────────┬───────────────────────────┘     │
└───────────────────────────────────────────────────────┘
                      │
                      │  4. Authorized Request
                      │
┌─────────────────────▼─────────────────────────────────┐
│              Protected Endpoints                       │
│  - /api/orders/** (authenticated)                     │
│  - /api/tables/** (WAITER, ADMIN)                     │
│  - /api/menu (POST/PUT/DELETE - ADMIN)                │
└───────────────────────────────────────────────────────┘
```

## 🌐 Component Architecture

### Frontend Components

```
┌────────────────────────────────────────────────────┐
│                  App Component                      │
│                  (Root Router)                      │
└────────────────────┬───────────────────────────────┘
                     │
        ┌────────────┼────────────┬──────────────┐
        │            │            │              │
┌───────▼──────┐ ┌──▼────────┐ ┌─▼────────────┐ ┌▼──────────┐
│   Login      │ │  Customer │ │   Waiter     │ │  Kitchen  │
│  Component   │ │   Menu    │ │  Dashboard   │ │ Dashboard │
└───────┬──────┘ └──┬────────┘ └─┬────────────┘ └┬──────────┘
        │           │             │               │
        │           │             │               │
        │      ┌────▼─────┐       │               │
        │      │   Cart   │       │               │
        │      │Component │       │               │
        │      └──────────┘       │               │
        │                         │               │
┌───────┴─────────────────────────┴───────────────┴──────┐
│                    Services Layer                       │
│  ┌──────────┐  ┌──────────┐  ┌──────────────────┐     │
│  │   API    │  │   Cart   │  │    WebSocket     │     │
│  │ Service  │  │ Service  │  │     Service      │     │
│  └──────────┘  └──────────┘  └──────────────────┘     │
└────────────────────────────────────────────────────────┘
```

### Backend Layers

```
┌────────────────────────────────────────────────────┐
│                 Controller Layer                    │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌────────┐│
│  │   Auth   │ │   Menu   │ │  Order   │ │ Table  ││
│  │Controller│ │Controller│ │Controller│ │Controller││
│  └────┬─────┘ └────┬─────┘ └────┬─────┘ └────┬───┘│
└───────┼────────────┼────────────┼────────────┼─────┘
        │            │            │            │
┌───────┼────────────┼────────────┼────────────┼─────┐
│       │            │            │            │      │
│  ┌────▼─────┐ ┌───▼──────┐ ┌───▼──────┐ ┌──▼────┐ │
│  │   Auth   │ │   Menu   │ │  Order   │ │ Table │ │
│  │ Service  │ │ Service  │ │ Service  │ │Service│ │
│  └────┬─────┘ └────┬─────┘ └────┬─────┘ └──┬────┘ │
│       │            │            │           │      │
│       │     Service Layer       │           │      │
└───────┼────────────┼────────────┼───────────┼──────┘
        │            │            │           │
┌───────┼────────────┼────────────┼───────────┼──────┐
│       │            │            │           │      │
│  ┌────▼─────┐ ┌───▼──────┐ ┌───▼──────┐ ┌──▼────┐ │
│  │   User   │ │ MenuItem │ │  Order   │ │ Table │ │
│  │Repository│ │Repository│ │Repository│ │Repo   │ │
│  └────┬─────┘ └────┬─────┘ └────┬─────┘ └──┬────┘ │
│       │            │            │           │      │
│       │     Repository Layer    │           │      │
└───────┼────────────┼────────────┼───────────┼──────┘
        │            │            │           │
        └────────────┴────────────┴───────────┘
                     │
              ┌──────▼──────┐
              │  PostgreSQL │
              │  Database   │
              └─────────────┘
```

## 🔄 Real-time Communication

```
┌─────────────────────────────────────────────────────┐
│         WebSocket Communication Flow                 │
└─────────────────────────────────────────────────────┘

Client (Customer)          Notification Service          Backend
     │                            │                         │
     │  1. Connect                │                         │
     ├───────────────────────────>│                         │
     │                            │                         │
     │  2. Register (CUSTOMER)    │                         │
     ├───────────────────────────>│                         │
     │                            │                         │
     │  3. Join Room              │                         │
     │    (table-specific)        │                         │
     │<───────────────────────────┤                         │
     │                            │                         │
     │                            │  4. Order Status Update │
     │                            │<────────────────────────┤
     │                            │                         │
     │  5. Emit to Room           │                         │
     │<───────────────────────────┤                         │
     │                            │                         │
     │  6. Display Notification   │                         │
     │                            │                         │

Rooms Structure:
┌─────────────────────────────────────────┐
│  CUSTOMER Room                          │
│  - All customer connections             │
│  - Receives order updates               │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│  WAITER Room                            │
│  - All waiter connections               │
│  - Receives new orders & updates        │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│  KITCHEN Room                           │
│  - All kitchen connections              │
│  - Receives new orders                  │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│  Table-specific Rooms                   │
│  - table-1, table-2, etc.               │
│  - Customers at specific tables         │
└─────────────────────────────────────────┘
```

## 🚀 Deployment Architecture

```
┌──────────────────────────────────────────────────────────┐
│                    Docker Network                         │
│                  (smartorder-network)                     │
│                                                           │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │
│  │  PostgreSQL  │  │   Backend    │  │ Notification │   │
│  │  Container   │  │  Container   │  │  Container   │   │
│  │              │  │              │  │              │   │
│  │  Port: 5432  │  │  Port: 8080  │  │  Port: 3000  │   │
│  │              │  │              │  │              │   │
│  │  Volume:     │  │  Depends on: │  │              │   │
│  │  postgres_   │  │  - postgres  │  │              │   │
│  │  data        │  │              │  │              │   │
│  └──────────────┘  └──────────────┘  └──────────────┘   │
│                                                           │
│  ┌──────────────────────────────────────────────────┐   │
│  │            Frontend Container                     │   │
│  │            (Nginx + Angular)                      │   │
│  │                                                   │   │
│  │            Port: 80 → Host: 4200                  │   │
│  │                                                   │   │
│  │            Depends on:                            │   │
│  │            - backend                              │   │
│  │            - notification-service                 │   │
│  └──────────────────────────────────────────────────┘   │
│                                                           │
└──────────────────────────────────────────────────────────┘
                           │
                    ┌──────▼──────┐
                    │   Host OS   │
                    │   (macOS)   │
                    └─────────────┘
```

## 📊 Technology Stack Summary

```
┌─────────────────────────────────────────────────────┐
│                  Technology Stack                    │
└─────────────────────────────────────────────────────┘

Frontend:
  ├── Angular 17
  ├── TypeScript 5.2
  ├── RxJS 7.8
  ├── Socket.IO Client 4.6
  └── Responsive CSS

Backend:
  ├── Spring Boot 3.2.0
  ├── Spring Security (JWT)
  ├── Spring Data JPA
  ├── PostgreSQL Driver
  ├── Lombok
  └── JUnit 5

Notification:
  ├── Node.js 18
  ├── Express.js 4.18
  ├── Socket.IO 4.6
  └── Jest 29.7

Database:
  └── PostgreSQL 15

DevOps:
  ├── Docker
  ├── Docker Compose
  ├── Maven 3.9
  └── npm
```

---

**Architecture designed for scalability, maintainability, and real-time performance** 🚀
