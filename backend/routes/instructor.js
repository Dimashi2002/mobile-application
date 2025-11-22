/**
 * Instructor Routes
 * Handles instructor-specific routes with role-based access control
 */

const express = require('express');
const router = express.Router();
const instructorController = require('../controllers/instructorController');
const { authenticateToken, authorize } = require('../middleware/auth');

// All instructor routes require authentication and instructor role
router.use(authenticateToken);
router.use(authorize('instructor', 'admin')); // Admin can also access instructor routes

// Course Management
router.get('/courses', instructorController.getMyCourses);
router.post('/courses', instructorController.createCourse);
router.put('/courses/:id', instructorController.updateCourse);
router.delete('/courses/:id', instructorController.deleteMyCourse);

// Dashboard
router.get('/dashboard', instructorController.getDashboardStats);

module.exports = router;

