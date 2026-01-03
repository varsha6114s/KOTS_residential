# Residential Rental Portal - Unified Angular & Flask

> **Full-Stack Web Application** for managing residential rental properties with Angular 20, Flask, PostgreSQL, and Docker.

[![Angular](https://img.shields.io/badge/Angular-20-red)](https://angular.io/)
[![Flask](https://img.shields.io/badge/Flask-3.0-green)](https://flask.palletsprojects.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14-blue)](https://www.postgresql.org/)

---

## 🎯 Project Overview

A comprehensive residential rental management system featuring a unified frontend for both Tenants and Administrators.

### **Key Features**
- 🏠 **Single Angular Application**: Unified `frontend` handling both User and Admin routes.
- 🔐 **Role-Based Access**:
  - **Residents**: Browse units, view amenities, book residences, track booking status.
  - **Admins**: Dashboard statistics, manage units/towers, approve/reject bookings.
- ⚡ **Real-Time Updates**: Immediate UI feedback for booking status and property availability.
- 🐳 **Docker Ready**: Simplified deployment.
- 🛡️ **Secure Auth**: JWT-based authentication for all protected routes.

---

## 🚀 Quick Start

### **Option 1: Docker (Recommended)**
```bash
# Start all services
docker-compose up --build

# Access Application:
# Frontend: http://localhost:4200 (or 4202 if port busy)
# Backend API: http://localhost:5000
```

### **Option 2: Local Development**

#### **1. Database Setup**
```bash
cd backend
python setup_postgres.py  # Creates database 'residential_rental' and user
```

#### **2. Backend (Flask)**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
# Runs on http://localhost:5000
```

#### **3. Frontend (Angular)**
```bash
cd frontend
npm install
npm start
# Runs on http://localhost:4200
```

---

## 👤 Default Credentials

### **Admin Portal** (`/login` -> Admin Dashboard)
- **Email:** `admin@kots.com`
- **Password:** `admin123`

### **Tenant Portal** (`/login` -> User Dashboard)
- **Email:** `rahul@example.com` (or create new account)
- **Password:** `password123`

---

## 🏗️ Project Structure

```
residential renting/
├── backend/                    # Flask API
│   ├── models.py              # SQLAlchemy Models (User, Unit, Booking, etc.)
│   ├── routes/                # API Blueprints (auth, units, bookings)
│   ├── app.py                 # App Entry Point
│   └── ...
├── frontend/                   # Unified Angular App
│   ├── src/app/
│   │   ├── components/        # Components (home, dashboard, admin, etc.)
│   │   ├── services/          # Services (auth, unit, booking)
│   │   └── ...
├── docker-compose.yml          # Container Orchestration
└── README.md                   # Documentation
```

---

## 📝 License
This project is part of the Zeno Talent Internship Program.
