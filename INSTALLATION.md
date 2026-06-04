# 📦 Installation Guide

Complete step-by-step installation guide for the EMF Theory PWA.

## 🖥️ System Requirements

### Minimum Requirements
- **OS**: Windows 10/11, macOS 10.14+, Linux (Ubuntu 18.04+)
- **RAM**: 2GB minimum
- **Disk Space**: 100MB
- **Browser**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

### Software Requirements
- **Node.js**: Version 14.0.0 or higher
- **npm**: Version 6.0.0 or higher

## 📥 Step-by-Step Installation

### 1. Check Node.js Installation

Open your terminal/command prompt and run:

```bash
node --version
npm --version
```

If not installed, download from: https://nodejs.org/

### 2. Download the Project

**Option A: Clone from Git (if available)**
```bash
git clone https://github.com/your-username/emf-theory.git
cd emf-theory
```

**Option B: Extract from ZIP**
- Extract the ZIP file to your desired location
- Open terminal in the extracted folder

### 3. Install Dependencies

```bash
npm install
```

This will install:
- express (^4.18.2)
- compression (^1.7.4)
- helmet (^7.1.0)
- nodemon (^3.0.2) - dev only

### 4. Generate PWA Icons

1. Open `create-icons.html` in your browser
2. Click "Generate Icons" button
3. Download all generated icons
4. Create `icons/` folder in project root
5. Save all downloaded icons to `icons/` folder

### 5. Start the Server

**Production Mode:**
```bash
npm start
```

**Development Mode (auto-reload):**
```bash
npm run dev
```

### 6. Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

## 🌐 Alternative: Run Without Node.js

If you want to run without a server (limited PWA features):

1. Simply open `index.html` in your browser
2. Note: Service Worker and some PWA features won't work with file:// protocol

## 📱 Installing as Mobile/Desktop App

### Windows Desktop

1. Open the app in **Chrome** or **Edge**
2. Click the **install icon** in the address bar (⊕)
3. Or click the **"Install App"** button (bottom-right)
4. Confirm installation
5. App will appear on your desktop and Start Menu

### macOS Desktop

1. Open the app in **Chrome**
2. Click the **install icon** in the address bar
3. Or go to: **Chrome Menu → Install EMF Theory**
4. App will appear in Applications folder

### Android Mobile

1. Open the app in **Chrome**
2. Tap **"Install App"** button (bottom-right)
3. Or tap **menu (⋮) → Add to Home screen**
4. Confirm installation
5. App icon will appear on home screen

### iOS (iPhone/iPad)

1. Open the app in **Safari** (must use Safari)
2. Tap the **Share button** (square with arrow)
3. Scroll and tap **"Add to Home Screen"**
4. Name the app and tap "Add"
5. App icon will appear on home screen

## 🔧 Troubleshooting

### Port Already in Use

If port 3000 is busy, change it in `server.js`:
```javascript
const PORT = 3001; // Change to any available port
```

### Dependencies Installation Failed

Try:
```bash
npm cache clean --force
npm install
```

### Icons Not Showing

1. Make sure `icons/` folder exists
2. Generate icons using `create-icons.html`
3. Check file names match manifest.json

### Service Worker Not Registering

1. Ensure you're using **http://localhost** not file://
2. Check browser console for errors
3. Try clearing cache: **Ctrl+Shift+Delete**

### PWA Install Button Not Appearing

- Use **Chrome**, **Edge**, or **Samsung Internet**
- Safari uses "Add to Home Screen" instead
- Must be served over HTTPS (localhost is exempt)

## 🚀 Production Deployment

### Using Custom Domain

1. Get a hosting service (Heroku, Vercel, Netlify, etc.)
2. Update `manifest.json` with your domain
3. Ensure HTTPS is enabled
4. Deploy using your platform's instructions

### Environment Variables

Create `.env` file for production:
```
PORT=3000
NODE_ENV=production
```

## 🔄 Updating the App

### Pull Latest Changes
```bash
git pull origin main
npm install
npm start
```

### Update Service Worker
Change version in `service-worker.js`:
```javascript
const CACHE_NAME = 'emf-theory-v1.0.1'; // Increment version
```

## 💾 Backup & Data

### Backup Your Changes
```bash
git add .
git commit -m "Your changes"
git push
```

### Reset to Original
```bash
git reset --hard origin/main
npm install
```

## 📊 Monitoring

### Check Server Status
```bash
curl http://localhost:3000/api/status
```

### View Logs
Server logs appear in terminal where you ran `npm start`

## 🔐 Security Notes

1. **Never commit** `.env` files with secrets
2. Use **HTTPS** in production
3. Keep dependencies updated: `npm audit`
4. Enable **helmet** security headers (already configured)

## 🆘 Getting Help

### Command Not Found?

**Windows:**
```cmd
where node
where npm
```

**macOS/Linux:**
```bash
which node
which npm
```

If missing, reinstall Node.js.

### Still Having Issues?

1. Check `README.md` for more info
2. Look for similar issues online
3. Check browser console (F12)
4. Verify all files are present

## ✅ Verification Checklist

- [ ] Node.js and npm installed
- [ ] Dependencies installed (`node_modules/` exists)
- [ ] Icons generated and in `icons/` folder
- [ ] Server starts without errors
- [ ] App loads in browser
- [ ] All sections visible and working
- [ ] Simulator interactive and functional
- [ ] Install button appears (on supported browsers)

## 🎉 Success!

Once everything is working:
- The server will display a success message
- Visit http://localhost:3000
- You should see the EMF Theory landing page
- Install button should appear in bottom-right
- All simulator features should work

---

**Need more help?** Check README.md or open an issue on GitHub.

*Installation Guide v1.0.0*
