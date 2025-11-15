# Deployment Guide - Render (Backend) + Vercel (Frontend)

Complete step-by-step guide to deploy the Feedback Management Dashboard.

## Prerequisites

- GitHub account
- Render account (free tier available)
- Vercel account (free tier available)
- Code pushed to GitHub repository

---

## 🚀 Backend Deployment on Render

### Step 1: Prepare GitHub Repository

1. Ensure all code is committed and pushed to GitHub
2. Verify `backend/` folder contains:
   - `server.js`
   - `database.js`
   - `package.json`
   - `render.yaml`

### Step 2: Create Render Web Service

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub account if not already connected
4. Select your repository

### Step 3: Configure Render Service

**Basic Settings:**
- **Name:** `feedback-backend` (or your preferred name)
- **Region:** Choose closest to your users
- **Branch:** `main` (or your default branch)
- **Root Directory:** `backend`
- **Runtime:** `Node`
- **Build Command:** `npm install`
- **Start Command:** `npm start`

**Environment Variables:**
Add these in the Render dashboard:
```
NODE_ENV=production
PORT=10000
```

**Note:** Render automatically provides a PORT, but setting it explicitly ensures compatibility.

### Step 4: Deploy

1. Click **"Create Web Service"**
2. Wait for deployment to complete (usually 2-5 minutes)
3. Once deployed, copy your backend URL (e.g., `https://feedback-backend.onrender.com`)

### Step 5: Test Backend

Test your backend API:
```bash
# Health check
curl https://your-backend.onrender.com/

# Test feedback endpoint
curl -X POST https://your-backend.onrender.com/api/feedback \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","message":"Test message","rating":5}'
```

**Important Notes:**
- Render free tier services spin down after 15 minutes of inactivity
- First request after spin-down may take 30-60 seconds
- Database is stored in the `data/` directory (persists between deployments)

---

## 🎨 Frontend Deployment on Vercel

### Step 1: Prepare Frontend

1. Ensure `frontend/vercel.json` exists (already created)
2. Verify `frontend/package.json` has build script

### Step 2: Create Vercel Project

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"Add New..."** → **"Project"**
3. Import your GitHub repository
4. Select the repository

### Step 3: Configure Vercel Project

**Project Settings:**
- **Framework Preset:** Create React App
- **Root Directory:** `frontend`
- **Build Command:** `npm run build` (auto-detected)
- **Output Directory:** `build` (auto-detected)
- **Install Command:** `npm install` (auto-detected)

**Environment Variables:**
Add this in the Vercel dashboard:
```
REACT_APP_API_URL=https://your-backend.onrender.com
```

**⚠️ IMPORTANT:** Replace `your-backend.onrender.com` with your actual Render backend URL from Step 4 above.

### Step 4: Deploy

1. Click **"Deploy"**
2. Wait for build to complete (usually 1-3 minutes)
3. Once deployed, Vercel will provide a URL (e.g., `https://your-project.vercel.app`)

### Step 5: Update Backend CORS (if needed)

If you encounter CORS errors, the backend is already configured to allow:
- All Vercel domains (`.vercel.app`)
- Localhost (for development)
- All origins (for flexibility)

If you want to restrict CORS to only your Vercel URL, update `backend/server.js`:
```javascript
const allowedOrigins = [
  'https://your-project.vercel.app',
  'https://your-custom-domain.com'
];
```

---

## ✅ Post-Deployment Checklist

### Backend Testing

- [ ] Health check endpoint works: `GET /`
- [ ] Submit feedback: `POST /api/feedback`
- [ ] Fetch feedbacks: `GET /api/feedback`
- [ ] Get stats: `GET /api/stats`
- [ ] CORS headers allow frontend requests

### Frontend Testing

- [ ] Frontend loads without errors
- [ ] Analytics cards display correctly
- [ ] Can submit feedback form
- [ ] Feedback table shows submissions
- [ ] Stats update after submission
- [ ] No CORS errors in browser console

### Integration Testing

- [ ] Submit feedback from frontend → appears in backend
- [ ] Analytics update in real-time
- [ ] All API calls succeed
- [ ] Error messages display correctly

---

## 🔧 Troubleshooting

### Backend Issues

**Problem:** Backend returns 502 or times out
- **Solution:** Check Render logs, ensure `npm start` command is correct
- **Solution:** Verify PORT environment variable is set

**Problem:** Database errors
- **Solution:** Database is created automatically on first run
- **Solution:** Check Render logs for database initialization errors

**Problem:** CORS errors
- **Solution:** Backend already configured for Vercel domains
- **Solution:** Check browser console for specific CORS error

### Frontend Issues

**Problem:** API calls fail
- **Solution:** Verify `REACT_APP_API_URL` environment variable is set correctly
- **Solution:** Ensure backend URL includes `https://` protocol
- **Solution:** Check backend is running and accessible

**Problem:** Build fails on Vercel
- **Solution:** Check build logs in Vercel dashboard
- **Solution:** Ensure all dependencies are in `package.json`
- **Solution:** Verify Node.js version compatibility

**Problem:** Blank page after deployment
- **Solution:** Check browser console for errors
- **Solution:** Verify `vercel.json` rewrite rules are correct
- **Solution:** Ensure `build` folder is generated correctly

---

## 📝 Environment Variables Summary

### Backend (Render)
```
NODE_ENV=production
PORT=10000
```

### Frontend (Vercel)
```
REACT_APP_API_URL=https://your-backend.onrender.com
```

---

## 🔄 Updating Deployments

### Update Backend
1. Push changes to GitHub
2. Render automatically redeploys (or manually trigger in dashboard)
3. Check deployment logs

### Update Frontend
1. Push changes to GitHub
2. Vercel automatically redeploys
3. Check deployment logs

---

## 🌐 Custom Domains (Optional)

### Render Custom Domain
1. Go to Render service settings
2. Add custom domain
3. Update DNS records as instructed

### Vercel Custom Domain
1. Go to Vercel project settings
2. Add domain
3. Update DNS records as instructed
4. Update `REACT_APP_API_URL` if needed

---

## 📊 URLs to Document

After deployment, document these URLs:

- **GitHub Repository:** `https://github.com/yourusername/your-repo`
- **Backend URL (Render):** `https://your-backend.onrender.com`
- **Frontend URL (Vercel):** `https://your-project.vercel.app`

---

## 🎉 Success!

Your Feedback Management Dashboard is now live! Users can:
- Submit feedback through the form
- View all feedbacks in the table
- See real-time analytics and statistics

---

**Last Updated:** Ready for production deployment
**Status:** ✅ Fully configured for Render + Vercel
