# Firebase Setup for Optical Care

## Quick Setup (5 minutes)

### 1. Create Firebase Project

1. Go to https://firebase.google.com/
2. Click **"Get Started"** → **"Create a project"**
3. Project name: `optical-care` (or your choice)
4. Disable Google Analytics
5. Click **"Create project"** and wait for it to complete

### 2. Create Firestore Database

1. In Firebase Console, click **"Firestore Database"** (left menu)
2. Click **"Create Database"**
3. Choose **"Start in test mode"** (for development)
4. Select region closest to you (e.g., `us-central1`)
5. Click **"Create"**

### 3. Get Server Credentials (for backend)

1. Click **⚙️ (Settings icon) → Project Settings**
2. Go to **"Service Accounts"** tab
3. Click **"Generate new private key"**
4. Save the JSON file somewhere safe
5. **Copy these 3 values:**
   - `project_id`
   - `private_key` (entire key including `-----BEGIN PRIVATE KEY-----`)
   - `client_email`

### 4. Get Client Credentials (for frontend)

Still in Project Settings:
1. Go to **"General"** tab
2. Scroll to **"Your apps"** section
3. If no app yet, click **"</>"** (Web icon) → Register app
4. App name: `optical-care-web`
5. **Copy the config object** with these values:
   - `apiKey`
   - `authDomain`
   - `projectId`
   - `storageBucket`
   - `messagingSenderId`
   - `appId`

### 5. Create `.env.local` File

In your project root (same folder as `server.ts`), create `.env.local`:

```env
# Firebase Backend (server.ts)
FIREBASE_PROJECT_ID=your_project_id_here
FIREBASE_PRIVATE_KEY=your_private_key_here_with_newlines
FIREBASE_CLIENT_EMAIL=your_client_email_here

# Firebase Frontend (React)
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain_here
VITE_FIREBASE_PROJECT_ID=your_project_id_here
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket_here
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id_here
VITE_FIREBASE_APP_ID=your_app_id_here
```

### 6. Test Locally

```bash
npm run dev
```

Go to http://localhost:5173 and test:
1. Edit settings in CustomPage
2. Click Save
3. Refresh page
4. Changes should still be there!

---

## Environment Variables Explained

### Backend (server.ts)
- Uses `FIREBASE_PROJECT_ID`, `FIREBASE_PRIVATE_KEY`, `FIREBASE_CLIENT_EMAIL`
- These authenticate your backend with Firebase Admin SDK
- **Keep these secret!** Never commit `.env.local`

### Frontend (React)
- Uses `VITE_FIREBASE_*` variables
- These are public (safe to expose in browser)
- Prefixed with `VITE_` so Vite exposes them

---

## Firestore Structure

Your data in Firebase will be organized like this:

```
Firestore
└── settings (collection)
    └── default (document)
        ├── storeName: "Optical Care"
        ├── city: "Malakpet"
        ├── address: "..."
        └── ... (all your settings)
```

---

## What Happens When You Deploy to Vercel

1. You add environment variables to Vercel dashboard
2. Vercel injects them at build/runtime
3. Backend connects to Firebase: ✅
4. Frontend connects to Firebase: ✅
5. Settings persist in cloud: ✅

---

## Troubleshooting

### "Invalid service account"
- Make sure you copied the entire `private_key` including `-----BEGIN...` and `-----END...`
- Replace literal `\n` with actual newlines if needed

### "Firebase not initialized"
- Check all environment variables are set
- Restart your dev server after adding `.env.local`

### "Permission denied" error
- Your Firestore is in test mode - it should allow read/write
- Check Firebase Console → Firestore → Rules

---

## Next Steps

1. ✅ Install packages (done)
2. ⏳ Prepare Firebase project and get credentials
3. ⏳ Create `.env.local` with your credentials
4. ⏳ Run `npm run dev` and test
5. ⏳ Deploy to Vercel (see VERCEL_DEPLOYMENT_GUIDE.md)

**Do steps 2-3 now, then tell me when you have the credentials!**
