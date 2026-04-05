# Backend Setup and Integration Guide

## Overview

Your Optical Care website now has a persistent backend system for storing customization settings. This means all changes made in the CustomPage admin panel will be saved to the server and persist across browser refreshes and across all users' views.

## Architecture

### Backend Server (`server.ts`)
- **Framework**: Express.js
- **Port**: 3001
- **Storage**: JSON file (`settings.json`)
- **Purpose**: Provides REST API endpoints for reading and writing site settings

### Frontend Integration
- **Location**: `client/src/hooks/use-settings.ts`
- **Method**: React Query for data fetching and caching
- **API Calls**: Uses `/api/settings` endpoints via Vite proxy

### Data Storage
- **File**: `settings.json` (root directory)
- **Format**: JSON
- **Content**: All site customization settings (colors, text, social media, etc.)

## How It Works

### Data Flow for Reading Settings

```
1. Component calls useSettings() hook
   ↓
2. React Query calls fetch('/api/settings')
   ↓
3. Vite dev server proxies to localhost:3001
   ↓
4. Express server reads settings.json
   ↓
5. Server returns JSON to frontend
   ↓
6. Component renders with live data
```

### Data Flow for Saving Settings

```
1. User modifies settings in CustomPage
   ↓
2. Form submission calls useUpdateSettings().mutate()
   ↓
3. Mutation sends POST to /api/settings with new data
   ↓
4. Vite dev server proxies to localhost:3001
   ↓
5. Express server updates settings.json
   ↓
6. Server returns confirmation
   ↓
7. React Query invalidates cache and refetches
   ↓
8. All components automatically update with new settings
```

## Running the Application

### Development Mode (Both Server & Client)

```bash
npm run dev
```

This single command will:
- Start the Express backend server on port 3001
- Start the Vite dev server on port 5173
- Enable automatic code reloading for both

### Alternative: Run Separately

**Terminal 1 - Backend:**
```bash
npm run dev:server
```

**Terminal 2 - Frontend:**
```bash
npm run dev:client
```

### Production Build

```bash
npm run build
```

This creates optimized bundles in the `dist/` directory.

## Available API Endpoints

### GET /api/settings
Retrieves all current customization settings.

**Response:**
```json
{
  "id": "default",
  "storeName": "Optical Care",
  "storeDescription": "Your eye care solution",
  "address": "123 Main St",
  "city": "Malakpet",
  "state": "TS",
  "zipCode": "12345",
  "phone": "+91-XXXXXXXXXX",
  "email": "info@opticalcare.com",
  "whatsappNumber": "+91-XXXXXXXXXX",
  "openingHours": "10:00 AM",
  "closingHours": "6:00 PM",
  "closedDays": "Sunday",
  "footerText": "© 2024 Optical Care. All rights reserved.",
  "primaryColor": "#3B82F6",
  "secondaryColor": "#8B5CF6",
  "accentColor": "#EC4899",
  "facebook": "https://facebook.com/opticalcare",
  "instagram": "https://instagram.com/opticalcare",
  "twitter": "https://twitter.com/opticalcare",
  "linkedIn": "https://linkedin.com/company/opticalcare"
}
```

### POST /api/settings
Updates customization settings. Only provides the fields you want to update.

**Request Body (partial update):**
```json
{
  "storeName": "New Store Name",
  "primaryColor": "#FF5733"
}
```

**Response:** Same as GET /api/settings with all fields including updates

## Settings Fields

| Field | Type | Purpose | Example |
|-------|------|---------|---------|
| `storeName` | string | Business name displayed in header/footer | "Optical Care" |
| `storeDescription` | string | Business tagline or description | "Your trusted eye care partner" |
| `address` | string | Street address | "123 Main St" |
| `city` | string | City name | "Malakpet" |
| `state` | string | State/Province | "Telangana" |
| `zipCode` | string | Postal code | "12345" |
| `phone` | string | Business phone number | "+91-XXXXXXXXXX" |
| `email` | string | Business email | "info@opticalcare.com" |
| `whatsappNumber` | string | WhatsApp business number | "+91-XXXXXXXXXX" |
| `openingHours` | string | Store opening time | "10:00 AM" |
| `closingHours` | string | Store closing time | "6:00 PM" |
| `closedDays` | string | Days when closed | "Sunday" |
| `footerText` | string | Footer copyright text | "© 2024 Optical Care" |
| `primaryColor` | string | Primary theme color | "#3B82F6" |
| `secondaryColor` | string | Secondary theme color | "#8B5CF6" |
| `accentColor` | string | Accent theme color | "#EC4899" |
| `facebook` | string | Facebook URL | "https://facebook.com/opticalcare" |
| `instagram` | string | Instagram URL | "https://instagram.com/opticalcare" |
| `twitter` | string | Twitter/X URL | "https://twitter.com/opticalcare" |
| `linkedIn` | string | LinkedIn URL | "https://linkedin.com/company/opticalcare" |

## Where Settings Are Used

### Navbar (`client/src/components/layout/Navbar.tsx`)
- Displays `storeName` and `city`

### Footer (`client/src/components/layout/Footer.tsx`)
- Displays all contact information
- Shows social media links (if URLs provided)
- Shows footer text and copyright

### CustomPage (`client/src/pages/CustomPage.tsx`)
- Allows editing all settings via admin panel
- Provides color preview with HSL format
- Form validation before saving

### Cart Page (`client/src/pages/Cart.tsx`)
- Uses `whatsappNumber` for order messages

### Contact Page (`client/src/pages/Contact.tsx`)
- Uses `phone` and `address` information
- Uses `whatsappNumber` for message sending

### Home Page (`client/src/pages/Home.tsx`)
- Uses `storeName` from settings

## Development Workflow

### Making Changes to Pages

1. **Edit the page component** (e.g., `CustomPage.tsx`)
2. **Use the `useSettings()` hook** to get current settings
3. **Use the `useUpdateSettings()` hook** to save changes
4. **Changes are automatically synced** across the app

### Example Usage in Components

```typescript
import { useSettings, useUpdateSettings } from '@/hooks/use-settings';

export function MyComponent() {
  // Get current settings
  const { data: settings, isLoading } = useSettings();
  
  // Get mutation for updating
  const { mutate: updateSettings, isPending } = useUpdateSettings();
  
  const handleSave = (newData) => {
    updateSettings(newData, {
      onSuccess: () => {
        toast.success("Settings updated!");
      },
    });
  };

  return (
    // Your component JSX
  );
}
```

## Troubleshooting

### Server won't start
- Check if port 3001 is already in use
- Verify Express is installed: `npm list express`
- Check server.ts for syntax errors

### API calls failing
- Ensure the backend server is running
- Check browser console for network errors
- Verify Vite proxy is configured in vite.config.ts

### Settings not persisting
- Check if `settings.json` file exists
- Verify Express has write permissions to root directory
- Check server console for error messages

### CORS errors
- These should be handled by Vite proxy in development
- For production, configure CORS in server.ts

## File Structure

```
optical-care/
  ├── server.ts              # Express backend server
  ├── settings.json          # Persistent settings storage
  ├── vite.config.ts         # Includes API proxy config
  ├── package.json           # Updated with express dependency
  └── client/
      └── src/
          ├── hooks/
          │   └── use-settings.ts  # API integration hook
          ├── pages/
          │   ├── CustomPage.tsx    # Admin customizer
          │   ├── Navbar.tsx        # Uses dynamic storeName
          │   ├── Footer.tsx        # Uses dynamic settings
          │   ├── Cart.tsx          # Uses whatsappNumber
          │   └── Contact.tsx       # Uses contact info
          └── ...
```

## Next Steps

1. **Run the development server**: `npm run dev`
2. **Navigate to CustomPage**: Admin will need to login
3. **Make changes**: Edit colors, text, social media, etc.
4. **Save changes**: Click save button
5. **Verify persistence**: Refresh the page - settings should remain
6. **Check other pages**: Navbar/Footer should automatically update

## Security Notes

⚠️ **Important for Production:**
- The current setup allows any user to modify settings
- Implement proper authentication before production
- Use environment variables for sensitive data
- Consider adding request validation middleware
- Implement CORS properly for production domain

## Questions?

Refer to:
- [DEVELOPER_GUIDE.md](DEVELOPER_GUIDE.md) - General development guide
- [LOCAL_SETUP.md](LOCAL_SETUP.md) - Local environment setup
- Express.js documentation: https://expressjs.com
- React Query documentation: https://tanstack.com/query
