/**
 * Admin Service
 * Handles admin-specific API calls
 */

import { apiRequest } from './api';

/**
 * Get all users
 * @returns {Promise<Array>} Array of users
 */
export const getAllUsers = async () => {
  try {
    const response = await apiRequest('/admin/users');
    return response.users || [];
  } catch (error) {
    throw new Error(error.message || 'Failed to fetch users');
  }
};

/**
 * Get user by ID
 * @param {string} userId - User ID
 * @returns {Promise<Object>} User object
 */
export const getUserById = async (userId) => {
  try {
    const response = await apiRequest(`/admin/users/${userId}`);
    return response.user;
  } catch (error) {
    throw new Error(error.message || 'Failed to fetch user');
  }
};

/**
 * Update user role
 * @param {string} userId - User ID
 * @param {string} role - New role (user, admin, instructor)
 * @returns {Promise<Object>} Updated user
 */
export const updateUserRole = async (userId, role) => {
  try {
    const response = await apiRequest(`/admin/users/${userId}/role`, {
      method: 'PUT',
      body: JSON.stringify({ role }),
    });
    return response.user;
  } catch (error) {
    throw new Error(error.message || 'Failed to update user role');
  }
};

/**
 * Delete user
 * @param {string} userId - User ID
 * @returns {Promise<void>}
 */
export const deleteUser = async (userId) => {
  try {
    await apiRequest(`/admin/users/${userId}`, {
      method: 'DELETE',
    });
  } catch (error) {
    throw new Error(error.message || 'Failed to delete user');
  }
};

/**
 * Get dashboard statistics
 * @returns {Promise<Object>} Dashboard stats
 */
export const getDashboardStats = async () => {
  try {
    const response = await apiRequest('/admin/dashboard');
    return response;
  } catch (error) {
    throw new Error(error.message || 'Failed to fetch dashboard statistics');
  }
};

/**
 * Get all courses (Admin view)
 * @returns {Promise<Array>} Array of courses
 */
export const getAllCourses = async () => {
  try {
    const response = await apiRequest('/admin/courses');
    return response.courses || [];
  } catch (error) {
    throw new Error(error.message || 'Failed to fetch courses');
  }
};

/**
 * Create course (Admin only)
 * @param {Object} courseData - Course data
 * @returns {Promise<Object>} Created course
 */
export const createCourse = async (courseData) => {
  try {
    const response = await apiRequest('/admin/courses', {
      method: 'POST',
      body: JSON.stringify(courseData),
    });
    return response.course;
  } catch (error) {
    throw new Error(error.message || 'Failed to create course');
  }
};

/**
 * Update course (Admin only)
 * @param {string} courseId - Course ID
 * @param {Object} courseData - Course data to update
 * @returns {Promise<Object>} Updated course
 */
export const updateCourse = async (courseId, courseData) => {
  try {
    const response = await apiRequest(`/admin/courses/${courseId}`, {
      method: 'PUT',
      body: JSON.stringify(courseData),
    });
    return response.course;
  } catch (error) {
    throw new Error(error.message || 'Failed to update course');
  }
};

/**
 * Delete course (Admin only)
 * @param {string} courseId - Course ID
 * @returns {Promise<void>}
 */
export const deleteCourse = async (courseId) => {
  try {
    await apiRequest(`/admin/courses/${courseId}`, {
      method: 'DELETE',
    });
  } catch (error) {
    throw new Error(error.message || 'Failed to delete course');
  }
};

