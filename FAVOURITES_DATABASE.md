# Favourites Database Integration

## ✅ Features Added

### 1. Database Storage
- **Favourites saved to database** - All favourites are stored in MongoDB `favourites` collection
- **User-specific favourites** - Each user has their own favourites list
- **Persistent storage** - Favourites persist across sessions

### 2. Backend API
- **GET /api/favourites** - Get all favourites for logged-in user
- **POST /api/favourites** - Add course to favourites (database)
- **DELETE /api/favourites/:id** - Remove course from favourites (database)

### 3. Frontend Integration
- **Add favourite** - Saves to database when user clicks favourite button
- **Remove favourite** - Removes from database when user clicks favourite button
- **Load favourites** - Loads favourites from database on app start
- **Sync with database** - All favourite operations sync with database

## How It Works

### Add Favourite

**Frontend:**
```javascript
// User clicks favourite button
handleFavouritePress(course) → dispatch(addFavouriteAsync(course))
```

**Backend:**
```javascript
// POST /api/favourites
{
  userId: req.user.id,
  course: { id, title, description, ... }
}
→ Saves to MongoDB favourites collection
```

**Database:**
```javascript
// Saves to growup.favourites collection
{
  userId: ObjectId,
  course: { id, title, description, ... },
  createdAt: Date
}
```

### Remove Favourite

**Frontend:**
```javascript
// User clicks favourite button again
handleFavouritePress(course) → dispatch(removeFavouriteAsync(course.id))
```

**Backend:**
```javascript
// DELETE /api/favourites/:id
{
  userId: req.user.id,
  courseId: req.params.id
}
→ Removes from MongoDB favourites collection
```

**Database:**
```javascript
// Removes from growup.favourites collection
Favourite.findOneAndDelete({ userId, 'course.id': courseId })
```

### Load Favourites

**Frontend:**
```javascript
// On app start or login
dispatch(fetchFavourites()) → GET /api/favourites
```

**Backend:**
```javascript
// GET /api/favourites
{
  userId: req.user.id
}
→ Returns all favourites for user from database
```

**Database:**
```javascript
// Returns from growup.favourites collection
Favourite.find({ userId }).sort({ createdAt: -1 })
```

## Database Schema

### Favourites Collection

```javascript
{
  userId: ObjectId,        // Reference to User
  course: {
    id: String,           // Course ID
    title: String,        // Course title
    description: String,  // Course description
    author: String,       // Course author
    instructor: String,   // Course instructor
    category: String,     // Course category
    imageUrl: String,     // Course image URL
    duration: String,     // Course duration
    level: String,        // Course level
    status: String,       // Course status
    price: Number,        // Course price
    rating: Number,       // Course rating
    enrolledCount: Number, // Enrolled count
    tags: [String],       // Course tags
    workKey: String,      // Course work key
    publishYear: Number   // Publish year
  },
  createdAt: Date,        // Created timestamp
  updatedAt: Date        // Updated timestamp
}
```

### Indexes

- **Compound Index:** `{ userId: 1, 'course.id': 1 }` - Unique (prevents duplicate favourites)
- **Query Index:** `{ userId: 1, createdAt: -1 }` - For faster queries

## Frontend Implementation

### Redux Slice

```javascript
// favouritesSlice.js
- fetchFavourites() - Load favourites from database
- addFavouriteAsync(course) - Add to database
- removeFavouriteAsync(courseId) - Remove from database
```

### Screens

1. **HomeScreen:**
   - Click favourite button → Add/Remove from database
   - Shows favourite status from database

2. **FavouritesScreen:**
   - Loads favourites from database
   - Click favourite button → Remove from database

3. **DetailsScreen:**
   - Click favourite button → Add/Remove from database
   - Shows favourite status from database

### AppNavigator

- Loads favourites from database on login
- Syncs with database on app start

## API Endpoints

### GET /api/favourites
**Description:** Get all favourites for logged-in user

**Response:**
```json
{
  "success": true,
  "count": 5,
  "favourites": [
    {
      "id": "...",
      "title": "...",
      "description": "...",
      ...
    }
  ]
}
```

### POST /api/favourites
**Description:** Add course to favourites

**Request Body:**
```json
{
  "id": "...",
  "title": "...",
  "description": "...",
  ...
}
```

**Response:**
```json
{
  "success": true,
  "message": "Course added to favourites",
  "favourite": { ... }
}
```

### DELETE /api/favourites/:id
**Description:** Remove course from favourites

**Response:**
```json
{
  "success": true,
  "message": "Course removed from favourites"
}
```

## Authentication

- All favourites endpoints require authentication
- User must be logged in to add/remove favourites
- Favourites are user-specific (each user has their own list)

## Error Handling

- **Duplicate favourite:** Returns 400 error if course already favourited
- **Not found:** Returns 404 error if favourite not found
- **Unauthorized:** Returns 401 error if user not logged in
- **Database error:** Returns 500 error if database operation fails

## Summary

✅ **Database Storage:** All favourites saved to MongoDB  
✅ **User-Specific:** Each user has their own favourites  
✅ **Persistent:** Favourites persist across sessions  
✅ **Sync:** All operations sync with database  
✅ **Authentication:** Requires user login  
✅ **Error Handling:** Proper error handling for all operations  

All favourites are now stored in the database! 🎉

