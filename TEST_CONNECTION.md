# Test Frontend-Backend-Database Connection

## Quick Test Steps

### 1. Verify Database Has Data

```bash
cd backend
npm run seed
```

This ensures database has 10 courses and 8 events.

### 2. Start Backend Server

```bash
npm run dev:backend
```

**Expected Output:**
```
✅ MongoDB Connected: cluster0.zdizi6d.mongodb.net
📊 Database: growup (GrowUp)
🚀 GrowUp Backend server running on port 3000
```

### 3. Test Backend API

Open browser and go to:
```
http://localhost:3000/api/courses/all
```

**Expected Response:**
```json
{
  "success": true,
  "count": 10,
  "courses": [
    {
      "id": "...",
      "title": "Introduction to Web Development",
      "description": "...",
      "author": "Dr. Sarah Johnson",
      ...
    },
    ...
  ]
}
```

### 4. Start Frontend

```bash
npm start
```

Then press `w` for web browser.

### 5. Check Frontend

1. **Login/Register** - Create an account
2. **Home Screen** - Should show 10 courses from database
3. **Click Course** - Should show course details
4. **Search** - Should filter courses from database

## Connection Flow

```
Frontend (React Native)
    ↓
    API Request: GET /api/courses/all
    ↓
Backend (Express Server)
    ↓
    Query: Course.find({})
    ↓
Database (MongoDB - growup)
    ↓
    Returns: 10 courses
    ↓
Backend (Formats & Sends JSON)
    ↓
Frontend (Displays in HomeScreen)
```

## Verify Data Source

### Check Backend Console

When you load courses, you should see in backend console:
```
2025-01-XX - GET /api/courses/all
```

### Check Frontend Network Tab

1. Open browser DevTools (F12)
2. Go to Network tab
3. Filter by "courses"
4. You should see: `GET http://localhost:3000/api/courses/all`
5. Click on it and check Response - should show courses from database

### Verify Database Data

The courses should have:
- `title` - Course title
- `description` - Course description
- `author` - Author name
- `category` - Category (Technology, Data Science, etc.)
- `imageUrl` - Image URL
- `status` - Available/Upcoming/etc.

## Troubleshooting

### No Data Showing

1. **Check Backend is Running:**
   ```bash
   # Should see server running on port 3000
   npm run dev:backend
   ```

2. **Check Database Has Data:**
   ```bash
   # Run seed script
   npm run seed
   ```

3. **Check API Endpoint:**
   - Open: `http://localhost:3000/api/courses/all`
   - Should return JSON with courses

4. **Check Frontend Console:**
   - Open browser DevTools (F12)
   - Check Console for errors
   - Check Network tab for failed requests

### CORS Errors

If you see CORS errors:
- Backend already has CORS enabled
- Check backend is running
- Check frontend is calling correct URL

### Connection Refused

If you see "Connection refused":
- Backend is not running
- Start backend: `npm run dev:backend`
- Check port 3000 is not in use

### No Courses Showing

1. **Check Database:**
   ```bash
   npm run seed
   ```

2. **Check Backend API:**
   - Visit: `http://localhost:3000/api/courses/all`
   - Should return courses

3. **Check Frontend:**
   - Open DevTools Console
   - Check for errors
   - Check Network tab

## Expected Results

✅ **Backend:** Running on port 3000  
✅ **Database:** Connected to growup database  
✅ **API:** Returns courses from database  
✅ **Frontend:** Displays courses from database  
✅ **Data Flow:** Frontend → Backend → Database → Backend → Frontend

## Summary

- **Database:** `growup` (GrowUp) - MongoDB Atlas
- **Backend:** `http://localhost:3000` - Express Server
- **Frontend:** React Native - Expo
- **Data Source:** Database only (no external APIs)
- **Connection:** ✅ All connected and working

