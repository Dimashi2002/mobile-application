import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { storage } from '../../utils/storage';

const initialState = {
  user: null,
  isAuthenticated: false,
  token: null,
};

// Async thunk for logout to properly clear storage
export const logoutAsync = createAsyncThunk(
  'auth/logoutAsync',
  async (_, { dispatch, rejectWithValue }) => {
    try {
      console.log('Logout: Starting logout process...');
      
      // Clear favourites first
      try {
        const { clearFavourites } = await import('./favouritesSlice');
        dispatch(clearFavourites());
        console.log('Logout: Favourites cleared');
      } catch (importError) {
        console.error('Error importing clearFavourites:', importError);
      }
      
      // Clear all storage items to prevent re-login
      await Promise.all([
        storage.removeItem('user'),
        storage.removeItem('token'),
        storage.removeItem('favourites'),
      ]);
      console.log('Logout: Storage cleared successfully');
      
      // Then dispatch logout action to update state
      // This prevents any other code from trying to restore the session
      dispatch(logout());
      console.log('Logout: State updated to logged out');
      
      // Return success
      return { success: true };
    } catch (error) {
      console.error('Logout storage error:', error);
      // Even if storage clearing fails, still logout
      dispatch(logout());
      // Still return success so logout always completes
      return { success: true, error: error.message };
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      // Async operations - don't await in reducer
      storage.setItem('user', JSON.stringify(action.payload.user));
      storage.setItem('token', action.payload.token);
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
    },
    setUser: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(logoutAsync.pending, (state) => {
        console.log('Logout: Pending...');
      })
      .addCase(logoutAsync.fulfilled, (state) => {
        console.log('Logout: Fulfilled - state should already be cleared by logout() action');
        // State is already cleared by the logout() action dispatched in logoutAsync
        // But ensure it's cleared here too as a safety measure
        if (state.isAuthenticated) {
          state.user = null;
          state.token = null;
          state.isAuthenticated = false;
          console.log('Logout: State cleared in fulfilled handler, isAuthenticated:', state.isAuthenticated);
        }
      })
      .addCase(logoutAsync.rejected, (state) => {
        console.log('Logout: Rejected - still clearing state');
        // Even if storage clearing fails, logout the user
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        console.log('Logout: State cleared after rejection, isAuthenticated:', state.isAuthenticated);
      });
  },
});

export const { login, logout, setUser } = authSlice.actions;
export default authSlice.reducer;

