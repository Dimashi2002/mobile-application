/**
 * Instructor Service
 * Handles instructor-specific API calls
 */

import { apiRequest } from './api';

/**
 * Get instructor's courses
 * @returns {Promise<Array>} Array of courses
 */
export const getMyCourses = async () => {
  try {
    const response = await apiRequest('/instructor/courses');
    return response.courses || [];
  } catch (error) {
    throw new Error(error.message || 'Failed to fetch courses');
  }
};

/**
 * Create new course
 * @param {Object} courseData - Course data
 * @returns {Promise<Object>} Created course
 */
export const createCourse = async (courseData) => {
  try {
    const response = await apiRequest('/instructor/courses', {
      method: 'POST',
      body: JSON.stringify(courseData),
    });
    return response.course;
  } catch (error) {
    throw new Error(error.message || 'Failed to create course');
  }
};

/**
 * Update course
 * @param {string} courseId - Course ID
 * @param {Object} courseData - Updated course data
 * @returns {Promise<Object>} Updated course
 */
export const updateCourse = async (courseId, courseData) => {
  try {
    const response = await apiRequest(`/instructor/courses/${courseId}`, {
      method: 'PUT',
      body: JSON.stringify(courseData),
    });
    return response.course;
  } catch (error) {
    throw new Error(error.message || 'Failed to update course');
  }
};

/**
 * Delete course
 * @param {string} courseId - Course ID
 * @returns {Promise<void>}
 */
export const deleteCourse = async (courseId) => {
  try {
    await apiRequest(`/instructor/courses/${courseId}`, {
      method: 'DELETE',
    });
  } catch (error) {
    throw new Error(error.message || 'Failed to delete course');
  }
};

/**
 * Get dashboard statistics
 * @returns {Promise<Object>} Dashboard stats
 */
export const getDashboardStats = async () => {
  try {
    const response = await apiRequest('/instructor/dashboard');
    return response;
  } catch (error) {
    throw new Error(error.message || 'Failed to fetch dashboard statistics');
  }
};

