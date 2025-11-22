/**
 * Users Routes
 * Handles user profile and management
 */

const express = require('express');
const router = express.Router();
const usersController = require('../controllers/usersController');
const { authenticateToken, authorize } = require('../middleware/auth');

// All user routes require authentication
router.use(authenticateToken);

// GET /api/users/profile - Available to all authenticated users
router.get('/profile', usersController.getProfile);

// Example: Admin-only route
// GET /api/users/all - Only accessible by admin
// router.get('/all', authorize('admin'), usersController.getAllUsers);

// Example: Admin or Instructor route
// POST /api/users/:id/role - Only accessible by admin or instructor
// router.post('/:id/role', authorize('admin', 'instructor'), usersController.updateRole);

module.exports = router;

