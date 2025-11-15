# 🎯 Quick Start Guide

## One-Command Setup

```powershell
# Run this from the project directory
.\setup.ps1
```

## Manual Setup (If needed)

### Step 1️⃣: Install Backend

```powershell
cd backend
npm install
```

### Step 2️⃣: Install Frontend

```powershell
cd ..\frontend
npm install
```

### Step 3️⃣: Start Backend

```powershell
cd ..\backend
npm start
```

✅ Backend running at: <http://localhost:5000>

### Step 4️⃣: Start Frontend (New Terminal)

```powershell
cd frontend
npm start
```

✅ Frontend running at: <http://localhost:3000>

## 🎉 You're Ready

The application should automatically open in your browser at `http://localhost:3000`

## 📋 Test It Out

1. **Fill the feedback form:**
   - Name: John Doe
   - Email: <john@example.com>
   - Message: Great application!
   - Rating: 5 stars

2. **Click Submit** → See the magic happen! ✨

3. **Check the analytics:** Numbers update in real-time!

4. **View the table:** Your feedback appears instantly!

## 🚨 Troubleshooting

### Backend won't start?

```powershell
# Check if port 5000 is in use
Get-NetTCPConnection -LocalPort 5000 -ErrorAction SilentlyContinue
```

### Frontend won't start?

```powershell
# Check if port 3000 is in use
Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue
```

### Dependencies issue?

```powershell
# Clean install
rm -r node_modules
npm install
```

## 📚 More Information

- **Full Documentation:** See README.md
- **Testing Guide:** See TESTING.md
- **Deployment Guide:** See DEPLOYMENT.md
- **Project Summary:** See PROJECT_SUMMARY.md

---

**Happy Coding! 🚀**
