# Pagination, Sorting, and Filtering Features

## ✅ Features Added

### 1. Pagination
- **Backend:** Supports `page` and `limit` parameters
- **Frontend:** Infinite scroll - loads more data when scrolling down
- **Default:** 10 items per page
- **Auto-load:** Loads more when reaching bottom of list

### 2. Sorting Options
- **Newest** - Sort by creation date (descending)
- **Oldest** - Sort by creation date (ascending)
- **Title A-Z** - Sort alphabetically (ascending)
- **Title Z-A** - Sort alphabetically (descending)
- **Highest Rated** - Sort by rating (descending)
- **Lowest Rated** - Sort by rating (ascending)
- **Most Popular** - Sort by enrolled count (descending)
- **Least Popular** - Sort by enrolled count (ascending)

### 3. Filtering Options
- **Category Filter:**
  - All, Technology, Data Science, Mobile Development, Marketing, Programming, Design, Cloud Computing, Security, Blockchain, AI/ML

- **Status Filter:**
  - All, Available, Upcoming, Completed, Full

- **Level Filter:**
  - All, Beginner, Intermediate, Advanced, All Levels

## How It Works

### Backend API

**Get All Courses with Pagination:**
```
GET /api/courses/all?page=1&limit=10&category=Technology&status=Available&sortBy=rating&sortOrder=desc
```

**Search Courses with Pagination:**
```
GET /api/courses?q=web&page=1&limit=10&category=Technology&sortBy=title&sortOrder=asc
```

**Response Format:**
```json
{
  "success": true,
  "count": 10,
  "total": 50,
  "page": 1,
  "limit": 10,
  "totalPages": 5,
  "hasMore": true,
  "courses": [...]
}
```

### Frontend Features

1. **Filter Buttons:**
   - Horizontal scrollable filter buttons
   - Category, Status, and Level filters
   - Active filter highlighted

2. **Sort Buttons:**
   - Horizontal scrollable sort buttons
   - 8 different sort options
   - Active sort highlighted

3. **Infinite Scroll:**
   - Automatically loads more when scrolling down
   - Shows "Loading more..." indicator
   - Loads next page when reaching bottom

4. **Results Counter:**
   - Shows "Showing X of Y courses"
   - Updates based on filters

5. **Reset Filters:**
   - Button to reset all filters
   - Appears when filters are active

## Usage

### Filter Courses

1. **By Category:**
   - Click on category button (Technology, Data Science, etc.)
   - Courses filtered by selected category

2. **By Status:**
   - Click on status button (Available, Upcoming, etc.)
   - Courses filtered by selected status

3. **By Level:**
   - Click on level button (Beginner, Intermediate, etc.)
   - Courses filtered by selected level

### Sort Courses

1. Click on any sort button
2. Courses sorted by selected option
3. Active sort button highlighted

### Load More Data

1. Scroll down to bottom of list
2. More courses automatically load
3. "Loading more..." indicator shows
4. Continues until all data loaded

### Reset Filters

1. Click "Reset Filters" button
2. All filters reset to "All"
3. Search query cleared
4. Shows all courses again

## Technical Details

### Backend Pagination

- **Skip:** `(page - 1) * limit`
- **Limit:** Number of items per page
- **Total Count:** Total matching items
- **Has More:** Boolean indicating if more pages exist

### Frontend State

- **items:** Array of courses (accumulated for pagination)
- **pagination:** Object with page, limit, total, hasMore
- **filters:** Object with category, status, level
- **sort:** Object with sortBy, sortOrder
- **loadingMore:** Boolean for loading indicator

### Infinite Scroll

- **onEndReached:** Triggered when near bottom
- **onEndReachedThreshold:** 0.5 (50% from bottom)
- **append:** true when loading more (appends to existing items)
- **append:** false when new search/filter (replaces items)

## Summary

✅ **Pagination:** Load 10 items per page, infinite scroll  
✅ **Sorting:** 8 sort options (date, title, rating, popularity)  
✅ **Filtering:** Category, Status, Level filters  
✅ **Infinite Scroll:** Auto-load more when scrolling down  
✅ **Reset:** Reset all filters button  
✅ **Results Counter:** Shows current/total count  

All features work with database data only!

