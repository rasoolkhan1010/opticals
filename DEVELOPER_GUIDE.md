# Optical Care - End-to-End Developer Documentation

Welcome to the **Optical Care** e-commerce project. This document provides a complete technical overview of the project structure, features, and how to manage it as a developer.

---

## 1. Project Overview
This is a full-stack e-commerce application built for optical stores. It includes a customer-facing shop, an admin dashboard for inventory management, and a specialized "White Label" system for rebranding the entire site for different clients.

### Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, Framer Motion (animations), TanStack Query (data fetching).
- **Backend**: Node.js, Express.js.
- **Database**: PostgreSQL with Drizzle ORM.
- **Authentication**: Session-based auth with `express-session` and `memorystore`.

---

## 2. Key Features

### A. Customer Storefront
- **Home**: Dynamic hero section and featured products.
- **Shop**: Filterable product grid (by category, brand, price).
- **Cart**: Local state management for shopping basket.
- **Checkout**: Simulated checkout with contact information.
- **Contact**: Form that triggers a WhatsApp message directly to the store.

### B. Admin Dashboard (`/admin`)
- **Login**: `admin` / `opticals2026`.
- **Inventory**: Full CRUD (Create, Read, Update, Delete) for eyewear products.
- **Orders**: View customer orders and contact details.
- **Messages**: Review inquiries sent via the contact form.

### C. White Label System (`/custom`)
- **Login**: `master` / `white_label_2026`.
- **Branding**: Change the Store Name instantly.
- **Theming**: Live-update the Primary, Secondary, and Accent colors (using HSL values) across the whole site.
- **Persistence**: Branding changes are stored in the database and applied globally via CSS variables.

---

## 3. Directory Structure

- `client/`: React frontend.
  - `src/pages/`: All main views (Home, Shop, Admin, etc.).
  - `src/components/`: Reusable UI components (Buttons, Cards, Layout).
  - `src/hooks/`: Custom React hooks for API interactions.
  - `src/store/`: Zustand state management for the cart.
- `server/`: Express backend.
  - `routes.ts`: API endpoint definitions and business logic.
  - `storage.ts`: Database abstraction layer (CRUD functions).
  - `db.ts`: PostgreSQL connection setup.
- `shared/`: Shared code between frontend and backend.
  - `schema.ts`: Database tables and validation rules (Zod).
  - `routes.ts`: Unified API contract.

---

## 4. How Customization Works
The project uses CSS Variables for theming. When the "Master" user saves new colors in the `/custom` page:
1. The backend updates the `site_settings` table.
2. The `Navbar` component (rendered on every page) fetches these settings.
3. The `Navbar` uses a `useEffect` to update `--primary`, `--secondary`, and `--accent` variables on the `document.documentElement`.
4. Tailwind classes like `bg-primary` automatically reflect the new color.

---

## 5. Local Setup
1. Run `npm install`.
2. Create a `.env` file with `DATABASE_URL` and `SESSION_SECRET`.
3. Run `npm run db:push` to set up the database tables.
4. Run `npm run dev` to start the project.

---

## 6. Deployment
The project is ready for **Railway** or **Render**.
- **Build Command**: `npm run build`
- **Start Command**: `npm run start`
- **Required Env Vars**: `DATABASE_URL`, `SESSION_SECRET`.

---

## 7. Troubleshooting
- **Database Errors**: Ensure you've run `npm run db:push`.
- **Login Loops**: Clear browser cookies or check if `SESSION_SECRET` is set correctly.
- **Color Format**: Use HSL format (e.g., `180 80% 25%`) in the Custom page for best results.
