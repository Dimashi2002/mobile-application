/**
 * Courses Controller
 * Handles course operations from database
 */

const Course = require('../models/Course');

/**
 * Search courses from database with pagination, sorting, and filtering
 * GET /api/courses?q=query&category=category&status=status&level=level&sortBy=sortBy&sortOrder=order&page=page&limit=limit
 */
const searchCourses = async (req, res) => {
  try {
    const { 
      q = '', 
      category = '', 
      status = '', 
      level = '',
      sortBy = 'createdAt',
      sortOrder = 'desc',
      page = 1,
      limit = 10
    } = req.query;

    // Build query
    const query = {};

    // Category filter
    if (category && category !== 'All') {
      query.category = category;
    }

    // Status filter
    if (status && status !== 'All') {
      query.status = status;
    }

    // Level filter
    if (level && level !== 'All') {
      query.level = level;
    }

    // Text search - use regex for case-insensitive search
    if (q && q.trim() !== '') {
      const searchRegex = new RegExp(q.trim(), 'i');
      query.$or = [
        { title: searchRegex },
        { description: searchRegex },
        { category: searchRegex },
        { author: searchRegex }
      ];
    }

    // Calculate pagination
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    // Build sort object
    const sortOptions = {};
    if (sortBy === 'title') {
      sortOptions.title = sortOrder === 'asc' ? 1 : -1;
    } else if (sortBy === 'rating') {
      sortOptions.rating = sortOrder === 'asc' ? 1 : -1;
    } else if (sortBy === 'enrolledCount') {
      sortOptions.enrolledCount = sortOrder === 'asc' ? 1 : -1;
    } else if (sortBy === 'createdAt') {
      sortOptions.createdAt = sortOrder === 'asc' ? 1 : -1;
    } else {
      sortOptions.createdAt = -1; // Default sort
    }

    // Get total count for pagination
    const totalCount = await Course.countDocuments(query);

    // Fetch courses from database with pagination and sorting
    let coursesQuery = Course.find(query)
      .sort(sortOptions)
      .skip(skip)
      .limit(limitNum);

    const courses = await coursesQuery.exec();

    // Transform data to match frontend format
    const formattedCourses = courses.map((course) => ({
      id: course._id.toString(),
      title: course.title,
      description: course.description,
      author: course.author,
      instructor: course.instructor,
      category: course.category,
      imageUrl: course.imageUrl,
      duration: course.duration,
      level: course.level,
      status: course.status,
      price: course.price,
      rating: course.rating,
      enrolledCount: course.enrolledCount,
      tags: course.tags,
      workKey: course._id.toString(), // For compatibility with frontend
      publishYear: course.createdAt ? new Date(course.createdAt).getFullYear() : null
    }));

    res.json({
      success: true,
      count: formattedCourses.length,
      total: totalCount,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(totalCount / limitNum),
      hasMore: pageNum * limitNum < totalCount,
      courses: formattedCourses
    });
  } catch (error) {
    console.error('Search courses error:', error);
    res.status(500).json({
      error: 'Failed to fetch courses',
      message: error.message || 'An error occurred while fetching courses'
    });
  }
};

/**
 * Get course details from database
 * GET /api/courses/:id
 */
const getCourseDetails = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        error: 'Invalid request',
        message: 'Course ID is required'
      });
    }

    // Fetch course from database
    const course = await Course.findById(id);

    if (!course) {
      return res.status(404).json({
        error: 'Course not found',
        message: 'The requested course does not exist'
      });
    }

    // Transform data to match frontend format
    const formattedCourse = {
      id: course._id.toString(),
      title: course.title,
      description: course.description,
      author: course.author,
      instructor: course.instructor,
      category: course.category,
      imageUrl: course.imageUrl,
      duration: course.duration,
      level: course.level,
      status: course.status,
      price: course.price,
      rating: course.rating,
      enrolledCount: course.enrolledCount,
      tags: course.tags,
      workKey: course._id.toString(),
      publishYear: course.createdAt ? new Date(course.createdAt).getFullYear() : null,
      createdAt: course.createdAt,
      updatedAt: course.updatedAt
    };

    res.json({
      success: true,
      course: formattedCourse
    });
  } catch (error) {
    console.error('Get course details error:', error);
    res.status(500).json({
      error: 'Failed to fetch course details',
      message: error.message || 'An error occurred while fetching course details'
    });
  }
};

/**
 * Get all courses with pagination, sorting, and filtering
 * GET /api/courses/all?category=category&status=status&level=level&sortBy=sortBy&sortOrder=order&page=page&limit=limit
 */
const getAllCourses = async (req, res) => {
  try {
    const { 
      category = '', 
      status = '', 
      level = '',
      sortBy = 'createdAt',
      sortOrder = 'desc',
      page = 1,
      limit = 10
    } = req.query;

    // Build query
    const query = {};

    // Category filter
    if (category && category !== 'All') {
      query.category = category;
    }

    // Status filter
    if (status && status !== 'All') {
      query.status = status;
    }

    // Level filter
    if (level && level !== 'All') {
      query.level = level;
    }

    // Calculate pagination
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    // Build sort object
    const sortOptions = {};
    if (sortBy === 'title') {
      sortOptions.title = sortOrder === 'asc' ? 1 : -1;
    } else if (sortBy === 'rating') {
      sortOptions.rating = sortOrder === 'asc' ? 1 : -1;
    } else if (sortBy === 'enrolledCount') {
      sortOptions.enrolledCount = sortOrder === 'asc' ? 1 : -1;
    } else if (sortBy === 'createdAt') {
      sortOptions.createdAt = sortOrder === 'asc' ? 1 : -1;
    } else {
      sortOptions.createdAt = -1; // Default sort
    }

    // Get total count for pagination
    const totalCount = await Course.countDocuments(query);

    // Fetch courses from database with pagination and sorting
    const courses = await Course.find(query)
      .sort(sortOptions)
      .skip(skip)
      .limit(limitNum)
      .exec();

    const formattedCourses = courses.map((course) => ({
      id: course._id.toString(),
      title: course.title,
      description: course.description,
      author: course.author,
      instructor: course.instructor,
      category: course.category,
      imageUrl: course.imageUrl,
      duration: course.duration,
      level: course.level,
      status: course.status,
      price: course.price,
      rating: course.rating,
      enrolledCount: course.enrolledCount,
      tags: course.tags,
      workKey: course._id.toString(),
      publishYear: course.createdAt ? new Date(course.createdAt).getFullYear() : null
    }));

    res.json({
      success: true,
      count: formattedCourses.length,
      total: totalCount,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(totalCount / limitNum),
      hasMore: pageNum * limitNum < totalCount,
      courses: formattedCourses
    });
  } catch (error) {
    console.error('Get all courses error:', error);
    res.status(500).json({
      error: 'Failed to fetch courses',
      message: error.message || 'An error occurred while fetching courses'
    });
  }
};

module.exports = {
  searchCourses,
  getCourseDetails,
  getAllCourses
};

