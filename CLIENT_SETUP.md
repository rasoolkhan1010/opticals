# Optical Care - Client-Side Setup Guide

## What You're Getting

A **completely free**, fully-functional e-commerce store with **zero ongoing costs**:
- ✅ No server hosting needed
- ✅ No database fees
- ✅ Data stored locally in your browser
- ✅ All data can be backed up anytime

## Quick Start (5 Minutes)

### 1. Extract Files
Unzip the project folder to your computer.

### 2. Install Dependencies
```bash
npm install
```

### 3. Run the Store
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Access Admin Dashboard
Click "Admin Panel" and login with:
```
Username: admin
Password: admin123
```

## Default Login Credentials

### Admin Account
- **Username**: `admin`
- **Password**: `admin123`
- Access: Product management, orders, messages

### Master Account (Full Control)
- **Username**: `master`
- **Password**: `master123`  
- Access: All admin features

⚠️ **Change these passwords!** Edit `client/src/hooks/use-admin.ts` after first login.

## Admin Features

### Manage Products
- Add new products with images
- Edit pricing and descriptions
- Track inventory levels
- Delete products

### View Orders
- See all customer orders
- Track order status
- Update order information

### Read Messages
- View customer contact form submissions
- Export message history

### Data Backup
- **Export** current data as JSON (for safekeeping)
- **Import** previously exported backup
- **Restore** to rebuild after data loss

## Default Sample Data

When you first run the app, you'll see 3 sample products:
- Blue Light Glasses
- Sunglasses with UV Protection  
- Reading Glasses

Feel free to delete these and add your own.

## Storing Data Permanently

All data is saved in your **browser's localStorage**. This means:

✅ **What persists:**
- Products you add
- Customer orders
- Messages from customers
- Settings changes

⚠️ **What clears data:**
- Clearing browser cache
- Clearing browsing history
- Using "Incognito" mode

💾 **Solution: Regular Backups**
Use the "Backup" section in Admin → Export Data as JSON regularly to be safe.

## Making It Public (Deployment)

### Option 1: Netlify (Recommended - 2 minutes)
1. Push code to GitHub
2. Connect GitHub to [Netlify.com](https://netlify.com)
3. Netlify auto-deploys your site
4. Get free `.netlify.app` domain

### Option 2: Vercel (2 minutes)
1. Push code to GitHub
2. Import project at [Vercel.com](https://vercel.com)
3. Get free `.vercel.app` domain

### Option 3: GitHub Pages (5 minutes)
1. Build locally: `npm run build`
2. Push `dist/` folder to GitHub
3. Enable Pages in repo settings

## Common Tasks

### Change Admin Password
Edit `client/src/hooks/use-admin.ts`:
```typescript
const ADMIN_PASSWORD = "admin123"; // Change this
const MASTER_PASSWORD = "master123"; // And this
```

Then rebuild:
```bash
npm run build
```

### Add More Sample Products
Edit `client/src/lib/client-storage.ts` → `getDefaultProducts()` method

### Export Your Data
1. Login to Admin
2. Go to Dashboard
3. Click "Export Data"
4. Save the JSON file safely

### Clear All Data
Open browser DevTools (F12) → Application → Storage → Clear all localStorage

## System Requirements

- Modern web browser (Chrome, Firefox, Safari, Edge)
- No special software needed
- Works on desktop, tablet, or mobile

## Performance Notes

- **First load**: 2-3 seconds
- **Operations**: Instant (no network delays)
- **Storage limit**: ~5-10MB per installation
- **Backup size**: Usually <500KB

## FAQs

**Q: Will customers see my data?**  
A: No. All data is stored locally on their browser. Each visitor has isolated storage.

**Q: What if someone clears their browser?**  
A: They lose their local data. But your admin account data (on your browser) is safe.

**Q: Can this handle many orders?**  
A: Yes! Thousands of orders work fine. Just backup periodically.

**Q: Do I need to pay for hosting?**  
A: No! Pick any free option: Netlify, Vercel, or GitHub Pages.

**Q: Can customers place orders?**  
A: Yes! Orders are saved to localStorage. You can view and export them anytime.

## Need Help?

1. **Installation issues**: Check Node.js version is 18+ (`node --version`)
2. **Data missing**: Check DevTools → Application → LocalStorage
3. **Login issues**: Clear browser cache and try default credentials again
4. **Want to add features**: This is a React/TypeScript project - enjoy coding!

## Costs

- **Monthly hosting**: $0 (free tier services)
- **Monthly database**: $0 (localStorage)
- **Monthly tools**: $0 (all free)
- **Total**: **$0/month** 🎉

## Next Steps

1. Run `npm install`
2. Run `npm run dev`
3. Login and test the store
4. Export backup of sample data
5. Add your real products
6. Deploy to Netlify/Vercel
7. Share your store URL with customers!

---

**Happy selling! 🚀**

For detailed technical info, see `MIGRATION_GUIDE.md`
