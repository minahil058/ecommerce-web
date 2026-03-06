# Backend API Endpoints

This file documents all available API endpoints for the FOREVER ecommerce backend.

## Base URL
`http://localhost:5000/api`

---

## Health Check
- **GET** `/health` - Check if server is running

---

## Authentication Routes
- **POST** `/auth/register` - Register new user
- **POST** `/auth/login` - Login user
- **POST** `/auth/logout` - Logout user
- **GET** `/auth/profile` - Get user profile (protected)

---

## Product Routes
- **GET** `/products` - Get all products
- **GET** `/products/:id` - Get single product
- **POST** `/products` - Create product (admin only)
- **PUT** `/products/:id` - Update product (admin only)
- **DELETE** `/products/:id` - Delete product (admin only)

---

## Order Routes
- **GET** `/orders` - Get user orders (protected)
- **GET** `/orders/:id` - Get single order (protected)
- **POST** `/orders` - Create new order (protected)
- **PUT** `/orders/:id` - Update order status (admin only)

---

## User Routes
- **GET** `/users/profile` - Get user profile (protected)
- **PUT** `/users/profile` - Update user profile (protected)
- **GET** `/users` - Get all users (admin only)
