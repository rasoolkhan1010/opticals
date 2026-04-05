# Complete Vercel Deployment Guide for Optical Care

## ⚠️ IMPORTANT: Current Setup Issue

Your app uses `settings.json` for persistence, which **won't work on Vercel** because:

```
Vercel = Serverless Architecture (functions restart frequently)
  ↓
File systems are ephemeral (temporary - files deleted on restart)
  ↓
settings.json changes are lost after each deployment
```

### Solutions (Pick One)

| Solution | Cost | Setup Time | Best For |
|----------|------|-----------|----------|
| **[Option A] Firestore/Firebase** | Free tier available | 10 mins | Quick & easy |
| **[Option B] MongoDB Atlas** | Free tier available | 15 mins | Scalable |
| **[Option C] Supabase (PostgreSQL)** | Free tier available | 15 mins | Full SQL |
| **[Option D] Vercel KV (Redis)** | Paid (starts $0.20/day) | 5 mins | Simple key-value |
| **[Option E] Traditional VPS** | $5-50/month | 30 mins | Full control |

---

## OPTION A: Firebase (Easiest - Recommended for Start)

### Step 1: Set Up Firebase

1. Go to https://firebase.google.com/
2. Click **"Get Started"** or **"Go to console"**
3. Click **"Create Project"**
4. Enter project name: `optical-care`
5. Disable Google Analytics (optional)
6. Click **"Create Project"**

### Step 2: Create Firestore Database

1. In Firebase Console, click **"Firestore Database"**
2. Click **"Create Database"**
3. Choose **"Start in test mode"** (for development)
4. Select region closest to your users
5. Click **"Create"**

### Step 3: Get Credentials

1. Click **⚙️ (Settings) → Project Settings**
2. Scroll to **"Your apps"** section
3. Click **"</>"** (Web app icon)
4. Register app: `optical-care-web`
5. Copy the config object - you'll need it soon

### Step 4: Update Your Backend

Install Firebase package:
```bash
npm install firebase-admin
```

Replace `server.ts` with this:

```typescript
import express from 'express';
import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const app = express();
app.use(express.json());
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') res.sendStatus(200);
  else next();
});

// Initialize Firebase (use environment variables on Vercel)
const serviceAccount = {
  project_id: process.env.FIREBASE_PROJECT_ID,
  private_key: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  client_email: process.env.FIREBASE_CLIENT_EMAIL,
};

initializeApp({
  credential: cert(serviceAccount),
  projectId: process.env.FIREBASE_PROJECT_ID,
});

const db = getFirestore();

// GET settings
app.get('/api/settings', async (req, res) => {
  try {
    const doc = await db.collection('settings').doc('default').get();
    if (doc.exists) {
      res.json(doc.data());
    } else {
      res.json({ storeName: 'Optical Care' }); // default
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST settings
app.post('/api/settings', async (req, res) => {
  try {
    await db.collection('settings').doc('default').set(req.body, { merge: true });
    const doc = await db.collection('settings').doc('default').get();
    res.json(doc.data());
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
```

### Step 5: Update Frontend

Install Firebase client:
```bash
npm install firebase
```

Create `client/src/lib/firebase.ts`:

```typescript
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
```

Update `client/src/hooks/use-settings.ts`:

```typescript
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { SiteSettings } from "@shared/schema";

export function useSettings() {
  return useQuery({
    queryKey: ["settings"],
    queryFn: async () => {
      const response = await fetch("/api/settings");
      if (!response.ok) throw new Error("Failed to fetch settings");
      return response.json();
    },
    retry: 1,
  });
}

export function useUpdateSettings() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (updates: Partial<Omit<SiteSettings, "id">>) => {
      const response = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      if (!response.ok) throw new Error("Failed to update settings");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["settings"] });
    },
  });
}
```

### Step 6: Add Environment Variables

Local `.env.local`:
```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

---

## Deploy to Vercel (All Options)

### Step 1: Prepare Your Repo

Push code to GitHub:
```bash
git init
git add .
git commit -m "Ready for deployment"
git remote add origin https://github.com/YOUR_USERNAME/optical-care.git
git branch -M main
git push -u origin main
```

### Step 2: Create `vercel.json`

```json
{
  "version": 2,
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "env": {
    "FIREBASE_PROJECT_ID": "@firebase_project_id",
    "FIREBASE_PRIVATE_KEY": "@firebase_private_key",
    "FIREBASE_CLIENT_EMAIL": "@firebase_client_email"
  },
  "functions": {
    "server.ts": {
      "runtime": "nodejs18.x"
    }
  }
}
```

### Step 3: Deploy to Vercel

1. Go to https://vercel.com/
2. Click **"New Project"**
3. Import your GitHub repository
4. Click **"Import"**
5. Add environment variables:
   - Go to **Settings → Environment Variables**
   - Add your Firebase credentials
6. Click **"Deploy"**

---

## OPTION B: MongoDB Atlas (Traditional Database)

### Step 1: Create MongoDB Atlas Account

1. Go to https://www.mongodb.com/cloud/atlas
2. Click **"Try Free"**
3. Create account and verify email
4. Create organization and project
5. Click **"Build a Database"**
6. Select **"M0 Free"** tier
7. Choose cloud provider and region
8. Create cluster

### Step 2: Set Up Database

1. Wait for cluster deployment (5-10 mins)
2. Click **"Connect"**
3. Create database user (username/password)
4. Get connection string

### Step 3: Update Backend

```bash
npm install mongoose
```

Update `server.ts`:

```typescript
import express from 'express';
import mongoose from 'mongoose';

const app = express();
app.use(express.json());

// CORS
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') res.sendStatus(200);
  else next();
});

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI);

const settingsSchema = new mongoose.Schema({
  storeName: String,
  storeDescription: String,
  address: String,
  city: String,
  phone: String,
  email: String,
  primaryColor: String,
  // ... all your fields
}, { timestamps: true });

const Settings = mongoose.model('Settings', settingsSchema);

// GET settings
app.get('/api/settings', async (req, res) => {
  try {
    let settings = await Settings.findOne({});
    if (!settings) {
      settings = await Settings.create({ storeName: 'Optical Care' });
    }
    res.json(settings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST settings
app.post('/api/settings', async (req, res) => {
  try {
    let settings = await Settings.findOne({});
    if (settings) {
      Object.assign(settings, req.body);
      await settings.save();
    } else {
      settings = await Settings.create(req.body);
    }
    res.json(settings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`✅ Server on port ${PORT}`));
```

### Step 4: Deploy

Same as Option A, but add environment variable:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/opticalcare
```

---

## OPTION C: Keep Using settings.json (NOT Recommended for Vercel)

If you absolutely want to use `settings.json`, you need a **traditional VPS**, not Vercel:

### Free/Cheap VPS Options:

| Provider | Cost | Setup |
|----------|------|-------|
| **Railway.app** | Free tier + pay-as-you-go | Very easy |
| **Render.com** | Free tier available | Very easy |
| **Heroku** | Paid (but simplest) | Easy |
| **DigitalOcean** | $4-6/month | Moderate |

### Deploy to Railway.app (Easiest for Node.js)

1. Go to https://railway.app/
2. Click **"Start a New Project"**
3. Select **"Deploy from GitHub"**
4. Connect GitHub and select your repo
5. Add `PORT` environment variable
6. Click **"Deploy"**

Done! Your app runs with persistent file storage.

---

## Quick Comparison

```
Need Database?       → Firebase, MongoDB, Supabase
Want Simplest?       → Firebase
Want Traditional DB? → MongoDB, Supabase
Want File Storage?   → Railway, Render (not Vercel)
Want Most Control?   → VPS (DigitalOcean, Linode)
```

---

## Step-by-Step Deployment Checklist

- [ ] Choose persistence option (Firebase recommended)
- [ ] Set up database/service
- [ ] Get credentials and connection strings
- [ ] Update `server.ts` with new database code
- [ ] Create `.env` files with credentials
- [ ] Test locally: `npm run dev`
- [ ] Push to GitHub
- [ ] Go to Vercel/Railway/Render
- [ ] Connect GitHub repository
- [ ] Add environment variables
- [ ] Deploy
- [ ] Test live website
- [ ] Make changes in CustomPage
- [ ] Verify changes persist after refresh

---

## Troubleshooting

### "Environment variables not found"
- Check Vercel/Railway Settings
- Make sure variable names match exactly
- Restart deployment after adding variables

### "API calls failing"
- Check server logs in deployment platform
- Verify database credentials
- Check CORS settings

### "Changes not persisting"
- Verify database is connected
- Check that POST request succeeded
- Look at server console for errors

---

## Which Option Should You Choose?

**I recommend: Firebase (Option A)**

Why?
- ✅ Free tier is generous
- ✅ Easiest to set up
- ✅ Automatic scaling
- ✅ Easy to add authentication later
- ✅ Great for learning

If you want traditional database feel: **MongoDB (Option B)**

If you want simplest file-based setup: **Railway.app with your current code**

---

Ready to proceed with any option? Let me know which one you prefer!
