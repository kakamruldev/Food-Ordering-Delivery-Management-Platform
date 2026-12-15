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
The application uses **PostgreSQL** as its primary relational database. The database is designed to support customers, restaurant owners, delivery agents, and administrators through a centralized data management system.

### 7.1 Database Design Standards

The following standards apply throughout the database:

| Standard | Implementation |
|---|---|
| Primary Keys | UUID |
| Foreign Keys | UUID with appropriate referential actions |
| Monetary Values | NUMERIC(12,2) |
| Phone Numbers | VARCHAR(20) |
| Email Addresses | VARCHAR(255), UNIQUE where applicable |
| Passwords | VARCHAR(255), bcrypt hashed |
| Timestamps | TIMESTAMPTZ |
| Boolean Values | BOOLEAN |
| Text Data | VARCHAR or TEXT |
| SQL Security | Parameterized queries |
| Data Integrity | NOT NULL, UNIQUE, CHECK and FOREIGN KEY constraints |

### 7.2 Main Database Tables

The platform contains 12 core database tables and 3 supporting tables for delivery operations and order tracking.

#### 1. users

Stores all user accounts across the platform.

| Column | Data Type | Description |
|---|---|---|
| id | UUID (PK) | Unique user identifier |
| name | VARCHAR(150) | User's full name |
| email | VARCHAR(255) UNIQUE | User's email address |
| password_hash | VARCHAR(255) | Bcrypt hashed password |
| phone | VARCHAR(20) | Personal contact number |
| role | VARCHAR(30) | customer, restaurant_owner, delivery_agent, admin |
| is_active | BOOLEAN | Account activation status |
| created_at | TIMESTAMPTZ | Account creation time |
| updated_at | TIMESTAMPTZ | Last profile update |

**Important:** Public registration creates customer accounts only. Restaurant owners and delivery agents require authorized onboarding. Admin accounts are created through a secure administrative process.

#### 2. restaurants

Stores restaurant profiles and business information.

| Column | Data Type | Description |
|---|---|---|
| id | UUID (PK) | Unique restaurant identifier |
| owner_id | UUID (FK → users.id) | Restaurant owner |
| name | VARCHAR(200) | Restaurant name |
| description | TEXT | Restaurant description |
| image_url | TEXT | Restaurant image |
| phone | VARCHAR(20) | Restaurant contact number |
| email | VARCHAR(255) | Restaurant email |
| address | TEXT | Restaurant address |
| city | VARCHAR(100) | Restaurant city |
| is_approved | BOOLEAN | Admin approval status |
| rejection_reason | TEXT | Admin Comments |
| is_open | BOOLEAN | Restaurant availability |
| created_at | TIMESTAMPTZ | Creation time |
| updated_at | TIMESTAMPTZ | Last update |

#### 3. menu_categories

Stores food categories belonging to restaurants.

| Column | Data Type | Description |
|---|---|---|
| id | UUID (PK) | Category identifier |
| restaurant_id | UUID (FK → restaurants.id) | Associated restaurant |
| name | VARCHAR(100) | Category name |
| description | TEXT | Category description |
| created_at | TIMESTAMPTZ | Creation time |
| updated_at | TIMESTAMPTZ | Last update |

Examples: Burgers, Pizza, Drinks, Desserts and Fast Food.

A restaurant can have multiple menu categories.

#### 4. menu_items

Stores individual food items and their information.

| Column | Data Type | Description |
|---|---|---|
| id | UUID (PK) | Menu item identifier |
| restaurant_id | UUID (FK → restaurants.id) | Associated restaurant |
| category_id | UUID (FK → menu_categories.id) | Food category |
| name | VARCHAR(200) | Food name |
| description | TEXT | Food description |
| image_url | TEXT | Food image |
| price | NUMERIC(12,2) | Current food price |
| is_available | BOOLEAN | Food availability |
| preparation_time | INTEGER | Estimated preparation time in minutes |
| created_at | TIMESTAMPTZ | Creation time |
| updated_at | TIMESTAMPTZ | Last update |

#### 5. addresses

Stores customer delivery addresses.

| Column | Data Type | Description |
|---|---|---|
| id | UUID (PK) | Address identifier |
| user_id | UUID (FK → users.id) | Address owner |
| label | VARCHAR(50) | Home, Office, Other |
| recipient_name | VARCHAR(150) | Delivery recipient name |
| phone | VARCHAR(20) | Recipient contact number |
| address_line | TEXT | Full delivery address |
| city | VARCHAR(100) | City |
| postal_code | VARCHAR(20) | Postal code |
| latitude | NUMERIC(10,7) | Delivery latitude |
| longitude | NUMERIC(10,7) | Delivery longitude |
| is_default | BOOLEAN | Default delivery address |
| created_at | TIMESTAMPTZ | Creation time |
| updated_at | TIMESTAMPTZ | Last update |

Customers can save multiple delivery addresses.

#### 6. carts

Stores customer shopping carts.

| Column | Data Type | Description |
|---|---|---|
| id | UUID (PK) | Cart identifier |
| customer_id | UUID (FK → users.id) | Cart owner |
| restaurant_id | UUID (FK → restaurants.id) | Associated restaurant |
| status | VARCHAR(20) | active, converted, abandoned |
| created_at | TIMESTAMPTZ | Creation time |
| updated_at | TIMESTAMPTZ | Last update |

**Business rule:** A customer can have only one active cart at a time. Each active cart belongs to one restaurant.

#### 7. cart_items

Stores food items added to a shopping cart.

| Column | Data Type | Description |
|---|---|---|
| id | UUID (PK) | Cart item identifier |
| cart_id | UUID (FK → carts.id) | Associated cart |
| menu_item_id | UUID (FK → menu_items.id) | Selected food item |
| quantity | INTEGER | Selected quantity |
| created_at | TIMESTAMPTZ | Creation time |
| updated_at | TIMESTAMPTZ | Last update |

A unique constraint on (cart_id, menu_item_id) prevents duplicate rows for the same item in a cart. Adding the same item increases its quantity.

#### 8. orders

Stores customer orders and their complete transaction information.

| Column | Data Type | Description |
|---|---|---|
| id | UUID (PK) | Order identifier |
| order_number | VARCHAR(50) UNIQUE | Human-readable order number |
| customer_id | UUID (FK → users.id) | Customer who placed the order |
| restaurant_id | UUID (FK → restaurants.id) | Associated restaurant |
| address_id | UUID (FK → addresses.id) | Selected delivery address |
| status | VARCHAR(30) | Order processing status |
| payment_status | VARCHAR(20) | Payment status |
| subtotal | NUMERIC(12,2) | Food subtotal |
| delivery_fee | NUMERIC(12,2) | Delivery charge |
| tax | NUMERIC(12,2) | Applicable tax |
| total_amount | NUMERIC(12,2) | Final order amount |
| delivery_address | TEXT | Delivery address snapshot |
| delivery_phone | VARCHAR(20) | Delivery contact snapshot |
| special_instructions | TEXT | Customer delivery instructions |
| placed_at | TIMESTAMPTZ | Order placement time |
| delivered_at | TIMESTAMPTZ | Delivery completion time |
| created_at | TIMESTAMPTZ | Creation time |
| updated_at | TIMESTAMPTZ | Last update |

**Order status values:**
- pending
- confirmed
- preparing
- ready_for_pickup
- out_for_delivery
- delivered
- cancelled

**Payment status values:**
- pending
- paid
- failed
- refunded

The delivery address and phone number are stored as snapshots so that historical orders retain their original delivery information even when customers update their profiles or addresses.

#### 9. order_items

Stores individual food items belonging to an order.

| Column | Data Type | Description |
|---|---|---|
| id | UUID (PK) | Order item identifier |
| order_id | UUID (FK → orders.id) | Associated order |
| menu_item_id | UUID (FK → menu_items.id) | Original menu item |
| item_name | VARCHAR(200) | Food name snapshot |
| item_price | NUMERIC(12,2) | Price at purchase time |
| quantity | INTEGER | Ordered quantity |
| subtotal | NUMERIC(12,2) | Item price × quantity |
| created_at | TIMESTAMPTZ | Creation time |

**Important:** Store the original item name and price. If a restaurant changes its menu price later, historical orders must retain the original purchase price.

#### 10. delivery_assignments

Manages delivery-agent assignments for orders.

| Column | Data Type | Description |
|---|---|---|
| id | UUID (PK) | Assignment identifier |
| order_id | UUID (FK → orders.id) | Associated order |
| delivery_agent_id | UUID (FK → users.id) | Assigned delivery agent |
| status | VARCHAR(30) | Assignment status |
| assigned_at | TIMESTAMPTZ | Assignment time |
| accepted_at | TIMESTAMPTZ | Agent acceptance time |
| picked_up_at | TIMESTAMPTZ | Food pickup time |
| delivered_at | TIMESTAMPTZ | Delivery completion time |
| created_at | TIMESTAMPTZ | Creation time |
| updated_at | TIMESTAMPTZ | Last update |

**Assignment status values:**
- assigned
- accepted
- picked_up
- in_transit
- delivered
- cancelled

An order can have one active delivery assignment. If reassignment is required, preserve previous assignment records rather than overwriting their history.

#### 11. payments

Stores payment transactions and payment attempts.

| Column | Data Type | Description |
|---|---|---|
| id | UUID (PK) | Payment identifier |
| order_id | UUID (FK → orders.id) | Associated order |
| transaction_id | VARCHAR(255) UNIQUE | Payment gateway transaction reference |
| payment_method | VARCHAR(30) | cash, cash_on_delivery, card, mobile_banking, online |
| amount | NUMERIC(12,2) | Payment amount |
| status | VARCHAR(20) | pending, successful, failed, refunded |
| paid_at | TIMESTAMPTZ | Payment completion time |
| created_at | TIMESTAMPTZ | Creation time |
| updated_at | TIMESTAMPTZ | Last update |

An order may have multiple payment attempts, but successful payment processing must prevent duplicate charges.

#### 12. reviews

Stores customer ratings and feedback.

| Column | Data Type | Description |
|---|---|---|
| id | UUID (PK) | Review identifier |
| order_id | UUID (FK → orders.id) | Reviewed order |
| customer_id | UUID (FK → users.id) | Reviewing customer |
| restaurant_id | UUID (FK → restaurants.id) | Reviewed restaurant |
| rating | INTEGER | Rating between 1 and 5 |
| comment | TEXT | Customer feedback |
| created_at | TIMESTAMPTZ | Creation time |
| updated_at | TIMESTAMPTZ | Last update |

**Business rule:** Only customers who completed an eligible order can submit a review. One review is allowed per order.

---

### 7.3 Supporting Database Tables

The following three supporting tables are recommended to support delivery-agent management, live tracking, and order history.

#### 13. delivery_agent_profiles

Stores additional information about delivery agents.

| Column | Data Type | Description |
|---|---|---|
| id | UUID (PK) | Profile identifier |
| user_id | UUID (FK → users.id, UNIQUE) | Delivery-agent account |
| vehicle_type | VARCHAR(50) | Bicycle, motorcycle, etc. |
| vehicle_number | VARCHAR(50) | Vehicle registration number |
| is_approved | BOOLEAN | Admin approval status |
| is_available | BOOLEAN | Agent availability |
| created_at | TIMESTAMPTZ | Creation time |
| updated_at | TIMESTAMPTZ | Last update |

#### 14. delivery_locations

Stores live delivery-agent location updates.

| Column | Data Type | Description |
|---|---|---|
| id | UUID (PK) | Location record identifier |
| delivery_agent_id | UUID (FK → users.id) | Delivery agent |
| order_id | UUID (FK → orders.id) | Associated delivery order |
| latitude | NUMERIC(10,7) | Current latitude |
| longitude | NUMERIC(10,7) | Current longitude |
| recorded_at | TIMESTAMPTZ | Location update time |

Location records support live delivery tracking through Socket.IO. The latest location can be retrieved for an active delivery.

#### 15. order_status_history

Maintains the complete status history of an order.

| Column | Data Type | Description |
|---|---|---|
| id | UUID (PK) | History identifier |
| order_id | UUID (FK → orders.id) | Associated order |
| status | VARCHAR(30) | New order status |
| changed_by | UUID (FK → users.id) | User who changed the status |
| note | TEXT | Status update description |
| created_at | TIMESTAMPTZ | Status change time |

This table helps customers, restaurants, and administrators review the complete order lifecycle.

---

### 7.4 Database Relationships

| Relationship | Cardinality | Description |
|---|---|---|
| users → restaurants | One-to-Many | One restaurant owner can manage multiple restaurants |
| users → addresses | One-to-Many | One customer can save multiple addresses |
| users → carts | One-to-Many | One customer can have multiple historical carts |
| restaurants → menu_categories | One-to-Many | One restaurant can have multiple categories |
| restaurants → menu_items | One-to-Many | One restaurant can have multiple food items |
| menu_categories → menu_items | One-to-Many | One category can contain multiple food items |
| carts → cart_items | One-to-Many | One cart can contain multiple items |
| menu_items → cart_items | One-to-Many | One food item can appear in multiple carts |
| users → orders | One-to-Many | One customer can place multiple orders |
| restaurants → orders | One-to-Many | One restaurant can receive multiple orders |
| orders → order_items | One-to-Many | One order can contain multiple food items |
| orders → delivery_assignments | One-to-Many (historical) | One order can have multiple assignment records over time, but only one active assignment |
| users → delivery_assignments | One-to-Many | One delivery agent can handle multiple assignments |
| orders → payments | One-to-Many | One order can have multiple payment attempts |
| orders → reviews | One-to-One | One order can have one review |
| users → delivery_agent_profiles | One-to-One | One delivery agent has one additional profile |
| users → delivery_locations | One-to-Many | One agent can generate multiple location updates |
| orders → order_status_history | One-to-Many | One order can have multiple status updates |

### 7.5 Database Constraints and Business Rules

The database must enforce the following integrity rules wherever possible:

1. All primary keys use UUID.
2. Email addresses must be unique.
3. Passwords must be stored as bcrypt hashes, never plain text.
4. User roles must be restricted to the four supported roles.
5. Only approved restaurants can accept new orders.
6. Menu prices cannot be negative.
7. Cart and order quantities must be greater than zero.
8. A customer can have only one active cart at a time.
9. An active cart must contain items from one restaurant only.
10. An order must contain valid food items from its associated restaurant.
11. Order-item prices must be stored as historical snapshots.
12. Order totals must be calculated by the backend.
13. Delivery agents must be approved before receiving assignments.
14. Only authorized users can update order and delivery statuses.
15. Customers can review only their own completed orders.
16. A customer cannot access another customer's addresses, carts, or orders.
17. Payment transactions must be verified before marking orders as paid.
18. Order creation and cart conversion must use database transactions.

### 7.6 Database Indexing

Indexes should be created on frequently queried columns to improve application performance.

| Table | Indexed Columns | Purpose |
|---|---|---|
| users | email, role | Authentication and role filtering |
| restaurants | owner_id, is_approved, city | Restaurant management and discovery |
| menu_categories | restaurant_id | Category retrieval |
| menu_items | restaurant_id, category_id | Menu filtering |
| addresses | user_id | Customer address retrieval |
| carts | customer_id, status | Active cart lookup |
| cart_items | cart_id, menu_item_id | Cart item management |
| orders | customer_id, restaurant_id, status, created_at | Order retrieval and filtering |
| order_items | order_id | Order details |
| delivery_assignments | delivery_agent_id, status, order_id | Delivery management |
| payments | order_id, status | Payment history |
| reviews | restaurant_id, customer_id | Restaurant reviews |
| delivery_locations | delivery_agent_id, order_id, recorded_at | Location tracking |
| order_status_history | order_id, created_at | Order history |

### 7.7 Database Transaction Requirements

Database transactions are essential for operations involving multiple related tables.

**Order Creation Transaction:**

1. Validate the authenticated customer.
2. Retrieve and lock the customer's active cart.
3. Validate restaurant approval and food availability.
4. Retrieve current menu prices from PostgreSQL.
5. Calculate subtotal, delivery fee, tax, and total.
6. Create the order record.
7. Insert all order items with price snapshots.
8. Create the initial order status history record.
9. Mark the cart as converted.
10. Commit the transaction.

If any operation fails, roll back the transaction to prevent incomplete orders.

**Payment Transaction:**

1. Create a payment record.
2. Process payment through the selected payment method.
3. Verify the payment result.
4. Update payment status.
5. Update order payment status.
6. Commit the database changes.

Payment gateway communication must be handled with appropriate transaction and idempotency controls; do not keep a database transaction open while waiting for an external payment provider.

### 7.8 Database Development Priority

Implement the database in the following dependency order:

| Priority | Tables | Development Purpose |
|---|---|---|
| 1 | users | Authentication and user management |
| 2 | restaurants | Restaurant registration and approval |
| 3 | menu_categories, menu_items | Food menu management |
| 4 | addresses | Customer delivery addresses |
| 5 | carts, cart_items | Shopping cart |
| 6 | orders, order_items | Order creation and management |
| 7 | payments | Payment processing |
| 8 | delivery_agent_profiles | Delivery-agent onboarding |
| 9 | delivery_assignments | Delivery management |
| 10 | delivery_locations | Live location tracking |
| 11 | order_status_history | Order lifecycle tracking |
| 12 | reviews | Customer feedback |

**Final Database Objective:** Build a normalized, secure, scalable PostgreSQL database that supports all customer, restaurant, delivery-agent, and administrator workflows across the React.js website, Node.js backend, and Flutter mobile applications.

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

### 10.1 API Standards

**Base URL**

```text
http://localhost:5000/api/v1
```

**Authentication**

Protected endpoints require JWT Bearer authentication.

```http
Authorization: Bearer <ACCESS_TOKEN>
```

**Standard Success Response**

```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {}
}
```

**Standard Error Response**

```json
{
  "success": false,
  "message": "Something went wrong",
  "errors": []
}
```

All endpoints must implement appropriate authentication, role-based authorization, resource ownership checks, request validation, and parameterized SQL queries.

---

### 10.2 Authentication

| Method | Endpoint | Access |
|---|---|---|
| POST | `/auth/register` | Public — Customer Only |
| POST | `/auth/login` | Public |
| GET | `/auth/me` | Authenticated |

**Register Customer**

`POST /auth/register`

```json
{
  "name": "Kamrul Hasan",
  "email": "kamrul@example.com",
  "password": "StrongPassword123",
  "phone": "01234567891"
}
```

Public registration creates customer accounts only.

**Login**

`POST /auth/login`

```json
{
  "email": "kamrul@example.com",
  "password": "StrongPassword123"
}
```

**Get Current User**

`GET /auth/me`

Returns the authenticated user's profile information.

---

### 10.3 User Profile Management

| Method | Endpoint | Access |
|---|---|---|
| GET | `/users/profile` | Authenticated |
| PATCH | `/users/profile` | Authenticated |

**Update Profile**

`PATCH /users/profile`

```json
{
  "name": "Kamrul Hasan",
  "phone": "+8801700000000"
}
```

Users can update their own profile information. Role changes are not permitted through this endpoint.

---

### 10.4 Restaurant Management

| Method | Endpoint | Access |
|---|---|---|
| POST | `/restaurants` | Restaurant Owner |
| GET | `/restaurants` | Public |
| GET | `/restaurants/:id` | Public |
| PATCH | `/restaurants/:id` | Owner / Admin |
| DELETE | `/restaurants/:id` | Owner / Admin |
| PATCH | `/restaurants/:id/status` | Restaurant Owner |
| PATCH | `/admin/restaurants/:id/approve` | Admin |
| PATCH | `/admin/restaurants/:id/reject` | Admin |

**Create Restaurant**

`POST /restaurants`

```json
{
  "name": "Food Corner",
  "description": "Fresh and delicious food",
  "address": "Uttara, Dhaka",
  "phone": "+8801700000000",
  "email": "foodcorner@example.com"
}
```

**Search Restaurants**

`GET /restaurants?page=1&limit=10&search=burger&city=Dhaka`

**Get Restaurant Details**

`GET /restaurants/:id`

**Update Restaurant**

`PATCH /restaurants/:id`

```json
{
  "name": "Food Corner Restaurant",
  "description": "Fresh food and fast delivery"
}
```

**Update Restaurant Availability**

`PATCH /restaurants/:id/status`

```json
{
  "is_open": true
}
```

**Approve Restaurant**

`PATCH /admin/restaurants/:id/approve`

**Reject Restaurant**

`PATCH /admin/restaurants/:id/reject`

```json
{
  "reason": "Incomplete restaurant information"
}
```

Only approved restaurants can receive orders.

---

### 10.5 Menu Category Management

| Method | Endpoint | Access |
|---|---|---|
| POST | `/restaurants/:restaurantId/categories` | Restaurant Owner |
| GET | `/restaurants/:restaurantId/categories` | Public |
| GET | `/categories/:id` | Public |
| PATCH | `/categories/:id` | Restaurant Owner |
| DELETE | `/categories/:id` | Restaurant Owner |

**Create Category**

`POST /restaurants/:restaurantId/categories`

```json
{
  "name": "Burgers",
  "description": "Different types of burgers"
}
```

**Get Restaurant Categories**

`GET /restaurants/:restaurantId/categories`

**Update Category**

`PATCH /categories/:id`

```json
{
  "name": "Premium Burgers",
  "description": "Premium quality burgers"
}
```

**Delete Category**

`DELETE /categories/:id`

A restaurant owner can only manage categories belonging to their own restaurant.

---

### 10.6 Menu Item Management

| Method | Endpoint | Access |
|---|---|---|
| POST | `/restaurants/:restaurantId/menu` | Restaurant Owner |
| GET | `/restaurants/:restaurantId/menu` | Public |
| GET | `/menu/:id` | Public |
| PATCH | `/menu/:id` | Restaurant Owner |
| DELETE | `/menu/:id` | Restaurant Owner |

**Create Menu Item**

`POST /restaurants/:restaurantId/menu`

```json
{
  "category_id": "CATEGORY_UUID",
  "name": "Chicken Burger",
  "description": "Grilled chicken burger",
  "price": 250,
  "image_url": "https://example.com/burger.jpg",
  "is_available": true,
  "preparation_time": 20
}
```

**Get Restaurant Menu**

`GET /restaurants/:restaurantId/menu?page=1&limit=10`

**Get Menu Item**

`GET /menu/:id`

**Update Menu Item**

`PATCH /menu/:id`

```json
{
  "price": 280,
  "is_available": false
}
```

**Delete Menu Item**

`DELETE /menu/:id`

Menu items and their categories must belong to the same restaurant. Menu prices cannot be negative.

---

### 10.7 Customer Address Management

| Method | Endpoint | Access |
|---|---|---|
| POST | `/addresses` | Customer |
| GET | `/addresses` | Customer |
| GET | `/addresses/:id` | Address Owner |
| PATCH | `/addresses/:id` | Address Owner |
| DELETE | `/addresses/:id` | Address Owner |
| PATCH | `/addresses/:id/default` | Address Owner |

**Create Address**

`POST /addresses`

```json
{
  "label": "Home",
  "recipient_name": "Kamrul Hasan",
  "phone": "+8801700000000",
  "address_line": "House 12, Road 5, Uttara",
  "city": "Dhaka",
  "postal_code": "1230",
  "latitude": 23.8759,
  "longitude": 90.3795,
  "is_default": true
}
```

**Get Customer Addresses**

`GET /addresses`

**Get Address Details**

`GET /addresses/:id`

**Update Address**

`PATCH /addresses/:id`

```json
{
  "address_line": "House 15, Road 8, Uttara",
  "phone": "+8801700000000"
}
```

**Set Default Address**

`PATCH /addresses/:id/default`

**Delete Address**

`DELETE /addresses/:id`

Customers can access and manage only their own addresses.

---

### 10.8 Cart Management

| Method | Endpoint | Access |
|---|---|---|
| POST | `/cart/items` | Customer |
| GET | `/cart` | Customer |
| PATCH | `/cart/items/:id` | Cart Owner |
| DELETE | `/cart/items/:id` | Cart Owner |
| DELETE | `/cart` | Customer |

**Add Item to Cart**

`POST /cart/items`

```json
{
  "menu_item_id": "MENU_ITEM_UUID",
  "quantity": 2
}
```

**Get Cart**

`GET /cart`

Returns the active cart with restaurant information, food item details, quantities, prices, and calculated subtotal.

**Update Cart Item**

`PATCH /cart/items/:id`

```json
{
  "quantity": 3
}
```

**Remove Cart Item**

`DELETE /cart/items/:id`

**Clear Cart**

`DELETE /cart`

Business rules:

- A customer can have only one active cart.
- An active cart can contain items from only one restaurant.
- Adding an existing item increases its quantity.
- Cart items must reference available menu items.

---

### 10.9 Order Management

| Method | Endpoint | Access |
|---|---|---|
| POST | `/orders` | Customer |
| GET | `/orders` | Authenticated, Role-Filtered |
| GET | `/orders/:id` | Authorized Participants |
| GET | `/orders/:id/status-history` | Authorized Participants |
| PATCH | `/orders/:id/status` | Restaurant Owner / Admin |
| PATCH | `/orders/:id/cancel` | Customer / Authorized Staff |

**Create Order**

`POST /orders`

```json
{
  "delivery_address_id": "ADDRESS_UUID",
  "payment_method": "cash_on_delivery",
  "notes": "Please call before delivery"
}
```

The backend must:

1. Retrieve the authenticated customer's active cart.
2. Validate the restaurant and food item availability.
3. Retrieve current food prices from PostgreSQL.
4. Calculate subtotal, delivery fee, tax, and total amount.
5. Create the order record.
6. Insert order items with original name and price snapshots.
7. Create the initial order status history record.
8. Convert the active cart into a completed cart.
9. Commit all operations in a database transaction.

Never trust prices or totals submitted by the client.

**Get Orders**

`GET /orders?page=1&limit=10&status=pending`

Results must be filtered according to the authenticated user's role and permissions.

**Get Order Details**

`GET /orders/:id`

Returns order information, customer details where authorized, restaurant information, order items, delivery information, and payment status.

**Get Order Status History**

`GET /orders/:id/status-history`

Returns the order's historical status changes.

**Update Order Status**

`PATCH /orders/:id/status`

```json
{
  "status": "preparing",
  "note": "Food preparation started"
}
```

Supported order statuses:

- `pending`
- `confirmed`
- `preparing`
- `ready_for_pickup`
- `out_for_delivery`
- `delivered`
- `cancelled`

The backend must validate allowed status transitions.

**Cancel Order**

`PATCH /orders/:id/cancel`

```json
{
  "reason": "Customer changed their mind"
}
```

Customers can cancel only eligible orders. Restaurant owners can reject incoming orders by applying the appropriate authorized cancellation transition and recording the reason.

---

### 10.10 Delivery Agent Management

| Method | Endpoint | Access |
|---|---|---|
| GET | `/deliveries/profile` | Delivery Agent |
| PATCH | `/deliveries/profile` | Delivery Agent |
| PATCH | `/deliveries/availability` | Delivery Agent |
| GET | `/deliveries/available` | Approved Delivery Agent |
| GET | `/deliveries/my` | Delivery Agent |
| POST | `/deliveries/:id/accept` | Delivery Agent |
| PATCH | `/deliveries/:id/status` | Assigned Agent |
| PATCH | `/deliveries/:id/location` | Assigned Agent |
| GET | `/deliveries/:id/location` | Authorized Participants |
| POST | `/deliveries/:orderId/assign` | Admin |
| GET | `/admin/delivery-agents` | Admin |
| PATCH | `/admin/delivery-agents/:id/approve` | Admin |

**Get Delivery Agent Profile**

`GET /deliveries/profile`

**Update Delivery Agent Profile**

`PATCH /deliveries/profile`

```json
{
  "vehicle_type": "Motorcycle",
  "vehicle_number": "DHAKA-METRO-12345"
}
```

**Update Availability**

`PATCH /deliveries/availability`

```json
{
  "is_available": true
}
```

**Get Available Deliveries**

`GET /deliveries/available?page=1&limit=10`

Returns eligible delivery assignments available for approved agents.

**Get My Deliveries**

`GET /deliveries/my?page=1&limit=10&status=accepted`

**Accept Delivery Assignment**

`POST /deliveries/:id/accept`

The assignment must be accepted atomically to prevent multiple agents from accepting the same assignment.

**Update Delivery Status**

`PATCH /deliveries/:id/status`

```json
{
  "status": "picked_up"
}
```

Supported assignment statuses:

- `assigned`
- `accepted`
- `picked_up`
- `in_transit`
- `delivered`
- `cancelled`

**Update Delivery Location**

`PATCH /deliveries/:id/location`

```json
{
  "latitude": 23.8759,
  "longitude": 90.3795
}
```

**Get Latest Delivery Location**

`GET /deliveries/:id/location`

**Assign Delivery Agent**

`POST /deliveries/:orderId/assign`

```json
{
  "delivery_agent_id": "DELIVERY_AGENT_UUID"
}
```

**Get Delivery Agents (Admin)**

`GET /admin/delivery-agents?page=1&limit=10`

**Approve Delivery Agent**

`PATCH /admin/delivery-agents/:id/approve`

Only approved delivery agents can receive delivery assignments.

---

### 10.11 Payment Management

| Method | Endpoint | Access |
|---|---|---|
| POST | `/payments` | Order Owner |
| GET | `/payments/:id` | Order Owner / Admin |
| GET | `/orders/:orderId/payments` | Order Owner / Admin |
| POST | `/payments/webhook` | Payment Provider |

**Create Payment**

`POST /payments`

```json
{
  "order_id": "ORDER_UUID",
  "payment_method": "card"
}
```

**Get Payment Details**

`GET /payments/:id`

**Get Order Payment History**

`GET /orders/:orderId/payments`

**Payment Webhook**

`POST /payments/webhook`

The webhook must verify the payment provider's signature and transaction information before updating payment records.

Supported payment statuses:

- `pending`
- `successful`
- `failed`
- `refunded`

Payment and order payment statuses must be synchronized according to the payment result.

Implement idempotency to prevent duplicate payment processing.

---

### 10.12 Review Management

| Method | Endpoint | Access |
|---|---|---|
| POST | `/orders/:orderId/reviews` | Eligible Customer |
| GET | `/restaurants/:restaurantId/reviews` | Public |
| PATCH | `/reviews/:id` | Review Owner |
| DELETE | `/reviews/:id` | Review Owner / Admin |

**Create Review**

`POST /orders/:orderId/reviews`

```json
{
  "rating": 5,
  "comment": "Excellent food and delivery service"
}
```

**Get Restaurant Reviews**

`GET /restaurants/:restaurantId/reviews?page=1&limit=10`

**Update Review**

`PATCH /reviews/:id`

```json
{
  "rating": 4,
  "comment": "Good food and service"
}
```

**Delete Review**

`DELETE /reviews/:id`

Business rules:

- Only customers who completed an eligible order can submit a review.
- One review is allowed per order.
- Customers can manage only their own reviews.

---

### 10.13 API Endpoint Summary

| Module | Number of Endpoints |
|---|---:|
| Authentication | 3 |
| User Profile | 2 |
| Restaurant Management | 8 |
| Menu Category Management | 5 |
| Menu Item Management | 5 |
| Address Management | 6 |
| Cart Management | 5 |
| Order Management | 6 |
| Delivery Management | 12 |
| Payment Management | 4 |
| Review Management | 4 |
| **Total** | **60** |

These are planned API endpoints. The actual implementation may evolve as the application develops.

### 10.14 API Implementation Rules

1. Every protected endpoint must verify JWT authentication.
2. Role-based access control must be implemented for all restricted operations.
3. Resource ownership must be checked before reading, updating, or deleting private resources.
4. All request bodies and query parameters must be validated using Zod.
5. All database queries must use parameterized SQL.
6. Order creation must use PostgreSQL transactions.
7. Payment webhooks must verify provider signatures.
8. Delivery assignment acceptance must prevent concurrent duplicate acceptance.
9. Order and delivery status transitions must be validated by the backend.
10. Pagination must be implemented for collection endpoints.
11. Historical order item names and prices must remain unchanged.
12. API responses must follow the standard success and error response formats.
13. Sensitive information, including password hashes and payment secrets, must never be returned to clients.
14. Socket.IO events must enforce the same authorization rules as REST APIs.

All endpoints must be documented and tested using Postman or Swagger/OpenAPI before production deployment.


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
