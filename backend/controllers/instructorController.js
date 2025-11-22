/**
 * Instructor Controller
 * Handles instructor-specific functions and content management
 */

const Course = require('../models/Course');
const User = require('../models/User');
const Favourite = require('../models/Favourite');

/**
 * Get instructor's courses
 * GET /api/instructor/courses
 */
const getMyCourses = async (req, res) => {
  try {
    const instructorId = req.user.id;

    // Find courses created by this instructor
    // Note: You may need to add an instructorId field to Course model
    const courses = await Course.find({
      $or: [
        { instructorId: instructorId },
        { author: req.user.username } // Fallback to author field
      ]
    })
      .sort({ createdAt: -1 })
      .lean();

    res.json({
      success: true,
      count: courses.length,
      courses
    });
  } catch (error) {
    console.error('Get my courses error:', error);
    res.status(500).json({
      error: 'Failed to fetch courses',
      message: 'An error occurred while fetching courses'
    });
  }
};

/**
 * Create new course (Instructor only)
 * POST /api/instructor/courses
 */
const createCourse = async (req, res) => {
  try {
    const instructorId = req.user.id;
    const courseData = req.body;

    // Create new course with instructor ID
    const newCourse = new Course({
      ...courseData,
      instructorId: instructorId,
      author: req.user.username,
      instructor: req.user.username
    });

    await newCourse.save();

    res.status(201).json({
      success: true,
      message: 'Course created successfully',
      course: newCourse
    });
  } catch (error) {
    console.error('Create course error:', error);
    
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        error: 'Validation failed',
        message: messages.join(', ')
      });
    }

    res.status(500).json({
      error: 'Failed to create course',
      message: 'An error occurred while creating course'
    });
  }
};

/**
 * Update course (Instructor only - only their own courses)
 * PUT /api/instructor/courses/:id
 */
const updateCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const instructorId = req.user.id;
    const updateData = req.body;

    const course = await Course.findById(id);

    if (!course) {
      return res.status(404).json({
        error: 'Course not found',
        message: 'Course does not exist'
      });
    }

    // Check if instructor owns this course
    if (course.instructorId && course.instructorId.toString() !== instructorId) {
      return res.status(403).json({
        error: 'Forbidden',
        message: 'You can only update your own courses'
      });
    }

    // Update course
    Object.assign(course, updateData);
    await course.save();

    res.json({
      success: true,
      message: 'Course updated successfully',
      course
    });
  } catch (error) {
    console.error('Update course error:', error);
    res.status(500).json({
      error: 'Failed to update course',
      message: 'An error occurred while updating course'
    });
  }
};

/**
 * Delete course (Instructor only - only their own courses)
 * DELETE /api/instructor/courses/:id
 */
const deleteMyCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const instructorId = req.user.id;

    const course = await Course.findById(id);

    if (!course) {
      return res.status(404).json({
        error: 'Course not found',
        message: 'Course does not exist'
      });
    }

    // Check if instructor owns this course
    if (course.instructorId && course.instructorId.toString() !== instructorId) {
      return res.status(403).json({
        error: 'Forbidden',
        message: 'You can only delete your own courses'
      });
    }

    await Course.findByIdAndDelete(id);

    // Also delete related favourites
    await Favourite.deleteMany({ 'course.id': id });

    res.json({
      success: true,
      message: 'Course deleted successfully'
    });
  } catch (error) {
    console.error('Delete course error:', error);
    res.status(500).json({
      error: 'Failed to delete course',
      message: 'An error occurred while deleting course'
    });
  }
};

/**
 * Get instructor dashboard stats
 * GET /api/instructor/dashboard
 */
const getDashboardStats = async (req, res) => {
  try {
    const instructorId = req.user.id;

    const myCourses = await Course.find({
      $or: [
        { instructorId: instructorId },
        { author: req.user.username }
      ]
    });

    const totalCourses = myCourses.length;
    
    // Count favourites for instructor's courses
    const courseIds = myCourses.map(c => c.id || c._id.toString());
    const totalFavourites = await Favourite.countDocuments({
      'course.id': { $in: courseIds }
    });

    res.json({
      success: true,
      stats: {
        totalCourses,
        totalFavourites,
        totalStudents: 0 // Can be implemented later with enrollment system
      },
      recentCourses: myCourses.slice(0, 5).map(course => ({
        id: course._id,
        title: course.title,
        createdAt: course.createdAt
      }))
    });
  } catch (error) {
    console.error('Get instructor dashboard error:', error);
    res.status(500).json({
      error: 'Failed to fetch dashboard statistics',
      message: 'An error occurred while fetching statistics'
    });
  }
};

module.exports = {
  getMyCourses,
  createCourse,
  updateCourse,
  deleteMyCourse,
  getDashboardStats
};

