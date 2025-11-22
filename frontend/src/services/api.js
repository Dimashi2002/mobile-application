/**
 * API Service
 * Centralized API configuration and base URL
 */

// Backend API base URL
// For mobile devices, use your computer's IP address instead of localhost
// Example: 'http://192.168.1.100:3000/api'
// Or use the DummyJSON API as fallback
const USE_BACKEND_API = true; // Set to true to use your backend API
const BACKEND_URL = __DEV__
  ? 'http://localhost:3000/api' // Change to your computer's IP for mobile testing (e.g., 'http://192.168.1.100:3000/api')
  : 'https://your-backend-url.com/api';

const DUMMYJSON_API = 'https://dummyjson.com';

/**
 * Make API request with authentication
 */
export const apiRequest = async (endpoint, options = {}) => {
  try {
    // If backend is not available, use DummyJSON as fallback
    if (!USE_BACKEND_API && endpoint.startsWith('/auth')) {
      return await dummyJSONRequest(endpoint, options);
    }

    const token = await getAuthToken();
    
    const response = await fetch(`${BACKEND_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
    });

    if (!response.ok) {
      let errorMessage = 'Request failed';
      let errorField = null;
      let isAuthError = false;
      try {
        const errorData = await response.json();
        errorMessage = errorData.message || errorData.error || errorMessage;
        errorField = errorData.field || null;
        
        // Check if this is an authentication error (403 or 401)
        if (response.status === 403 || response.status === 401) {
          isAuthError = true;
          if (errorMessage.includes('token') || errorMessage.includes('Invalid') || errorMessage.includes('expired')) {
            errorMessage = 'Your session has expired. Please log in again to save favourites to the database.';
          }
        }
      } catch (e) {
        errorMessage = `Error ${response.status}: ${response.statusText}`;
        if (response.status === 403 || response.status === 401) {
          isAuthError = true;
          errorMessage = 'Your session has expired. Please log in again to save favourites to the database.';
        }
      }
      const error = new Error(errorMessage);
      error.field = errorField;
      error.isAuthError = isAuthError;
      error.status = response.status;
      throw error;
    }

    return await response.json();
  } catch (error) {
    // Log error for debugging
    console.error('API Request Error:', {
      endpoint,
      url: `${BACKEND_URL}${endpoint}`,
      error: error.message
    });
    
    // If backend request fails and it's an auth endpoint, try DummyJSON
    if (!USE_BACKEND_API && endpoint.startsWith('/auth')) {
      try {
        return await dummyJSONRequest(endpoint, options);
      } catch (fallbackError) {
        const networkError = new Error(error.message || 'Network error. Please check your connection.');
        networkError.field = error.field;
        throw networkError;
      }
    }
    
    // Preserve field property if it exists (for registration/login errors)
    if (error.field !== undefined) {
      // Re-throw the error as-is to preserve the field property
      throw error;
    }
    
    // Provide more helpful error messages for network errors
    if (error.message.includes('Failed to fetch') || error.message.includes('Network')) {
      throw new Error('Cannot connect to server. Make sure your backend is running on http://localhost:3000');
    }
    
    // Re-throw with preserved field if it exists
    const finalError = new Error(error.message || 'Network error. Please check your connection.');
    finalError.field = error.field;
    throw finalError;
  }
};

/**
 * Fallback to DummyJSON API for authentication
 */
const dummyJSONRequest = async (endpoint, options = {}) => {
  if (endpoint === '/auth/login') {
    const { username, password } = JSON.parse(options.body || '{}');
    const response = await fetch(`${DUMMYJSON_API}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
      throw new Error('Invalid credentials');
    }

    const data = await response.json();
    return {
      user: {
        id: data.id,
        username: data.username,
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
      },
      token: data.token,
    };
  }

  if (endpoint === '/auth/register') {
    const userData = JSON.parse(options.body || '{}');
    const response = await fetch(`${DUMMYJSON_API}/users/add`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: userData.username,
        email: userData.email,
        password: userData.password,
        firstName: userData.firstName,
        lastName: userData.lastName,
      }),
    });

    if (!response.ok) {
      throw new Error('Registration failed');
    }

    const data = await response.json();
    return {
      user: {
        id: data.id,
        username: data.username,
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
      },
      token: 'dummy_token_' + Math.random().toString(36).substr(2, 9),
    };
  }

  throw new Error('Endpoint not supported');
};

/**
 * Get authentication token from storage
 */
const getAuthToken = async () => {
  try {
    const { storage } = require('../utils/storage');
    const token = await storage.getItem('token');
    return token;
  } catch (error) {
    return null;
  }
};

/**
 * Set authentication token in storage
 */
export const setAuthToken = async (token) => {
  try {
    const { storage } = require('../utils/storage');
    await storage.setItem('token', token);
  } catch (error) {
    console.error('Error saving token:', error);
  }
};

/**
 * Remove authentication token from storage
 */
export const removeAuthToken = async () => {
  try {
    const { storage } = require('../utils/storage');
    await storage.removeItem('token');
  } catch (error) {
    console.error('Error removing token:', error);
  }
};

// Export API_BASE_URL for backward compatibility
export const API_BASE_URL = BACKEND_URL;

export default {
  API_BASE_URL: BACKEND_URL,
  apiRequest,
  setAuthToken,
  removeAuthToken,
};



