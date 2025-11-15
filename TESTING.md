# Testing Guide

## Local Testing Instructions

### 1. Install Dependencies

**Backend:**

```powershell
cd backend
npm install
```

**Frontend:**

```powershell
cd frontend
npm install
```

Or use the quick setup script:

```powershell
.\setup.ps1
```

### 2. Start Backend Server

```powershell
cd backend
npm start
```

Expected output:

```
Connected to SQLite database
Feedbacks table ready
Server is running on port 5000
```

The backend API will be available at: `http://localhost:5000`

### 3. Start Frontend Application

Open a new terminal:

```powershell
cd frontend
npm start
```

The frontend will automatically open at: `http://localhost:3000`

### 4. Test the Application

#### Test 1: Submit Feedback

1. Fill in the feedback form:
   - Name: Test User
   - Email: <test@example.com>
   - Message: This is a test feedback
   - Rating: 5 stars

2. Click "Submit Feedback"
3. ✅ Success message should appear
4. ✅ Form should reset
5. ✅ New feedback should appear in the table
6. ✅ Analytics should update

#### Test 2: Validate Form Fields

1. Try submitting with empty name → Should show error
2. Try submitting with empty email → Should show error
3. Try submitting with empty message → Should show error
4. ✅ All validations working

#### Test 3: Rating System

1. Adjust rating slider from 1 to 5
2. ✅ Stars should update dynamically
3. ✅ Rating number should display correctly
4. Submit feedbacks with different ratings
5. ✅ Color coding should work (blue=positive, red=negative)

#### Test 4: Analytics Dashboard

1. Submit multiple feedbacks with different ratings
2. ✅ Total Feedbacks count should increase
3. ✅ Average Rating should calculate correctly
4. ✅ Positive Count (4-5 stars) should be accurate
5. ✅ Negative Count (1-2 stars) should be accurate

#### Test 5: Feedback Table

1. ✅ All feedbacks should display in table
2. ✅ Newest feedback should appear first
3. ✅ Date/time should format correctly
4. ✅ Rating badges should show correct colors
5. ✅ Table should be responsive

### 5. Test API Endpoints Directly

Using PowerShell or Postman:

#### GET all feedbacks

```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/feedback" -Method Get
```

#### POST new feedback

```powershell
$body = @{
    name = "API Test User"
    email = "apitest@example.com"
    message = "Testing via API"
    rating = 4
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/feedback" -Method Post -Body $body -ContentType "application/json"
```

#### GET statistics

```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/stats" -Method Get
```

### 6. Test Error Handling

#### Backend Not Running

1. Stop the backend server
2. Try submitting feedback
3. ✅ Error message should appear: "Failed to load feedbacks..."

#### Invalid Data

```powershell
# Test with missing name
$invalidBody = @{
    email = "test@example.com"
    message = "Test"
    rating = 5
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/feedback" -Method Post -Body $invalidBody -ContentType "application/json"
```

✅ Should return 400 error with message "Name is required"

## Browser Testing

Test in multiple browsers:

- [ ] Chrome
- [ ] Firefox
- [ ] Edge
- [ ] Safari (if available)

## Responsive Testing

Test at different screen sizes:

- [ ] Mobile (375px)
- [ ] Tablet (768px)
- [ ] Desktop (1440px)

## Database Verification

The SQLite database file `feedback.db` will be created in the `backend` folder.

View database contents:

```powershell
cd backend
sqlite3 feedback.db "SELECT * FROM feedbacks;"
```

Or use a SQLite viewer like DB Browser for SQLite.

## Performance Testing

1. Submit 50+ feedbacks to test with larger dataset
2. ✅ Table should render smoothly
3. ✅ Analytics should calculate quickly
4. ✅ No memory leaks

## Expected Test Results

### Successful Tests

- ✅ All forms validate properly
- ✅ API endpoints respond correctly
- ✅ Data persists in database
- ✅ Analytics calculate accurately
- ✅ UI is responsive and attractive
- ✅ Error handling works as expected

### Known Limitations

- Database is local (SQLite file)
- No pagination (loads all feedbacks)
- No authentication
- No real-time updates (requires manual refresh)

## Troubleshooting

### Port Already in Use

If port 5000 or 3000 is in use:

Backend:

```powershell
$env:PORT=5001
npm start
```

Frontend - update `.env`:

```
REACT_APP_API_URL=http://localhost:5001
```

### CORS Errors

Ensure backend CORS is configured correctly in `server.js`

### Database Locked

Close all connections to `feedback.db` and restart backend

## Ready for Deployment?

Once all tests pass:

1. ✅ Commit code to GitHub
2. ✅ Follow DEPLOYMENT.md checklist
3. ✅ Test deployed version thoroughly
4. ✅ Submit GitHub repo + live URLs

---

**Happy Testing! 🚀**
