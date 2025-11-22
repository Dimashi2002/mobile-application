/**
 * Courses Routes
 * Handles course search and details from database
 */

const express = require('express');
const router = express.Router();
const coursesController = require('../controllers/coursesController');

// GET /api/courses/all - Get all courses
router.get('/all', coursesController.getAllCourses);

// GET /api/courses?q=query - Search courses
router.get('/', coursesController.searchCourses);

// GET /api/courses/:id - Get course details
router.get('/:id', coursesController.getCourseDetails);

module.exports = router;

