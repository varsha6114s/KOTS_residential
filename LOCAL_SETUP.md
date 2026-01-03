# Local Development Setup Guide

This guide describes how to run the Residential Renting Portal locally using VS Code.

## 📂 Project Structure Note
The project is located inside the **`residential renting`** folder.
*   If your terminal prompt ends in `KOTS`, you need to enter the project folder first:
    ```bash
    cd "residential renting"
    ```
*   **Tip**: It is easiest to open the `residential renting` folder directly in VS Code (`File > Open Folder...`).

## Prerequisites

1.  **Node.js**: [Download & Install](https://nodejs.org/) (v16+)
2.  **Python**: [Download & Install](https://www.python.org/) (v3.8+)
3.  **PostgreSQL Database**:
    *   **Option A (Recommended)**: Use Docker.
    *   **Option B**: Install PostgreSQL locally.

---

## Step 1: Start the Database

The application requires a PostgreSQL database running on port `5432`.

### Option A: Using Docker (Easier)
Run this command in your terminal to start a standard Postgres container:
```bash
docker run --name rental-db -e POSTGRES_PASSWORD=postgres -p 5432:5432 -d postgres
```

### Option B: Local Installation
If you installed PostgreSQL locally, ensure the service is running. You should have a superuser `postgres` with password `postgres`. If your password differs, you will need to edit `backend/setup_postgres.py`.

---

## Step 2: Initialize Database Schemas

1.  Open VS Code terminal (`Ctrl+` `).
2.  Ensure you are in the project folder:
    ```bash
    cd "residential renting"  # Only if you are currently in KOTS
    cd backend
    ```
3.  Create a virtual environment (if not already active):
    ```bash
    python3 -m venv venv
    source venv/bin/activate  # On Windows: venv\Scripts\activate
    ```
4.  Install Python dependencies:
    ```bash
    pip install -r requirements.txt
    ```
5.  Run the setup script:
    ```bash
    python setup_postgres.py
    ```
    *You should see "✅ PostgreSQL setup completed successfully!"*

---

## Step 3: Run the Backend API

1.  Make sure you are in `backend/` and your virtual environment is active.
2.  Start the Flask server:
    ```bash
    python app.py
    ```
    *Server will start at `http://localhost:5000`*

---

## Step 4: Run the Frontend Application

1.  Open a **new** terminal split in VS Code (`Cmd+\` or `Ctrl+\`).
2.  Navigate to the directory:
    ```bash
    cd ..                     # Go back to 'residential renting' root if needed
    cd frontend
    ```
3.  Install JavaScript dependencies:
    ```bash
    npm install
    ```
4.  Start the Angular development server:
    ```bash
    npm start
    ```
5.  Open your browser to `http://localhost:4200`.

---

## Summary of Ports
- **Frontend**: `http://localhost:4200`
- **Backend API**: `http://localhost:5000`
- **Database**: `localhost:5432`
