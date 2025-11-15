# 📊 Feedback Management Dashboard

A full-stack feedback management system that allows users to submit feedback, view all feedbacks, and analyze insights such as positive vs. negative ratings.

## 🚀 Features

### Frontend

- ✅ Feedback form with fields: Name, Email, Message, and Rating (1-5)
- ✅ Real-time analytics cards showing:
  - Total feedbacks
  - Average rating
  - Positive reviews (4-5 stars)
  - Negative reviews (1-2 stars)
- ✅ Responsive feedback table displaying all submissions
- ✅ Modern, gradient-based UI design

### Backend

- ✅ RESTful API with Express.js
- ✅ POST `/api/feedback` - Submit new feedback
- ✅ GET `/api/feedback` - Fetch all feedbacks
- ✅ GET `/api/stats` - Get analytics data
- ✅ Input validation for all fields
- ✅ CORS enabled for cross-origin requests

### Database

- ✅ SQLite database with persistent storage
- ✅ Schema: id, name, email, message, rating, createdAt
- ✅ Automatic timestamp creation

## 🛠️ Tech Stack

**Frontend:**

- React 18
- Axios for API calls
- CSS3 with gradients and animations

**Backend:**

- Node.js
- Express.js
- SQLite3
- CORS middleware

**Database:**

- SQLite (local file-based)

## 📦 Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Start the server:

```bash
npm start
```

For development with auto-restart:

```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

The frontend will run on `http://localhost:3000`

## 🌐 Deployment

### Backend Deployment (Render)

1. Push your code to GitHub
2. Go to [Render](https://render.com) and create a new Web Service
3. Connect your GitHub repository
4. Configure:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment Variables:**
     - `NODE_ENV=production`
     - `PORT=10000`

5. Deploy and copy the URL

**Database Note:** SQLite database persists during service uptime but is reset on redeployments (Render free tier limitation). For production with persistent data, consider upgrading to Render paid tier or use an external database.

### Frontend Deployment (Vercel)

1. Go to [Vercel](https://vercel.com)
2. Import your GitHub repository
3. Configure:
   - **Root Directory:** `frontend`
   - **Build Command:** `npm run build`
   - **Output Directory:** `build`
   - **Environment Variable:**
     - `REACT_APP_API_URL` = your Render backend URL

4. Deploy

### Alternative: Netlify for Frontend

1. Go to [Netlify](https://netlify.com)
2. Drag and drop the `frontend/build` folder after running:

```bash
cd frontend
npm run build
```

3. Update environment variables in Netlify dashboard

## 📁 Project Structure

```
project/
├── backend/
│   ├── server.js           # Main Express server
│   ├── database.js         # SQLite database configuration
│   ├── package.json        # Backend dependencies
│   ├── .env                # Environment variables
│   ├── .gitignore          # Git ignore rules
│   ├── vercel.json         # Vercel deployment config
│   └── render.yaml         # Render deployment config
│
└── frontend/
    ├── public/
    │   └── index.html      # HTML template
    ├── src/
    │   ├── components/
    │   │   ├── FeedbackForm.js      # Feedback submission form
    │   │   ├── FeedbackForm.css
    │   │   ├── FeedbackTable.js     # Feedback display table
    │   │   ├── FeedbackTable.css
    │   │   ├── Analytics.js         # Analytics dashboard
    │   │   └── Analytics.css
    │   ├── App.js          # Main app component
    │   ├── App.css         # Main app styles
    │   ├── index.js        # React entry point
    │   └── index.css       # Global styles
    ├── package.json        # Frontend dependencies
    ├── .env                # Local API URL
    ├── .env.production     # Production API URL
    ├── .gitignore          # Git ignore rules
    └── netlify.toml        # Netlify deployment config
```

## 🔌 API Endpoints

### POST /api/feedback

Submit new feedback

**Request Body:**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Great service!",
  "rating": 5
}
```

**Response:**

```json
{
  "message": "Feedback submitted successfully",
  "id": 1
}
```

### GET /api/feedback

Fetch all feedbacks

**Response:**

```json
{
  "feedbacks": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "message": "Great service!",
      "rating": 5,
      "createdAt": "2025-11-15T10:30:00.000Z"
    }
  ]
}
```

### GET /api/stats

Get analytics statistics

**Response:**

```json
{
  "totalFeedbacks": 10,
  "averageRating": 4.2,
  "positiveCount": 7,
  "negativeCount": 2
}
```

## 🎨 Features Breakdown

### Analytics Dashboard

- **Total Feedbacks:** Displays count of all submissions
- **Average Rating:** Calculated average of all ratings
- **Positive Reviews:** Count of ratings 4-5 stars
- **Negative Reviews:** Count of ratings 1-2 stars

### Feedback Form

- Name validation (required, non-empty)
- Email validation (required, valid email format)
- Message validation (required, non-empty)
- Rating slider (1-5 stars with visual feedback)
- Real-time star display
- Success/error messages

### Feedback Table

- Sortable by date (newest first)
- Color-coded ratings
- Responsive design
- Formatted timestamps
- Hover effects

## 🔒 Data Validation

The backend validates:

- Name: Required, non-empty string
- Email: Required, non-empty string
- Message: Required, non-empty string
- Rating: Required, integer between 1-5

## 🚧 Future Enhancements (Bonus Features)

- [ ] Search and filter by rating
- [ ] Export feedbacks to CSV
- [ ] Basic authentication for dashboard
- [ ] Pagination for large datasets
- [ ] Email notifications on new feedback
- [ ] Dark mode toggle
- [ ] Advanced analytics charts

## 📄 License

MIT License - Feel free to use this project for learning and development.

## 👨‍💻 Developer

Built with ❤️ as a full-stack development assessment project.

---

**Duration:** Completed within 2-hour timeframe  
**Last Updated:** November 15, 2025
