/**
 * Authentication Service
 * Handles user authentication (login and registration)
 * 
 * Updated to use backend API instead of DummyJSON
 */

import { apiRequest, setAuthToken, removeAuthToken } from './api';

/**
 * Login user
 * @param {string} username - Username
 * @param {string} password - Password
 * @returns {Promise<{user: Object, token: string}>} User data and JWT token
 */
export const loginUser = async (username, password) => {
  try {
    const response = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        username,
        password,
      }),
    });

    // Save token to storage
    if (response.token) {
      await setAuthToken(response.token);
    }

    return {
      user: response.user,
      token: response.token,
    };
  } catch (error) {
    throw new Error(error.message || 'Login failed. Please check your credentials.');
  }
};

/**
 * Register new user
 * @param {Object} userData - User registration data
 * @param {string} userData.username - Username
 * @param {string} userData.email - Email
 * @param {string} userData.password - Password
 * @param {string} userData.firstName - First name
 * @param {string} userData.lastName - Last name
 * @returns {Promise<{user: Object, token: string}>} User data and JWT token
 */
export const registerUser = async (userData) => {
  try {
    // Validate required fields
    if (!userData.username || !userData.email || !userData.password) {
      throw new Error('All fields are required');
    }

    const response = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        username: userData.username,
        email: userData.email,
        password: userData.password,
        // firstName and lastName are optional - set to empty if not provided
        firstName: userData.firstName || '',
        lastName: userData.lastName || '',
      }),
    });

    // Save token to storage
    if (response.token) {
      await setAuthToken(response.token);
    }

    return {
      user: response.user,
      token: response.token,
    };
  } catch (error) {
    // Provide more specific error messages
    let errorMessage = error.message || 'Registration failed. Please try again.';
    
    // Handle common error cases with field-specific messages
    if (error.message.includes('already registered')) {
      if (error.field === 'username') {
        errorMessage = 'This username is already taken. Please choose a different username.';
      } else if (error.field === 'email') {
        errorMessage = 'This email is already registered. Please use a different email address.';
      } else {
        errorMessage = 'Username or email is already registered. Please use different credentials.';
      }
    } else if (error.message.includes('already exists')) {
      errorMessage = 'Username or email is already registered. Please use different credentials.';
    } else if (error.message.includes('Network') || error.message.includes('connection')) {
      errorMessage = 'Network error. Please check your internet connection and try again.';
    } else if (error.message.includes('validation') || error.message.includes('required')) {
      errorMessage = 'Please fill in all required fields correctly.';
    }
    
    const registrationError = new Error(errorMessage);
    registrationError.field = error.field;
    throw registrationError;
  }
};

/**
 * Logout user
 * Removes token from storage
 */
export const logoutUser = async () => {
  try {
    await removeAuthToken();
  } catch (error) {
    console.error('Error during logout:', error);
  }
};
