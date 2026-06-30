# Phase 6-8 Implementation Plan

This plan details the steps required to build the backend, the database, the admin panel, and to connect everything to the frontend to finalize the STYLESPHERE e-commerce platform.

## User Review Required

> [!IMPORTANT]
> **Database Requirement:** This plan involves setting up a PostgreSQL database. Please ensure you have a local PostgreSQL instance running, or let me know if you would prefer to use a cloud provider like Supabase or Neon.
> 
> **Admin Panel Location:** I propose building the Admin Panel inside the existing `apps/frontend` application under a protected `/admin` route to reuse the luxury styling components and save time. Let me know if you prefer a completely isolated `apps/admin` app.

## Proposed Architecture

1.  **Database ORM:** We will use **Prisma** to manage the PostgreSQL schema and generate a type-safe database client. It integrates seamlessly with Express.
2.  **Authentication:** JWT (JSON Web Tokens) will be used for stateless API authentication.
3.  **Backend Structure:** `apps/backend` will be structured with controllers, routes, and Prisma services.

## Phase 6: Backend APIs & Database

### 1. Database Schema (Prisma)
We will create a `schema.prisma` file with the following core entities:
*   `User`: id, email, passwordHash, name, role (USER, ADMIN)
*   `Product`: id, name, brand, category, subcategory, price, description, sizes, colors, images, stock, featured
*   `Order`: id, userId, total, status, shippingAddress
*   `OrderItem`: id, orderId, productId, quantity, price, size, color

### 2. Express Server Setup (`apps/backend`)
*   Install dependencies: `express`, `cors`, `dotenv`, `jsonwebtoken`, `bcryptjs`, `prisma`, `@prisma/client`.
*   Set up Express middleware (CORS, JSON parsing).

### 3. API Routes
*   **Auth:** `POST /api/auth/register`, `POST /api/auth/login`
*   **Products:** 
    *   `GET /api/products` (Support filtering by brand, category, search query)
    *   `GET /api/products/:id`
    *   `POST /api/products` (Admin only)
    *   `PUT /api/products/:id` (Admin only)
    *   `DELETE /api/products/:id` (Admin only)
*   **Orders:**
    *   `POST /api/orders` (Create checkout order)
    *   `GET /api/orders/my-orders` (User dashboard)
    *   `GET /api/orders` (Admin view all)

## Phase 7: Admin Panel

*   Add routes in `apps/frontend/src/App.jsx` under `/admin/*`.
*   Build an `AdminDashboard` component to view overall metrics.
*   Build a `ProductManager` component with a data table to view, add, edit, and delete products.
*   Ensure these routes are protected and only accessible to users with the `ADMIN` role.

## Phase 8: Polish & Connect

*   **Service Layer Update:** Update `ProductService.js` and create an `AuthService.js` in the frontend to switch `USE_MOCK = false`. Ensure they communicate with `http://localhost:5000/api`.
*   **Seeding:** Create a database seed script (`prisma/seed.js`) that automatically loads the mock products into the real PostgreSQL database on startup.
*   **End-to-End Test:** Run Vite and Express concurrently and verify a complete flow: Sign up -> Browse -> Cart -> Checkout -> Admin verification.

## Verification Plan

### Automated Steps
*   Run Prisma migrations to ensure the schema is valid.
*   Verify the Express server starts without crashing on port 5000.

### Manual Verification
*   You will be asked to create an account via the frontend, place an order, and verify that it appears correctly in your User Dashboard and the PostgreSQL database.
