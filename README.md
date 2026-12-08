# Food Ordering & Delivery Management Platform

A full-stack, multi-platform food ordering and delivery management system built with **React.js, Node.js, Express.js, TypeScript, PostgreSQL, and Flutter**.

The platform connects customers, restaurants, delivery agents, and administrators through a centralized backend system. It provides a responsive web experience, cross-platform mobile applications, secure REST APIs, and real-time order and delivery updates.

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Project Objectives](#2-project-objectives)
3. [Applications and User Roles](#3-applications-and-user-roles)
4. [Core Features](#4-core-features)
5. [Technology Stack](#5-technology-stack)
6. [System Architecture](#6-system-architecture)
7. [Database Design](#7-database-design)
8. [Project Structure](#8-project-structure)
9. [API Standards](#9-api-standards)
10. [API Endpoint Reference](#10-api-endpoint-reference)
11. [Order Lifecycle](#11-order-lifecycle)
12. [Real-Time Communication](#12-real-time-communication)
13. [Business Rules](#13-business-rules)
14. [Environment Variables](#14-environment-variables)
15. [Installation and Setup](#15-installation-and-setup)
16. [Testing](#16-testing)
17. [Deployment](#17-deployment)
18. [Development Roadmap](#18-development-roadmap)
19. [Future Improvements](#19-future-improvements)

---

## 1. Project Overview

Food Ordering & Delivery Management is a complete food delivery ecosystem consisting of three independent applications connected to one shared backend.

The project is designed to support the complete food ordering process, from restaurant discovery and checkout to food preparation, delivery assignment, and real-time tracking.

### Three Main Development Parts

| Application | Technology | Purpose |
|---|---|---|
| Web Application | React.js | Customer website, restaurant dashboard, admin dashboard |
| Backend Application | Node.js, Express.js, TypeScript | APIs, authentication, business logic, database and real-time services |
| Mobile Application | Flutter | Customer mobile app and delivery-agent app |

### Project Scope

- Responsive food ordering website
- Restaurant management dashboard
- Admin management dashboard
- Customer mobile application
- Delivery-agent mobile application
- Centralized backend and database
- Real-time order and delivery tracking

## 2. Project Objectives

- Develop a complete full-stack application using modern technologies.
- Build scalable and maintainable REST APIs.
- Implement secure authentication and role-based access control.
- Design a relational database using PostgreSQL.
- Build responsive web interfaces using React.js.
- Develop cross-platform mobile applications using Flutter.
- Implement real-time communication using Socket.IO.
- Handle order processing, payment workflows, and delivery management.
- Apply software engineering practices, testing, and deployment.

## 3. Applications and User Roles

The system supports four main user roles.

| User Role | Web Application | Mobile Application |
|---|---|---|
| Customer | Yes | Yes |
| Restaurant Owner | Yes | Optional |
| Delivery Agent | No | Yes |
| Admin | Yes | No |

### Customer

Customers can:
- Register and log in.
- Browse restaurants and food menus.
- Search and filter food items.
- Manage shopping carts.
- Place and cancel eligible orders.
- Make payments.
- Track order and delivery progress.
- View order history.
- Submit reviews and ratings.

### Restaurant Owner

Restaurant owners can:
- Manage restaurant profiles.
- Create and manage food categories.
- Add, update, and remove menu items.
- Manage food availability.
- Receive and process orders.
- Accept or reject incoming orders.
- Update food preparation status.
- View sales and order history.

### Delivery Agent

Delivery agents can:
- Log in to the mobile application.
- View available delivery assignments.
- Accept eligible assignments.
- View pickup and delivery addresses.
- Update delivery progress.
- Share live delivery location.
- View completed deliveries.

### Admin

Administrators can:
- Manage users and roles.
- Approve restaurant registrations.
- Approve delivery-agent accounts.
- Monitor orders and payments.
- Manage platform operations.
- View platform statistics and analytics.

**Account security:** Public registration creates customer accounts only. Restaurant owners and delivery agents must go through an authorized onboarding process. Admin accounts are created through a secure administrative process.

## 4. Core Features

### Web Application — React.js

**Customer Website**
- Restaurant discovery and search
- Food categories and menu browsing
- Shopping cart and checkout
- Order history
- Order tracking
- Customer profile management

**Restaurant Dashboard**
- Restaurant profile management
- Menu and category management
- Order management
- Food availability control
- Sales overview

**Admin Dashboard**
- User management
- Restaurant approval
- Delivery-agent management
- Order monitoring
- Platform analytics

### Backend — Node.js

- RESTful API architecture
- JWT authentication
- Role-based authorization
- Request validation
- Restaurant and menu management
- Cart and order processing
- Delivery assignment
- Payment integration
- Real-time communication
- Error handling and logging

### Mobile Application — Flutter

**Customer App**
- Authentication
- Restaurant browsing
- Food search
- Cart and checkout
- Order management
- Real-time order tracking
- Profile management

**Delivery Agent App**
- Authentication
- Delivery availability
- Assignment management
- Pickup and delivery updates
- Live location sharing
- Delivery history

## 5. Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Web Frontend | React.js | Website development |
| Web Language | TypeScript | Type-safe frontend development |
| Styling | Tailwind CSS | Responsive UI design |
| Routing | React Router | Web application navigation |
| API Management | TanStack Query | Server-state management |
| HTTP Client | Axios | API communication |
| Backend Runtime | Node.js | Server-side execution |
| Backend Framework | Express.js | REST API development |
| Backend Language | TypeScript | Type-safe backend development |
| Database | PostgreSQL | Relational data storage |
| Database Driver | node-postgres (`pg`) | Database queries and transactions |
| Authentication | JWT, bcrypt | Secure authentication |
| Validation | Zod | Request validation |
| Real-Time | Socket.IO | Live communication |
| API Documentation | Swagger / OpenAPI | API documentation |
| Mobile Framework | Flutter | Cross-platform mobile development |
| Mobile Language | Dart | Mobile application development |
| State Management | Riverpod | Flutter state management |
| Networking | Dio | Mobile API communication |
| Navigation | GoRouter | Flutter navigation |
| Secure Storage | Flutter Secure Storage | Secure token storage |
| Push Notifications | Firebase Cloud Messaging | Mobile notifications |
| Testing | Vitest, Supertest | Backend testing |
| Version Control | Git, GitHub | Source code management |
| API Testing | Postman | API testing |
| Deployment | Render, Neon | Backend hosting and database |

## 6. System Architecture

The platform follows a centralized backend architecture. Both React.js and Flutter communicate with the same backend APIs.

### High-Level Architecture

```text
                 FOOD ORDERING PLATFORM
                          |
          +---------------+---------------+
          |                               |
          v                               v
    REACT.JS WEBSITE                 FLUTTER APP
          |                               |
    +-----+------+                 +------+------+
    |     |      |                 |             |
 Customer Restaurant Admin     Customer    Delivery
 Website Dashboard Dashboard    App         App
    |     |      |                 |             |
    +-----+------+                 +------+------+
          |                               |
          +---------------+---------------+
                          |
                          v
                 NODE.JS BACKEND
                 EXPRESS + TYPESCRIPT
                          |
          +---------------+---------------+
          |               |               |
          v               v               v
     REST APIs       SOCKET.IO       MIDDLEWARES
          |          REAL-TIME       Auth / RBAC
          |          EVENTS          Validation
          |                          Error Handling
          +---------------+---------------+
                          |
                          v
                     POSTGRESQL
```

### Backend Architecture

The backend uses a modular, layered architecture:

```text
Routes
  |
  v
Middleware
  |
  v
Controllers
  |
  v
Services
  |
  v
Repositories
  |
  v
PostgreSQL
```

**Architecture responsibilities:**

- Routes: Define API endpoints.
- Middleware: Authentication, authorization, and validation.
- Controllers: Handle HTTP requests and responses.
- Services: Implement business logic.
- Repositories: Execute database operations.
- Database: Store application data.

## 7. Database Design

The application uses PostgreSQL as its primary relational database.

### Main Database Tables

| Table | Description |
|---|---|
| users | Customer, restaurant-owner, delivery-agent, and admin accounts |
| restaurants | Restaurant information and approval status |
| menu_categories | Food categories |
| menu_items | Food details, prices, and availability |
| addresses | Customer delivery addresses |
| carts | Customer shopping carts |
| cart_items | Items inside shopping carts |
| orders | Order information and status |
| order_items | Food items belonging to an order |
| delivery_assignments | Delivery-agent assignment information |
| payments | Payment transaction information |
| reviews | Customer ratings and feedback |

### Main Relationships

- One restaurant can have multiple menu categories.
- One restaurant can have multiple menu items.
- One customer can create multiple orders.
- One order can contain multiple order items.
- One order can have a delivery assignment.
- One delivery agent can complete multiple assignments.
- One order can have associated payment information.
- Customers can review eligible completed orders.

### Database Best Practices

- Use UUID primary keys.
- Use foreign keys for relational integrity.
- Use `NUMERIC` for monetary values.
- Use appropriate indexes for frequently queried columns.
- Use database transactions for order creation.
- Store order-item price snapshots.
- Use constraints to prevent invalid data.

## 8. Project Structure

The project uses a monorepo-style structure to maintain all three applications in one repository.

```text
food-ordering-delivery-management/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── database/
│   │   ├── middlewares/
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   ├── users/
│   │   │   ├── restaurants/
│   │   │   ├── menu/
│   │   │   ├── carts/
│   │   │   ├── orders/
│   │   │   ├── deliveries/
│   │   │   ├── payments/
│   │   │   └── reviews/
│   │   ├── sockets/
│   │   ├── utils/
│   │   ├── app.ts
│   │   └── server.ts
│   ├── tests/
│   ├── .env.example
│   └── package.json
│
├── web/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   ├── restaurants/
│   │   │   ├── menu/
│   │   │   ├── cart/
│   │   │   ├── orders/
│   │   │   ├── dashboard/
│   │   │   └── admin/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── routes/
│   │   ├── types/
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── package.json
│
├── mobile/
│   ├── lib/
│   │   ├── core/
│   │   ├── config/
│   │   ├── data/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   ├── restaurants/
│   │   │   ├── menu/
│   │   │   ├── cart/
│   │   │   ├── orders/
│   │   │   ├── tracking/
│   │   │   ├── deliveries/
│   │   │   └── profile/
│   │   ├── routes/
│   │   └── main.dart
│   ├── test/
│   └── pubspec.yaml
│
├── docs/
│   ├── architecture.md
│   ├── database-design.md
│   └── api-documentation.md
│
├── .gitignore
└── README.md
```

## 9. API Standards

### Base URL

```text
http://localhost:5000/api/v1
```

### Authentication

Protected endpoints use JWT bearer authentication.

```http
Authorization: Bearer <ACCESS_TOKEN>
```

### Standard Success Response

```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {}
}
```

### Standard Error Response

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": []
}
```

### HTTP Status Codes

| Status | Description |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Resource not found |
| 409 | Conflict |
| 500 | Internal server error |

Use ISO 8601 timestamps, UUID identifiers, parameterized SQL queries, and server-side validation.

## 10. API Endpoint Reference

All endpoints use the `/api/v1` prefix.

### Authentication

| Method | Endpoint | Access |
|---|---|---|
| POST | `/auth/register` | Public |
| POST | `/auth/login` | Public |
| GET | `/auth/me` | Authenticated |

**Register customer**

`POST /auth/register`

```json
{
  "name": "Kamrul Hasan",
  "email": "kamrul@example.com",
  "password": "StrongPassword123"
}
```

**Login**

`POST /auth/login`

```json
{
  "email": "kamrul@example.com",
  "password": "StrongPassword123"
}
```

**Get current user**

`GET /auth/me`

Access: Authenticated users.

### User Profile

| Method | Endpoint | Access |
|---|---|---|
| GET | `/users/profile` | Authenticated |
| PATCH | `/users/profile` | Authenticated |

**Update profile**

`PATCH /users/profile`

```json
{
  "name": "Kamrul Hasan",
  "phone": "+8801700000000"
}
```

### Restaurants

| Method | Endpoint | Access |
|---|---|---|
| POST | `/restaurants` | Restaurant owner |
| GET | `/restaurants` | Public |
| GET | `/restaurants/:id` | Public |
| PATCH | `/restaurants/:id` | Owner/Admin |
| DELETE | `/restaurants/:id` | Owner/Admin |

**Create restaurant**

`POST /restaurants`

```json
{
  "name": "Food Corner",
  "description": "Fresh and delicious food",
  "address": "Uttara, Dhaka",
  "phone": "+8801700000000"
}
```

**Search restaurants**

`GET /restaurants?page=1&limit=10&search=burger`

### Menu Management

| Method | Endpoint | Access |
|---|---|---|
| POST | `/restaurants/:restaurantId/menu` | Restaurant owner |
| GET | `/restaurants/:restaurantId/menu` | Public |
| GET | `/menu/:id` | Public |
| PATCH | `/menu/:id` | Restaurant owner |
| DELETE | `/menu/:id` | Restaurant owner |

**Create menu item**

`POST /restaurants/:restaurantId/menu`

```json
{
  "category_id": "CATEGORY_UUID",
  "name": "Chicken Burger",
  "description": "Grilled chicken burger",
  "price": 250,
  "is_available": true
}
```

**Update menu item**

`PATCH /menu/:id`

```json
{
  "price": 280,
  "is_available": false
}
```

### Cart Management

| Method | Endpoint | Access |
|---|---|---|
| POST | `/cart/items` | Customer |
| GET | `/cart` | Customer |
| PATCH | `/cart/items/:id` | Cart owner |
| DELETE | `/cart/items/:id` | Cart owner |

**Add item to cart**

`POST /cart/items`

```json
{
  "menu_item_id": "MENU_ITEM_UUID",
  "quantity": 2
}
```

**Update cart item**

`PATCH /cart/items/:id`

```json
{
  "quantity": 3
}
```

### Order Management

| Method | Endpoint | Access |
|---|---|---|
| POST | `/orders` | Customer |
| GET | `/orders` | Authenticated, role-filtered |
| GET | `/orders/:id` | Authorized participants |
| PATCH | `/orders/:id/status` | Restaurant owner/Admin |
| PATCH | `/orders/:id/cancel` | Customer/authorized staff |

**Create order**

`POST /orders`

```json
{
  "delivery_address_id": "ADDRESS_UUID",
  "payment_method": "cash_on_delivery",
  "notes": "Please call before delivery"
}
```

The backend calculates item prices, subtotal, delivery fees, and total amount. Never trust prices submitted by the client.

**Update order status**

`PATCH /orders/:id/status`

```json
{
  "status": "preparing"
}
```

**Cancel order**

`PATCH /orders/:id/cancel`

```json
{
  "reason": "Customer changed their mind"
}
```

### Delivery Management

| Method | Endpoint | Access |
|---|---|---|
| GET | `/deliveries/available` | Approved delivery agent |
| GET | `/deliveries/my` | Delivery agent |
| POST | `/deliveries/:id/accept` | Delivery agent |
| PATCH | `/deliveries/:id/status` | Assigned agent |
| PATCH | `/deliveries/:id/location` | Assigned agent |

**Update delivery status**

`PATCH /deliveries/:id/status`

```json
{
  "status": "picked_up"
}
```

**Update delivery location**

`PATCH /deliveries/:id/location`

```json
{
  "latitude": 23.8759,
  "longitude": 90.3795
}
```

### Payment Management

| Method | Endpoint | Access |
|---|---|---|
| POST | `/payments` | Order owner |
| GET | `/payments/:id` | Order owner/Admin |
| POST | `/payments/webhook` | Payment provider |

**Create payment**

`POST /payments`

```json
{
  "order_id": "ORDER_UUID",
  "payment_method": "card"
}
```

Payment confirmation must be verified through a trusted payment-provider webhook. A client-side success response is not proof of payment.

### Reviews

| Method | Endpoint | Access |
|---|---|---|
| POST | `/orders/:orderId/reviews` | Eligible customer |
| GET | `/restaurants/:restaurantId/reviews` | Public |

**Create review**

`POST /orders/:orderId/reviews`

```json
{
  "rating": 5,
  "comment": "Excellent food and delivery service"
}
```

These endpoint definitions are the planned API contract. Implement authorization, validation, pagination, and response handling consistently across the endpoints.

## 11. Order Lifecycle

The order lifecycle is controlled by the backend.

```text
        PENDING
           |
           v
       CONFIRMED
           |
           v
       PREPARING
           |
           v
    READY_FOR_PICKUP
           |
           v
        PICKED_UP
           |
           v
        DELIVERED
```

Additional terminal states:

```text
REJECTED
CANCELLED
```

The backend validates all status transitions and prevents unauthorized changes.

## 12. Real-Time Communication

Socket.IO provides real-time communication between the backend, React.js website, and Flutter applications.

### Socket Events

| Event | Description |
|---|---|
| `order:created` | New order notification |
| `order:status_updated` | Order status changed |
| `delivery:assigned` | Delivery assignment notification |
| `delivery:status_updated` | Delivery progress update |
| `delivery:location_updated` | Delivery-agent location update |

### Real-Time Workflow

1. Customer places an order.
2. Restaurant receives a new-order notification.
3. Restaurant accepts and prepares the order.
4. Customer receives status updates.
5. Delivery agent receives an assignment.
6. Delivery agent accepts and picks up the order.
7. Customer receives delivery location updates.
8. Delivery agent completes the delivery.

Socket connections and room subscriptions must be authenticated and authorized. Users must only receive updates for resources they are permitted to access.

## 13. Business Rules

1. Customers can only access their own personal information and orders.
2. Restaurant owners can manage only their authorized restaurants.
3. Only approved restaurants can receive orders.
4. Menu prices must be calculated on the server.
5. Orders cannot contain unavailable food items.
6. A checkout must use items from one restaurant.
7. Order creation must use a database transaction.
8. Delivery assignments must prevent multiple agents from accepting the same assignment.
9. Only assigned delivery agents can update delivery progress.
10. Customers can cancel orders only in eligible states.
11. Reviews are allowed only for eligible completed orders.
12. Payment status must be verified through trusted payment-provider callbacks.
13. Every protected API must enforce authentication, role, and ownership checks.

## 14. Environment Variables

Create a `.env` file inside the backend directory.

```env
PORT=5000
NODE_ENV=development

DATABASE_URL=your_postgresql_connection_string

JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRES_IN=7d

CLIENT_URL=http://localhost:5173

PAYMENT_SECRET_KEY=
PAYMENT_WEBHOOK_SECRET=
```

For the web application, configure:

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
VITE_SOCKET_URL=http://localhost:5000
```

For Flutter, configure environment-specific API and Socket.IO base URLs through an appropriate application configuration mechanism.

Never commit secret credentials or production `.env` files to GitHub.

## 15. Installation and Setup

### Prerequisites

- Node.js and npm
- PostgreSQL
- Flutter SDK
- Git
- Android Studio or an appropriate mobile development environment
- VS Code
- Postman

### Clone Repository

```bash
git clone https://github.com/kakamruldev/food-ordering-delivery-management.git

cd food-ordering-delivery-management
```

### Backend Setup

```bash
cd backend

npm install
```

Configure `.env`, initialize the PostgreSQL database, and apply database migrations.

Start development server:

```bash
npm run dev
```

Build:

```bash
npm run build
```

Start production server:

```bash
npm start
```

### React.js Setup

```bash
cd web

npm install
```

Create the web application's `.env` file and configure the API URL.

Start development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

### Flutter Setup

```bash
cd mobile

flutter pub get
```

Run the mobile application:

```bash
flutter run
```

Run Flutter tests:

```bash
flutter test
```

**Development note:** When testing on a physical phone, use a backend address reachable from that device rather than assuming `localhost` points to your development computer.

## 16. Testing

### Backend Testing

- Authentication and authorization
- Restaurant ownership
- Menu management
- Cart validation
- Order creation and transactions
- Payment verification
- Delivery assignment
- Order status transitions
- Real-time event authorization

### React.js Testing

- Authentication flows
- Protected routes
- Restaurant browsing
- Cart and checkout
- Dashboard permissions
- API loading and error states
- Responsive layouts

### Flutter Testing

- Authentication
- API integration
- State management
- Cart and checkout
- Order tracking
- Delivery assignment
- Real-time updates

## 17. Deployment

| Application | Suggested Hosting |
|---|---|
| React.js Website | Vercel |
| Node.js Backend | Render |
| PostgreSQL | Neon |
| Flutter Android App | Google Play Store |
| Flutter iOS App | Apple App Store |

Deployment should include:

- Production environment variables
- Database migrations
- HTTPS
- CORS configuration
- Secure authentication
- Error logging
- API health checks
- Automated tests
- CI/CD pipeline

## 18. Development Roadmap

| Phase | Development Task |
|---|---|
| 1 | Project planning and database design |
| 2 | Backend setup and database integration |
| 3 | Authentication and role-based authorization |
| 4 | Restaurant and menu APIs |
| 5 | Cart and order management |
| 6 | Delivery and payment modules |
| 7 | Real-time communication |
| 8 | React.js customer website |
| 9 | React.js restaurant dashboard |
| 10 | React.js admin dashboard |
| 11 | Flutter customer application |
| 12 | Flutter delivery-agent application |
| 13 | Full application integration |
| 14 | Testing and deployment |

## 19. Future Improvements

- Google Maps integration
- Live delivery-agent location tracking
- Firebase push notifications
- Online payment gateway integration
- Coupon and discount management
- Restaurant analytics
- Delivery fee calculation by distance
- Advanced search and recommendations
- Docker containerization
- CI/CD automation
- Automated monitoring and logging

---

## Project Summary

**Food Ordering & Delivery Management Platform** demonstrates full-stack development across three application layers.

| Development Area | Technology |
|---|---|
| Frontend Web | React.js, TypeScript |
| Backend | Node.js, Express.js, TypeScript |
| Database | PostgreSQL |
| Mobile Application | Flutter, Dart |
| Real-Time Communication | Socket.IO |

The React.js website and Flutter applications share a centralized backend, ensuring consistent business logic, data management, authentication, and real-time updates.

### Repository

**Project:** Food Ordering & Delivery Management Platform

**GitHub:** [kakamruldev](https://github.com/kakamruldev)

**Status:** In Development
