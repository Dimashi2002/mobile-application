/**
 * Favourites Controller
 * Handles user favourites management with MongoDB
 */

const Favourite = require('../models/Favourite');

/**
 * Get user favourites
 * GET /api/favourites
 */
const getFavourites = async (req, res) => {
  try {
    const userId = req.user.id;

    // Get favourites for the authenticated user
    const favourites = await Favourite.find({ userId })
      .sort({ createdAt: -1 }) // Most recent first
      .lean(); // Convert to plain JavaScript objects

    res.json({
      success: true,
      count: favourites.length,
      favourites: favourites.map(fav => ({
        id: fav.course.id,
        title: fav.course.title,
        description: fav.course.description || '',
        author: fav.course.author || 'Unknown Author',
        instructor: fav.course.instructor || fav.course.author || 'Unknown Author',
        category: fav.course.category || 'General',
        imageUrl: fav.course.imageUrl || null,
        duration: fav.course.duration || 'Self-paced',
        level: fav.course.level || 'All Levels',
        status: fav.course.status || 'Available',
        price: fav.course.price || 0,
        rating: fav.course.rating || 0,
        enrolledCount: fav.course.enrolledCount || 0,
        tags: fav.course.tags || [],
        workKey: fav.course.workKey || fav.course.id,
        publishYear: fav.course.publishYear || null
      }))
    });
  } catch (error) {
    console.error('Get favourites error:', error);
    res.status(500).json({
      error: 'Failed to fetch favourites',
      message: 'An error occurred while fetching favourites'
    });
  }
};

/**
 * Add favourite
 * POST /api/favourites
 */
const addFavourite = async (req, res) => {
  try {
    const userId = req.user.id;
    const course = req.body;

    console.log('Add favourite request received:', {
      userId,
      courseId: course?.id,
      courseTitle: course?.title,
      hasCourse: !!course
    });

    if (!course || !course.id) {
      console.error('Invalid course data:', course);
      return res.status(400).json({
        error: 'Invalid request',
        message: 'Course data is required. Course must have an id field.'
      });
    }

    // Check if favourite already exists
    const existingFavourite = await Favourite.findOne({
      userId,
      'course.id': course.id
    });

    if (existingFavourite) {
      console.log('Favourite already exists:', existingFavourite._id);
      return res.status(400).json({
        error: 'Already favourited',
        message: 'This course is already in your favourites'
      });
    }

    // Create new favourite with all course fields
    const newFavourite = new Favourite({
      userId,
      course: {
        id: course.id,
        title: course.title || 'Untitled',
        description: course.description || '',
        author: course.author || 'Unknown Author',
        instructor: course.instructor || course.author || 'Unknown Author',
        category: course.category || 'General',
        imageUrl: course.imageUrl || null,
        duration: course.duration || 'Self-paced',
        level: course.level || 'All Levels',
        status: course.status || 'Available',
        price: course.price || 0,
        rating: course.rating || 0,
        enrolledCount: course.enrolledCount || 0,
        tags: course.tags || [],
        workKey: course.workKey || course.id || null,
        publishYear: course.publishYear || null
      }
    });

    console.log('Saving favourite to database...');
    await newFavourite.save();
    console.log('Favourite saved successfully:', newFavourite._id);

    res.status(201).json({
      success: true,
      message: 'Course added to favourites',
      favourite: {
        id: newFavourite.course.id,
        title: newFavourite.course.title,
        description: newFavourite.course.description,
        author: newFavourite.course.author,
        instructor: newFavourite.course.instructor || newFavourite.course.author,
        category: newFavourite.course.category || 'General',
        imageUrl: newFavourite.course.imageUrl,
        duration: newFavourite.course.duration || 'Self-paced',
        level: newFavourite.course.level || 'All Levels',
        status: newFavourite.course.status,
        price: newFavourite.course.price || 0,
        rating: newFavourite.course.rating || 0,
        enrolledCount: newFavourite.course.enrolledCount || 0,
        tags: newFavourite.course.tags || [],
        workKey: newFavourite.course.workKey || newFavourite.course.id,
        publishYear: newFavourite.course.publishYear || null
      }
    });
  } catch (error) {
    console.error('Add favourite error:', error);
    console.error('Error stack:', error.stack);
    console.error('Error details:', {
      name: error.name,
      message: error.message,
      code: error.code,
      keyPattern: error.keyPattern,
      keyValue: error.keyValue
    });
    
    // Handle duplicate key error
    if (error.code === 11000) {
      return res.status(400).json({
        error: 'Already favourited',
        message: 'This course is already in your favourites'
      });
    }

    // Handle validation errors
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        error: 'Validation error',
        message: error.message || 'Invalid course data'
      });
    }

    res.status(500).json({
      error: 'Failed to add favourite',
      message: error.message || 'An error occurred while adding favourite'
    });
  }
};

/**
 * Remove favourite
 * DELETE /api/favourites/:id
 */
const removeFavourite = async (req, res) => {
  try {
    const userId = req.user.id;
    const courseId = req.params.id;

    // Find and remove favourite
    const favourite = await Favourite.findOneAndDelete({
      userId,
      'course.id': courseId
    });

    if (!favourite) {
      return res.status(404).json({
        error: 'Not found',
        message: 'Favourite not found'
      });
    }

    res.json({
      success: true,
      message: 'Course removed from favourites'
    });
  } catch (error) {
    console.error('Remove favourite error:', error);
    res.status(500).json({
      error: 'Failed to remove favourite',
      message: 'An error occurred while removing favourite'
    });
  }
};

module.exports = {
  getFavourites,
  addFavourite,
  removeFavourite
};
