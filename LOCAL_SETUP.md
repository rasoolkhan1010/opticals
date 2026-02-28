# Local Development for Optical Care

This guide helps you run the project on a local machine (Windows, macOS, or Linux).

## Prerequisites
1.  **Node.js**: Install Node.js (v20+) from [nodejs.org](https://nodejs.org/).
2.  **PostgreSQL**: Install and run a local PostgreSQL server.

## Setup Instructions

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Configure Environment Variables**
    Create a `.env` file in the root directory:
    ```env
    DATABASE_URL=postgresql://postgres:password@localhost:5432/optical_care
    SESSION_SECRET=a_long_random_string_here
    ```
    *Replace `postgres:password` with your local database credentials.*

3.  **Initialize Database Schema**
    ```bash
    npm run db:push
    ```

4.  **Run the Application**
    If you are on **Windows**, use the provided helper script to avoid environment variable errors:
    ```bash
    node scripts/dev-local.js
    ```
    On **macOS/Linux**, you can use the standard command:
    ```bash
    npm run dev
    ```

The app will be available at `http://localhost:5000`.

## Admin Credentials
- **Username**: `admin`
- **Password**: `opticals2026`
