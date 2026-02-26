## Packages
zustand | State management for the shopping cart
framer-motion | Beautiful page transitions and scroll animations
react-hook-form | Form state management
@hookform/resolvers | Zod validation for forms

## Notes
- Theme is Clean, Professional, Blue/Green for an Optical Store
- Cart state is persisted to localStorage using Zustand's persist middleware
- Admin Dashboard is protected via simple cookie/session auth mapped to /api/admin/*
- Products use standard Unsplash optical placeholder images if the database seed lacks them
- Use TanStack Query for all data fetching and mutations
