/**
 * Favourites Service
 * Handles user favourites management
 * 
 * Updated to use backend API
 */

import { apiRequest } from './api';

/**
 * Get user favourites
 * @returns {Promise<Array>} Array of favourite courses
 */
export const getFavourites = async () => {
  try {
    const response = await apiRequest('/favourites');
    return response.favourites || [];
  } catch (error) {
    // Preserve the isAuthError property from the original error
    const newError = new Error(error.message || 'Failed to fetch favourites');
    if (error.isAuthError) {
      newError.isAuthError = true;
    }
    if (error.status) {
      newError.status = error.status;
    }
    throw newError;
  }
};

/**
 * Add course to favourites
 * @param {Object} course - Course object to add
 * @returns {Promise<Object>} Added course
 */
export const addFavourite = async (course) => {
  try {
    const response = await apiRequest('/favourites', {
      method: 'POST',
      body: JSON.stringify(course),
    });
    return response.favourite || course;
  } catch (error) {
    throw new Error(error.message || 'Failed to add favourite');
  }
};

/**
 * Remove course from favourites
 * @param {string} courseId - Course ID to remove
 * @returns {Promise<void>}
 */
export const removeFavourite = async (courseId) => {
  try {
    await apiRequest(`/favourites/${courseId}`, {
      method: 'DELETE',
    });
  } catch (error) {
    throw new Error(error.message || 'Failed to remove favourite');
  }
};

