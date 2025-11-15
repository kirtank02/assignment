# Feedback Management Backend

Express.js backend API for the Feedback Management Dashboard.

## Quick Start (Local Development)

1. Install dependencies: `npm install`
2. Start server: `npm start` (or `npm run dev` for auto-reload)
3. Server runs on `http://localhost:5000`

## Deployment to Render

This backend is configured for deployment on Render.

### Quick Deploy Steps:

1. Push code to GitHub
2. Go to [Render Dashboard](https://dashboard.render.com)
3. Create new Web Service
4. Connect GitHub repository
5. Configure:
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
6. Add Environment Variables:
   - `NODE_ENV=production`
   - `PORT=10000`
7. Deploy!

### Configuration Files:

- `render.yaml` - Render deployment configuration
- `server.js` - Main Express server with CORS configured for Vercel
- `database.js` - SQLite database with production path handling

### API Endpoints:

- `GET /` - Health check
- `POST /api/feedback` - Submit feedback
- `GET /api/feedback` - Get all feedbacks
- `GET /api/stats` - Get analytics statistics

### Environment Variables:

- `NODE_ENV` - Set to `production` for production
- `PORT` - Server port (Render provides this automatically)

See `../DEPLOYMENT.md` for detailed deployment instructions.
