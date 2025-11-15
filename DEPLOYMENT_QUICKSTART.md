# 🚀 Quick Deployment Guide

## Backend → Render (5 minutes)

1. **Go to Render:** https://dashboard.render.com
2. **New +** → **Web Service**
3. **Connect GitHub** → Select your repo
4. **Configure:**
   - Name: `feedback-backend`
   - Root Directory: `backend`
   - Build: `npm install`
   - Start: `npm start`
5. **Environment Variables:**
   ```
   NODE_ENV=production
   PORT=10000
   ```
6. **Deploy** → Copy URL (e.g., `https://feedback-backend.onrender.com`)

---

## Frontend → Vercel (3 minutes)

1. **Go to Vercel:** https://vercel.com/dashboard
2. **Add New** → **Project**
3. **Import GitHub** → Select your repo
4. **Configure:**
   - Root Directory: `frontend`
   - Framework: Create React App (auto-detected)
5. **Environment Variable:**
   ```
   REACT_APP_API_URL=https://your-backend.onrender.com
   ```
   ⚠️ Replace with your actual Render backend URL!
6. **Deploy** → Done! 🎉

---

## ✅ Test Your Deployment

1. Visit your Vercel frontend URL
2. Submit a test feedback
3. Check if it appears in the table
4. Verify analytics update

**That's it!** Your app is live. 🚀

---

## 📝 Important Notes

- **Render free tier:** Services spin down after 15 min inactivity (first request may be slow)
- **Database:** Persists during service uptime (data survives restarts, not redeployments)
- **CORS:** Already configured for Vercel domains
- **Environment Variables:** Must be set in both platforms' dashboards

---

## 🆘 Need Help?

See `DEPLOYMENT.md` for detailed troubleshooting and advanced configuration.

