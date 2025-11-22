# Frontend-Backend-Database Connection Setup ✅

## Connection Status: ✅ All Connected

### Database → Backend → Frontend Flow

```
MongoDB Database (growup)
    ↓
Backend API (Express - Port 3000)
    ↓
Frontend (React Native - Expo)
```

## What's Connected

### ✅ Database (MongoDB Atlas)
- **Database Name:** `growup` (GrowUp)
- **Connection:** `mongodb+srv://...@cluster0.zdizi6d.mongodb.net/growup`
- **Collections:**
  - `users` - User accounts
  - `courses` - 10 courses (from database)
  - `events` - 8 events (from database)
  - `favourites` - User saved items

### ✅ Backend (Express Server)
- **URL:** `http://localhost:3000`
- **API Endpoints:**
  - `GET /api/courses/all` - Get all courses from database
  - `GET /api/courses?q=query` - Search courses from database
  - `GET /api/courses/:id` - Get course details from database
  - `GET /api/events/all` - Get all events from database
  - `POST /api/auth/register` - Register user (saves to database)
  - `POST /api/auth/login` - Login user (from database)

### ✅ Frontend (React Native)
- **API Base URL:** `http://localhost:3000/api`
- **Data Source:** Backend API only (no external APIs)
- **Screens:**
  - HomeScreen - Displays courses from database
  - DetailsScreen - Shows course details from database
  - FavouritesScreen - Shows saved items

## How It Works

### 1. HomeScreen Loads Courses

**Frontend:**
```javascript
// HomeScreen.js
useEffect(() => {
  dispatch(fetchCourses('')); // Empty query = fetch all
}, [dispatch]);
```

**Redux Action:**
```javascript
// coursesSlice.js
fetchCourses → apiRequest('/courses/all')
```

**Backend:**
```javascript
// coursesController.js
GET /api/courses/all → Course.find({}) → MongoDB
```

**Database:**
```javascript
// Returns 10 courses from growup.courses collection
```

### 2. Search Courses

**Frontend:**
```javascript
// User types in search box
handleSearch() → dispatch(fetchCourses(query))
```

**Backend:**
```javascript
// coursesController.js
GET /api/courses?q=web → Course.find({ $or: [{title: /web/i}, ...] })
```

**Database:**
```javascript
// Returns matching courses from database
```

### 3. Course Details

**Frontend:**
```javascript
// User clicks course card
handleCoursePress(course) → navigation.navigate('Details', { course })
```

**Backend:**
```javascript
// coursesController.js
GET /api/courses/:id → Course.findById(id) → MongoDB
```

**Database:**
```javascript
// Returns course details from database
```

## Test Connection

### Step 1: Start Backend

```bash
npm run dev:backend
```

**Expected Output:**
```
✅ MongoDB Connected: cluster0.zdizi6d.mongodb.net
📊 Database: growup (GrowUp)
🚀 GrowUp Backend server running on port 3000
```

### Step 2: Test Backend API

Open browser:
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
      "category": "Technology",
      ...
    }
  ]
}
```

### Step 3: Start Frontend

```bash
npm start
```

Press `w` for web browser.

### Step 4: Verify Frontend

1. **Login/Register** - Create account (saves to database)
2. **Home Screen** - Should show 10 courses from database
3. **Click Course** - Should show details from database
4. **Search** - Should filter courses from database

## Verify Data Source

### Check Backend Console

When you load courses, you should see:
```
2025-01-XX - GET /api/courses/all
```

### Check Frontend Network Tab

1. Open browser DevTools (F12)
2. Go to Network tab
3. Filter by "courses"
4. You should see: `GET http://localhost:3000/api/courses/all`
5. Check Response - should show courses from database

### Verify Database

The courses should have:
- ✅ `title` - Course title
- ✅ `description` - Course description
- ✅ `author` - Author name
- ✅ `category` - Category (Technology, Data Science, etc.)
- ✅ `imageUrl` - Image URL
- ✅ `status` - Available/Upcoming/etc.
- ✅ `id` - MongoDB ObjectId

## Troubleshooting

### Backend Not Connecting to Database

1. Check `.env` file has correct `DATABASE_URL`
2. Verify database name is `/growup` in connection string
3. Check MongoDB Atlas network access allows your IP

### Frontend Not Loading Data

1. Verify backend is running on port 3000
2. Check `frontend/src/services/api.js` has `BACKEND_URL = 'http://localhost:3000/api'`
3. Check browser console for errors
4. Check Network tab for failed requests

### No Data Showing

1. **Check Database Has Data:**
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

### CORS Errors

- Backend already has CORS enabled
- Check backend is running
- Check frontend is calling correct URL

## Summary

✅ **Database:** `growup` (GrowUp) - MongoDB Atlas  
✅ **Backend:** `http://localhost:3000` - Express Server  
✅ **Frontend:** React Native - Expo  
✅ **Data Source:** Database only (no external APIs)  
✅ **Connection:** All connected and working  

## Next Steps

1. ✅ Start backend: `npm run dev:backend`
2. ✅ Start frontend: `npm start`
3. ✅ Test connection: `http://localhost:3000/api/courses/all`
4. ✅ Verify data: Check HomeScreen shows courses from database

Everything is connected and ready to use! 🎉

