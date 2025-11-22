/**
 * Favourites Slice
 * Redux slice for managing favourites state
 * 
 * Updated to use backend API for persistence
 */

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getFavourites, addFavourite, removeFavourite } from '../../services/favouritesService';
import { storage } from '../../utils/storage';

/**
 * Fetch favourites from backend API
 */
export const fetchFavourites = createAsyncThunk(
  'favourites/fetchFavourites',
  async (_, { getState }) => {
    try {
      const state = getState();
      const token = state.auth.token;
      
      // Check if user is logged in
      if (!token) {
        // If not logged in, return local storage favourites
        const localFavourites = await storage.getItem('favourites');
        return localFavourites ? JSON.parse(localFavourites) : [];
      }
      
      // If logged in, fetch from database
      try {
        const favourites = await getFavourites();
        // Also save to local storage as backup
        await storage.setItem('favourites', JSON.stringify(favourites));
        return favourites;
      } catch (error) {
        // Check if this is an authentication error (expired token)
        if (error.isAuthError || error.message?.includes('expired') || error.message?.includes('Invalid or expired token') || error.message?.includes('session has expired')) {
          // For auth errors, silently fallback to local storage
          // Don't log error as this is expected when token expires
          const localFavourites = await storage.getItem('favourites');
          return localFavourites ? JSON.parse(localFavourites) : [];
        }
        // For other errors, fallback to local storage
        console.warn('Error fetching favourites from database, using local storage:', error.message);
        const localFavourites = await storage.getItem('favourites');
        return localFavourites ? JSON.parse(localFavourites) : [];
      }
    } catch (error) {
      // Fallback to local storage if anything fails
      const localFavourites = await storage.getItem('favourites');
      return localFavourites ? JSON.parse(localFavourites) : [];
    }
  }
);

/**
 * Add favourite via backend API
 */
export const addFavouriteAsync = createAsyncThunk(
  'favourites/addFavourite',
  async (course, { getState, rejectWithValue }) => {
    try {
      const state = getState();
      const token = state.auth.token;
      
      // Validate course object
      if (!course || !course.id) {
        console.error('Invalid course object:', course);
        return rejectWithValue('Invalid course data. Course ID is required.');
      }
      
      // Check if user is logged in
      if (!token) {
        console.warn('User not authenticated. Saving to local storage only.');
        // If not logged in, save to local storage only
        const { storage } = require('../../utils/storage');
        const localFavourites = await storage.getItem('favourites');
        const favourites = localFavourites ? JSON.parse(localFavourites) : [];
        
        // Check if already exists
        if (!favourites.find(fav => fav.id === course.id)) {
          favourites.push(course);
          await storage.setItem('favourites', JSON.stringify(favourites));
        }
        
        return course;
      }
      
      // If logged in, save to database
      console.log('Adding favourite to database:', { courseId: course.id, title: course.title });
      const favourite = await addFavourite(course);
      console.log('Favourite added successfully:', favourite);
      return favourite;
    } catch (error) {
      console.error('Error adding favourite:', error);
      console.error('Error details:', {
        message: error.message,
        isAuthError: error.isAuthError,
        status: error.status,
        course: course ? { id: course.id, title: course.title } : 'null'
      });
      
      // Check if this is an authentication error
      if (error.isAuthError || error.message?.includes('expired') || error.message?.includes('Invalid or expired token')) {
        // For auth errors, save to local storage and show clear message
        try {
          const { storage } = require('../../utils/storage');
          const localFavourites = await storage.getItem('favourites');
          const favourites = localFavourites ? JSON.parse(localFavourites) : [];
          
          if (!favourites.find(fav => fav.id === course.id)) {
            favourites.push(course);
            await storage.setItem('favourites', JSON.stringify(favourites));
            console.warn('Saved to local storage. Authentication required for database save.');
          }
          
          // Return a clear message about authentication
          return rejectWithValue('Your session has expired. The favourite was saved locally. Please log in again to sync with the database.');
        } catch (localError) {
          console.error('Local storage fallback also failed:', localError);
          return rejectWithValue('Your session has expired. Please log in again to save favourites.');
        }
      }
      
      // If database fails for other reasons, fallback to local storage but still show error
      try {
        const { storage } = require('../../utils/storage');
        const localFavourites = await storage.getItem('favourites');
        const favourites = localFavourites ? JSON.parse(localFavourites) : [];
        
        if (!favourites.find(fav => fav.id === course.id)) {
          favourites.push(course);
          await storage.setItem('favourites', JSON.stringify(favourites));
          console.warn('Saved to local storage as fallback. Database save failed.');
        }
        
        // Still reject to show error to user
        return rejectWithValue(error.message || 'Failed to add favourite to database. Saved locally only.');
      } catch (localError) {
        console.error('Local storage fallback also failed:', localError);
        return rejectWithValue(error.message || 'Failed to add favourite');
      }
    }
  }
);

/**
 * Remove favourite via backend API
 */
export const removeFavouriteAsync = createAsyncThunk(
  'favourites/removeFavourite',
  async (courseId, { getState, rejectWithValue }) => {
    try {
      const state = getState();
      const token = state.auth.token;
      
      // Check if user is logged in
      if (!token) {
        // If not logged in, remove from local storage only
        const { storage } = require('../../utils/storage');
        const localFavourites = await storage.getItem('favourites');
        const favourites = localFavourites ? JSON.parse(localFavourites) : [];
        const filtered = favourites.filter(fav => fav.id !== courseId);
        await storage.setItem('favourites', JSON.stringify(filtered));
        return courseId;
      }
      
      // If logged in, remove from database
      await removeFavourite(courseId);
      return courseId;
    } catch (error) {
      // If database fails, fallback to local storage
      try {
        const { storage } = require('../../utils/storage');
        const localFavourites = await storage.getItem('favourites');
        const favourites = localFavourites ? JSON.parse(localFavourites) : [];
        const filtered = favourites.filter(fav => fav.id !== courseId);
        await storage.setItem('favourites', JSON.stringify(filtered));
        return courseId;
      } catch (localError) {
        return rejectWithValue(error.message || 'Failed to remove favourite');
      }
    }
  }
);

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {
    setFavourites: (state, action) => {
      state.items = action.payload;
    },
    // Synchronous toggle for UI (will be synced with database via async actions)
    toggleFavourite: (state, action) => {
      const exists = state.items.find((item) => item.id === action.payload.id);
      if (exists) {
        state.items = state.items.filter((item) => item.id !== action.payload.id);
      } else {
        state.items.push(action.payload);
      }
    },
    // Clear favourites on logout
    clearFavourites: (state) => {
      console.log('Favourites: Clearing favourites');
      state.items = [];
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFavourites.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFavourites.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchFavourites.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(addFavouriteAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addFavouriteAsync.fulfilled, (state, action) => {
        state.loading = false;
        const course = action.payload;
        const exists = state.items.find((item) => item.id === course.id);
        if (!exists) {
          state.items.push(course);
          // Save to local storage as backup
          storage.setItem('favourites', JSON.stringify(state.items));
        }
      })
      .addCase(addFavouriteAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(removeFavouriteAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeFavouriteAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter((item) => item.id !== action.payload);
        // Save to local storage as backup
        storage.setItem('favourites', JSON.stringify(state.items));
      })
      .addCase(removeFavouriteAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setFavourites, toggleFavourite, clearFavourites } = favouritesSlice.actions;
// Note: fetchFavourites, addFavouriteAsync, and removeFavouriteAsync are already exported above
export default favouritesSlice.reducer;
