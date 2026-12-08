# Food Ordering & Delivery Management Platform

A full-stack food ordering and delivery management platform built to demonstrate real-world backend engineering, REST API development, real-time communication, database management, and mobile application development.

The platform connects customers, restaurants, and delivery agents through a centralized ordering and delivery system.

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Project Goals](#2-project-goals)
3. [User Roles](#3-user-roles)
4. [Core Features](#4-core-features)
5. [Technology Stack](#5-technology-stack)
6. [System Architecture](#6-system-architecture)
7. [Database Design](#7-database-design)
8. [Project Structure](#8-project-structure)
9. [API Standards](#9-api-standards)
10. [API Endpoint Reference](#10-api-endpoint-reference)
11. [Order Lifecycle](#11-order-lifecycle)
12. [Real-Time Features](#12-real-time-features)
13. [Business Rules](#13-business-rules)
14. [Environment Variables](#14-environment-variables)
15. [Installation and Setup](#15-installation-and-setup)
16. [Testing](#16-testing)
17. [Future Improvements](#17-future-improvements)

---

## 1. Project Overview

**Food Ordering & Delivery Management** is a multi-role application where customers can discover restaurants, browse menus, place orders, and track deliveries.

Restaurants can manage menus and incoming orders, while delivery agents can accept delivery assignments and update delivery progress.

**Main modules:**
- Food ordering and checkout
- Restaurant and menu management
- Order lifecycle management
- Delivery assignment and tracking
- Real-time notifications
- Customer reviews and ratings

## 2. Project Goals

- Build a production-oriented REST API using Node.js and TypeScript.
- Implement secure JWT authentication and role-based authorization.
- Design a relational database with PostgreSQL.
- Handle orders and payments using reliable transaction workflows.
- Implement real-time order updates and delivery tracking.
- Develop a Flutter mobile application.
- Practice testing, API documentation, deployment, and error handling.

## 3. User Roles

| Role | Responsibilities |
|---|---|
| Customer | Browse restaurants, order food, pay, and track deliveries |
| Restaurant | Manage menus, receive orders, and update preparation status |
| Delivery Agent | Accept assignments and update delivery status |
| Admin | Manage users, restaurants, orders, and platform operations |

Public registration creates customer accounts only. Restaurant and delivery-agent accounts require an authorized onboarding or approval process. Admin accounts must never be created through public registration.

## 4. Core Features

### Customer
- Register and log in
- Browse restaurants and food menus
- Search and filter food items
- Add items to cart
- Place and cancel eligible orders
- View order history
- Track order and delivery status
- Submit reviews and ratings

### Restaurant
- Manage restaurant profile
- Create, update, and remove menu items
- Control item availability
- Receive incoming orders
- Accept or reject orders
- Update food preparation status
- View order history

### Delivery Agent
- View available delivery assignments
- Accept eligible assignments
- View pickup and delivery information
- Update delivery status
- View completed deliveries

### Admin
- Manage customer, restaurant, and delivery-agent accounts
- Approve restaurant and delivery-agent accounts
- Monitor orders and platform activity
- Manage platform-level operations

## 5. Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Backend | Node.js, Express.js, TypeScript | REST API development |
| Database | PostgreSQL | Relational data storage |
| Database Driver | node-postgres (`pg`) | Queries and transactions |
| Authentication | JWT, bcrypt | Authentication and password security |
| Validation | Zod | Request validation |
| Real-Time | Socket.IO | Live order and delivery updates |
| API Documentation | Swagger / OpenAPI | API documentation |
| Testing | Vitest, Supertest | API and integration testing |
| Mobile App | Flutter, Dart | Cross-platform application |
| State Management | Riverpod | Application state management |
| Networking | Dio | API communication |
| Navigation | GoRouter | Application navigation |
| Deployment | Render, Neon | Backend hosting and database |

**Development tools:** Git, GitHub, Postman, and VS Code.

## 6. System Architecture

The application follows a layered backend architecture.

```text
             Flutter Mobile Application
                         |
                         v
                 Express REST API
                         |
             Authentication Middleware
                         |
                  Route Layer
                         |
                 Controller Layer
                         |
                  Service Layer
                         |
                 Repository Layer
                         |
                         v
                   PostgreSQL
```

Real-time communication:

```text
Flutter Application <---- Socket.IO ----> Backend
                                             |
                                             v
                                      Order Services
                                             |
                                             v
                                         Database
```

## 7. Database Design

The database uses PostgreSQL with UUID primary keys, foreign keys, constraints, and indexes.

### Main Tables

| Table | Purpose |
|---|---|
| users | Customer, restaurant-owner, delivery-agent, and admin accounts |
| restaurants | Restaurant information and approval status |
| menu_categories | Restaurant menu categories |
| menu_items | Food details, prices, and availability |
| carts | Customer shopping carts |
| cart_items | Items stored in carts |
| orders | Order information and lifecycle status |
| order_items | Food items and price snapshots for each order |
| delivery_assignments | Delivery agent assignment and delivery status |
| payments | Payment transactions and payment status |
| reviews | Customer ratings and feedback |
| addresses | Customer delivery addresses |

### Main Relationships

- One restaurant can have multiple menu categories and menu items.
- One customer can create multiple orders.
- One order can contain multiple order items.
- One order can have a delivery assignment.
- One delivery agent can complete multiple assignments.
- One order can have associated payment information.
- Customers can review completed orders.

**Important database rules:**
- Use `NUMERIC` for monetary values.
- Use foreign keys to maintain relationships.
- Store order-item price snapshots so historical orders remain accurate.
- Use database transactions for order creation and payment-related changes.
- Add indexes to frequently queried columns.

## 8. Project Structure

### Backend

```text
backend/
├── src/
│   ├── config/
│   ├── database/
│   ├── middlewares/
│   ├── modules/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── restaurants/
│   │   ├── menu/
│   │   ├── carts/
│   │   ├── orders/
│   │   ├── deliveries/
│   │   ├── payments/
│   │   └── reviews/
│   ├── sockets/
│   ├── utils/
│   ├── app.ts
│   └── server.ts
├── tests/
├── .env.example
├── package.json
└── tsconfig.json
```

### Flutter

```text
frontend/
├── lib/
│   ├── core/
│   ├── config/
│   ├── data/
│   ├── features/
│   │   ├── auth/
│   │   ├── restaurants/
│   │   ├── menu/
│   │   ├── cart/
│   │   ├── orders/
│   │   ├── tracking/
│   │   └── profile/
│   ├── routes/
│   └── main.dart
└── pubspec.yaml
```

## 9. API Standards

**Base URL**

```text
http://localhost:5000/api/v1
```

**Authentication**

Protected endpoints use:

```http
Authorization: Bearer <ACCESS_TOKEN>
```

**Response format**

Successful response:

```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {}
}
```

Error response:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": []
}
```

**HTTP status codes**

| Code | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Resource not found |
| 409 | Conflict |
| 500 | Internal server error |

Use UUIDs for resource identifiers, ISO 8601 timestamps for dates, Zod for input validation, and parameterized SQL queries.

## 10. API Endpoint Reference

All endpoints use the `/api/v1` prefix.

### Authentication APIs

**1. Register Customer**

`POST /auth/register`

```json
{
  "name": "Kamrul Hasan",
  "email": "kamrul@example.com",
  "password": "StrongPassword123"
}
```

Access: Public. The server assigns the customer role.

**2. Login**

`POST /auth/login`

```json
{
  "email": "kamrul@example.com",
  "password": "StrongPassword123"
}
```

Access: Public.

**3. Get Current User**

`GET /auth/me`

Access: Authenticated users.

Example response:

```json
{
  "success": true,
  "message": "Profile retrieved",
  "data": {
    "id": "USER_UUID",
    "name": "Kamrul Hasan",
    "email": "kamrul@example.com",
    "role": "customer"
  }
}
```

### Restaurant APIs

**4. Create Restaurant**

`POST /restaurants`

```json
{
  "name": "Food Corner",
  "description": "Fresh and delicious meals",
  "address": "Uttara, Dhaka",
  "phone": "+8801700000000"
}
```

Access: Authorized restaurant owner or admin. New restaurants require approval before becoming publicly available.

**5. Get Restaurants**

`GET /restaurants?page=1&limit=10`

Access: Public.

**6. Get Restaurant Details**

`GET /restaurants/:id`

Example:

```http
GET /api/v1/restaurants/RESTAURANT_UUID
```

Access: Public.

**7. Update Restaurant**

`PATCH /restaurants/:id`

```json
{
  "name": "Food Corner Premium",
  "description": "Quality meals and fast service"
}
```

Access: Restaurant owner or admin, subject to authorization.

**8. Delete Restaurant**

`DELETE /restaurants/:id`

Access: Admin or authorized owner under the platform's deletion policy.

### Menu APIs

**9. Create Menu Item**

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

Access: Restaurant owner.

**10. Get Restaurant Menu**

`GET /restaurants/:restaurantId/menu`

Access: Public.

**11. Get Menu Item Details**

`GET /menu/:id`

Access: Public.

**12. Update Menu Item**

`PATCH /menu/:id`

```json
{
  "name": "Double Chicken Burger",
  "price": 320,
  "is_available": true
}
```

Access: Restaurant owner.

**13. Delete Menu Item**

`DELETE /menu/:id`

Access: Restaurant owner.

### Cart APIs

**14. Add Item to Cart**

`POST /cart/items`

```json
{
  "menu_item_id": "MENU_ITEM_UUID",
  "quantity": 2
}
```

Access: Customer.

**15. Get Cart**

`GET /cart`

Access: Customer.

**16. Update Cart Item**

`PATCH /cart/items/:id`

```json
{
  "quantity": 3
}
```

Access: Cart owner.

**17. Remove Cart Item**

`DELETE /cart/items/:id`

Access: Cart owner.

### Order APIs

**18. Create Order**

`POST /orders`

```json
{
  "delivery_address_id": "ADDRESS_UUID",
  "payment_method": "cash_on_delivery",
  "notes": "Please call before delivery"
}
```

Access: Customer.

The server calculates item prices, subtotal, delivery fee, and total amount. It must not trust client-supplied prices or totals.

**19. Get Customer Orders**

`GET /orders?page=1&limit=10`

Access: Customer. Returns the authenticated customer's orders.

**20. Get Order Details**

`GET /orders/:id`

Access: Customer who owns the order, the relevant restaurant, assigned delivery agent, or admin according to permissions.

**21. Update Order Status**

`PATCH /orders/:id/status`

```json
{
  "status": "preparing"
}
```

Access: Restaurant owner or admin, subject to valid status transitions.

**22. Cancel Order**

`PATCH /orders/:id/cancel`

```json
{
  "reason": "Customer changed their mind"
}
```

Access: Customer or authorized restaurant/admin, according to cancellation rules.

### Delivery APIs

**23. Get Available Deliveries**

`GET /deliveries/available`

Access: Approved delivery agent.

**24. Accept Delivery**

`POST /deliveries/:id/accept`

Example:

```http
POST /api/v1/deliveries/DELIVERY_UUID/accept
```

Access: Approved delivery agent.

**25. Update Delivery Status**

`PATCH /deliveries/:id/status`

```json
{
  "status": "picked_up"
}
```

Access: Assigned delivery agent.

Allowed progression:

```text
assigned -> accepted -> picked_up -> delivered
```

**26. Get Assigned Deliveries**

`GET /deliveries/my`

Access: Delivery agent.

### Payment APIs

**27. Create Payment**

`POST /payments`

```json
{
  "order_id": "ORDER_UUID",
  "payment_method": "card"
}
```

Access: Order owner.

For online payments, the backend must create the payment session through the payment provider. Never trust a client request as proof of payment.

**28. Get Payment Details**

`GET /payments/:id`

Access: Order owner or admin.

### Review APIs

**29. Create Review**

`POST /orders/:orderId/reviews`

```json
{
  "rating": 5,
  "comment": "Excellent food and delivery service"
}
```

Access: Customer with an eligible completed order.

**30. Get Restaurant Reviews**

`GET /restaurants/:restaurantId/reviews`

Access: Public.

## 11. Order Lifecycle

Orders follow a controlled status workflow.

```text
pending
   |
   v
confirmed
   |
   v
preparing
   |
   v
ready_for_pickup
   |
   v
picked_up
   |
   v
delivered
```

Additional terminal states:

```text
rejected
cancelled
```

The backend must validate every status transition and prevent unauthorized updates.

## 12. Real-Time Features

Socket.IO provides live communication between the backend and connected clients.

**Customer receives:**
- Order confirmation
- Restaurant preparation updates
- Delivery assignment updates
- Delivery status changes
- Live delivery location updates

**Restaurant receives:**
- New order notifications
- Order cancellation notifications
- Customer order updates

**Delivery agent receives:**
- New delivery assignment notifications
- Pickup and delivery information
- Relevant order updates

Example event names:

| Event | Purpose |
|---|---|
| `order:created` | New order notification |
| `order:status_updated` | Order status change |
| `delivery:assigned` | Delivery assignment |
| `delivery:status_updated` | Delivery progress |
| `delivery:location_updated` | Live location update |

Socket events must be authorized using the authenticated user and resource permissions. Customers should only receive updates for their own orders.

## 13. Business Rules

1. Customers can only create and manage their own orders.
2. Only approved restaurants can accept orders.
3. Only restaurant owners can manage their restaurant menus.
4. Menu prices must be calculated on the server.
5. An order cannot contain unavailable menu items.
6. Cart items should belong to the same restaurant for a single checkout.
7. Order creation must use a database transaction.
8. Inventory or availability checks must be protected against concurrent requests.
9. A delivery assignment must not be accepted by multiple agents.
10. Only the assigned delivery agent can update delivery progress.
11. Customers can cancel orders only when the order is in an eligible state.
12. Reviews should be allowed only for eligible completed orders.
13. Payment status must be verified through a trusted payment-provider callback or webhook.
14. All protected operations must enforce role and ownership checks.

## 14. Environment Variables

Create a `.env` file in the backend root directory.

```env
PORT=5000
NODE_ENV=development

DATABASE_URL=your_postgresql_connection_string

JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRES_IN=7d

CLIENT_URL=http://localhost:3000

# Configure these when integrating a payment provider
PAYMENT_SECRET_KEY=
PAYMENT_WEBHOOK_SECRET=
```

Never commit `.env` files or production secrets to GitHub.

## 15. Installation and Setup

### Prerequisites

- Node.js
- npm
- PostgreSQL
- Git
- Flutter SDK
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

Configure the `.env` file and initialize the database schema.

Run the development server:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

Run production build:

```bash
npm start
```

### Flutter Setup

```bash
cd frontend
flutter pub get
flutter run
```

Update the API base URL according to the environment and device being used.

## 16. Testing

The backend should include unit, integration, and API tests.

**Authentication**
- Customer registration
- Login with valid credentials
- Invalid credentials
- Expired or missing token
- Role-based authorization

**Restaurant and Menu**
- Restaurant creation and approval
- Menu item creation and updates
- Restaurant ownership validation
- Menu availability

**Orders**
- Successful checkout
- Empty cart rejection
- Invalid item rejection
- Price calculation
- Concurrent checkout handling
- Cancellation rules
- Order status transitions

**Delivery**
- Delivery assignment
- Duplicate assignment prevention
- Unauthorized status updates
- Delivery completion

**Payments**
- Payment creation
- Failed payment
- Webhook verification
- Duplicate webhook handling

## 17. Future Improvements

- Google Maps integration for delivery tracking
- Push notifications with Firebase Cloud Messaging
- Online payments through a payment gateway
- Restaurant analytics dashboard
- Coupon and discount management
- Advanced restaurant search and filtering
- Delivery fee calculation based on distance
- Food recommendation system
- Docker and CI/CD pipeline
- Admin web dashboard

---

## Project Development Roadmap

| Phase | Deliverable |
|---|---|
| Phase 1 | Database design and backend setup |
| Phase 2 | Authentication and role-based access |
| Phase 3 | Restaurant and menu APIs |
| Phase 4 | Cart and order management |
| Phase 5 | Delivery assignment and status management |
| Phase 6 | Real-time communication |
| Phase 7 | Payment and review modules |
| Phase 8 | Flutter application |
| Phase 9 | Testing, deployment, and documentation |

## Resume Project Description

**Food Ordering & Delivery Management Platform**

Designed and developed a multi-role food ordering and delivery management platform using Node.js, Express.js, TypeScript, PostgreSQL, Socket.IO, and Flutter. Implemented secure authentication, restaurant and menu management, transaction-based order processing, delivery assignment, and real-time order tracking.

*Add performance metrics, deployment details, and completed feature claims only after implementing and verifying them.*

---

**Repository:** [Food Ordering & Delivery Management](https://github.com/kakamruldev/food-ordering-delivery-management)

**Status:** In Development
