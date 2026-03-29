# METRO Cash & Carry Clone - Full Stack E-Commerce

A professional, full-stack e-commerce application modeled after the **METRO Cash & Carry** shopping experience. This project features a dual-frontend architecture, separating the customer shopping experience from the administrative management tools.

---

## 🚀 Project Overview

This repository contains a complete e-commerce ecosystem:
- **Customer Frontend**: A high-performance shopping portal with product search, filtering, and checkout.
- **Admin Portal**: A secure, dedicated dashboard for inventory control, order monitoring, and revenue tracking.
- **Backend API**: A robust Node.js/Express service powered by Prisma ORM and PostgreSQL.
- **Infrastructure**: Fully containerized using Docker for reliable deployment.

## 🛠️ Tech Stack

- **Frontend**: React.js, Tailwind CSS, Lucide Icons, Axios.
- **Backend**: Node.js, Express.js, JWT Authentication, Bcrypt.js.
- **Database**: PostgreSQL with Prisma ORM.
- **DevOps**: Docker, Docker Compose.

---

## 📂 Repository Structure

```text
Metro/
├── backend/           # Express API & Prisma Schema
├── frontend/          # Customer-facing shopping site (Port 3000)
├── admin-frontend/    # Dedicated Admin Dashboard (Port 3005)
└── docker-compose.yml # Main orchestration file
```

---

## 🚦 Getting Started

### Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.
- [Node.js](https://nodejs.org/) (for local development only).

### Installation & Deployment

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd Metro
   ```

2. **Launch the entire stack**:
   ```bash
   docker-compose up -d --build
   ```

3. **Access the applications**:
   - **Customer Portal**: [http://localhost:3000](http://localhost:3000)
   - **Admin Portal**: [http://localhost:3005](http://localhost:3005)
   - **API Documentation**: [http://localhost:5000](http://localhost:5000)

---

## 🔐 Administrative Access

To access the Admin Portal, you must register an account using the **Authorized Secret Key**:
`METRO_ADMIN_2025`

---

## ✨ Key Features

### For Customers
- ✅ **Hero Banner**: High-impact promotional section.
- ✅ **Smart Search**: Real-time product filtering by name and category.
- ✅ **Inventory Sync**: Products automatically show "Out of Stock" when inventory hits zero.
- ✅ **Secure Checkout**: Support for Cash on Delivery (COD) and Simulated Card Payments.
- ✅ **Order History**: Personal ledger to track past purchases.

### For Administrators
- ✅ **Inventory Dashboard**: Real-time stats on stock levels and active items.
- ✅ **Product Control**: Add, update, and soft-delete products.
- ✅ **Order Ledger**: Monitor global customer orders and logistics info.
- ✅ **Revenue Tracking**: Instant overview of total sales performance.

---

## 🛡️ Security
- **JWT Protection**: All sensitive API routes require valid token authorization.
- **Role-Based Access**: Strict separation between USER and ADMIN permissions.
- **Soft Deletion**: Products are hidden from users but preserved in the database for order integrity.

---

*Developed with focus on efficiency, reliability, and professional UI/UX standards.*
