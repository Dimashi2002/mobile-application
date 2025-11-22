/**
 * Courses Slice
 * Redux slice for managing courses state
 * 
 * Updated to use backend API with pagination, sorting, and filtering
 */

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { apiRequest } from '../../services/api';

/**
 * Fetch courses from backend API with pagination, sorting, and filtering
 */
export const fetchCourses = createAsyncThunk(
  'courses/fetchCourses',
  async ({ 
    query = '', 
    category = 'All', 
    status = 'All', 
    level = 'All',
    sortBy = 'createdAt',
    sortOrder = 'desc',
    page = 1,
    limit = 10,
    append = false
  } = {}) => {
    try {
      const params = new URLSearchParams();
      
      if (query && query.trim() !== '') {
        params.append('q', query.trim());
      }
      if (category && category !== 'All') {
        params.append('category', category);
      }
      if (status && status !== 'All') {
        params.append('status', status);
      }
      if (level && level !== 'All') {
        params.append('level', level);
      }
      params.append('sortBy', sortBy);
      params.append('sortOrder', sortOrder);
      params.append('page', page);
      params.append('limit', limit);

      // If query is empty, fetch all courses
      if (!query || query.trim() === '') {
        const response = await apiRequest(`/courses/all?${params.toString()}`);
        return {
          courses: response.courses || [],
          pagination: {
            total: response.total || 0,
            page: response.page || 1,
            limit: response.limit || 10,
            totalPages: response.totalPages || 1,
            hasMore: response.hasMore || false
          },
          append
        };
      }
      // Otherwise search with query
      const response = await apiRequest(`/courses?${params.toString()}`);
      return {
        courses: response.courses || [],
        pagination: {
          total: response.total || 0,
          page: response.page || 1,
          limit: response.limit || 10,
          totalPages: response.totalPages || 1,
          hasMore: response.hasMore || false
        },
        append
      };
    } catch (error) {
      throw error;
    }
  }
);

/**
 * Fetch course details from backend API (database data only)
 */
export const fetchCourseDetails = createAsyncThunk(
  'courses/fetchCourseDetails',
  async (courseId) => {
    try {
      // Use course ID (from database) instead of workKey
      const response = await apiRequest(`/courses/${encodeURIComponent(courseId)}`);
      return response.course || null;
    } catch (error) {
      throw error;
    }
  }
);

const coursesSlice = createSlice({
  name: 'courses',
  initialState: {
    items: [],
    currentCourse: null,
    loading: false,
    loadingMore: false,
    error: null,
    searchQuery: '',
    filters: {
      category: 'All',
      status: 'All',
      level: 'All'
    },
    sort: {
      sortBy: 'createdAt',
      sortOrder: 'desc'
    },
    pagination: {
      page: 1,
      limit: 10,
      total: 0,
      totalPages: 1,
      hasMore: false
    }
  },
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
      state.pagination.page = 1; // Reset to first page on new search
    },
    setFilter: (state, action) => {
      const { filterType, value } = action.payload;
      state.filters[filterType] = value;
      state.pagination.page = 1; // Reset to first page on filter change
    },
    setSort: (state, action) => {
      const { sortBy, sortOrder } = action.payload;
      state.sort.sortBy = sortBy;
      state.sort.sortOrder = sortOrder;
      state.pagination.page = 1; // Reset to first page on sort change
    },
    resetFilters: (state) => {
      state.filters = {
        category: 'All',
        status: 'All',
        level: 'All'
      };
      state.sort = {
        sortBy: 'createdAt',
        sortOrder: 'desc'
      };
      state.pagination.page = 1;
    },
    clearCurrentCourse: (state) => {
      state.currentCourse = null;
    },
    resetCourses: (state) => {
      state.items = [];
      state.pagination.page = 1;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCourses.pending, (state, action) => {
        if (action.meta.arg?.append) {
          state.loadingMore = true;
        } else {
          state.loading = true;
        }
        state.error = null;
      })
      .addCase(fetchCourses.fulfilled, (state, action) => {
        state.loading = false;
        state.loadingMore = false;
        
        if (action.payload.append) {
          // Append new items for pagination
          state.items = [...state.items, ...action.payload.courses];
        } else {
          // Replace items for new search/filter/sort
          state.items = action.payload.courses;
        }
        
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchCourses.rejected, (state, action) => {
        state.loading = false;
        state.loadingMore = false;
        state.error = action.error.message;
      })
      .addCase(fetchCourseDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCourseDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.currentCourse = action.payload;
      })
      .addCase(fetchCourseDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { 
  setSearchQuery, 
  setFilter, 
  setSort, 
  resetFilters,
  clearCurrentCourse,
  resetCourses
} = coursesSlice.actions;
export default coursesSlice.reducer;
