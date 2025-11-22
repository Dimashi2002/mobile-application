# Frontend-Backend-Database Connection Test

## Quick Test

### Step 1: Start Backend Server

```bash
npm run dev:backend
```

You should see:
```
✅ MongoDB Connected: cluster0.zdizi6d.mongodb.net
📊 Database: growup (GrowUp)
🚀 GrowUp Backend server running on port 3000
```

### Step 2: Test Backend API

Open in browser or use curl:
```
http://localhost:3000/api/courses/all
```

You should see JSON response with courses from database:
```json
{
  "success": true,
  "count": 10,
  "courses": [...]
}
```

### Step 3: Start Frontend

```bash
npm start
```

Then press `w` for web browser.

### Step 4: Check Frontend Console

Open browser DevTools (F12) and check:
- Network tab: Should see requests to `http://localhost:3000/api/courses/all`
- Console: Should see courses loading from database

## Troubleshooting

### Backend not connecting to database

1. Check `.env` file has correct `DATABASE_URL`
2. Verify database name is `/growup` in connection string
3. Check MongoDB Atlas network access allows your IP

### Frontend not loading data

1. Verify backend is running on port 3000
2. Check `frontend/src/services/api.js` has `BACKEND_URL = 'http://localhost:3000/api'`
3. Check browser console for CORS errors
4. Verify backend CORS is enabled

### No data showing

1. Run seed script: `npm run seed`
2. Check database has data: `http://localhost:3000/api/courses/all`
3. Verify frontend is calling correct endpoint

## Expected Flow

1. **Frontend** → Calls `http://localhost:3000/api/courses/all`
2. **Backend** → Receives request at `/api/courses/all`
3. **Backend** → Queries MongoDB `growup.courses` collection
4. **Database** → Returns courses data
5. **Backend** → Formats and sends JSON response
6. **Frontend** → Displays courses in HomeScreen

## Verification Checklist

- [ ] Backend server running on port 3000
- [ ] Database connected (check backend console)
- [ ] API endpoint working: `http://localhost:3000/api/courses/all`
- [ ] Frontend can access backend (check Network tab)
- [ ] Courses displaying in HomeScreen
- [ ] Data is from database (not external API)

