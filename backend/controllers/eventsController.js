/**
 * Events Controller
 * Handles event operations from database
 */

const Event = require('../models/Event');

/**
 * Search events from database
 * GET /api/events?q=query&category=category&status=status
 */
const searchEvents = async (req, res) => {
  try {
    const { q = '', category = '', status = '', limit = 50 } = req.query;

    // Build query
    const query = {};

    // Category filter
    if (category) {
      query.category = category;
    }

    // Status filter
    if (status) {
      query.status = status;
    }

    // Text search - use regex for case-insensitive search
    if (q && q.trim() !== '') {
      const searchRegex = new RegExp(q.trim(), 'i');
      query.$or = [
        { title: searchRegex },
        { description: searchRegex },
        { category: searchRegex },
        { organizer: searchRegex }
      ];
    }

    // Fetch events from database
    let eventsQuery = Event.find(query);

    // Sort by event date (upcoming first)
    eventsQuery = eventsQuery.sort({ eventDate: 1 });

    // Limit results
    eventsQuery = eventsQuery.limit(parseInt(limit));

    const events = await eventsQuery.exec();

    // Transform data to match frontend format
    const formattedEvents = events.map((event) => ({
      id: event._id.toString(),
      title: event.title,
      description: event.description,
      organizer: event.organizer,
      category: event.category,
      imageUrl: event.imageUrl,
      location: event.location,
      venue: event.venue,
      eventDate: event.eventDate,
      eventTime: event.eventTime,
      endDate: event.endDate,
      status: event.status,
      capacity: event.capacity,
      registeredCount: event.registeredCount,
      isFree: event.isFree,
      price: event.price,
      tags: event.tags,
      workKey: event._id.toString(), // For compatibility with frontend
      publishYear: event.eventDate ? new Date(event.eventDate).getFullYear() : null
    }));

    res.json({
      success: true,
      count: formattedEvents.length,
      events: formattedEvents
    });
  } catch (error) {
    console.error('Search events error:', error);
    res.status(500).json({
      error: 'Failed to fetch events',
      message: error.message || 'An error occurred while fetching events'
    });
  }
};

/**
 * Get event details from database
 * GET /api/events/:id
 */
const getEventDetails = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        error: 'Invalid request',
        message: 'Event ID is required'
      });
    }

    // Fetch event from database
    const event = await Event.findById(id);

    if (!event) {
      return res.status(404).json({
        error: 'Event not found',
        message: 'The requested event does not exist'
      });
    }

    // Transform data to match frontend format
    const formattedEvent = {
      id: event._id.toString(),
      title: event.title,
      description: event.description,
      organizer: event.organizer,
      category: event.category,
      imageUrl: event.imageUrl,
      location: event.location,
      venue: event.venue,
      eventDate: event.eventDate,
      eventTime: event.eventTime,
      endDate: event.endDate,
      status: event.status,
      capacity: event.capacity,
      registeredCount: event.registeredCount,
      isFree: event.isFree,
      price: event.price,
      tags: event.tags,
      workKey: event._id.toString(),
      publishYear: event.eventDate ? new Date(event.eventDate).getFullYear() : null,
      createdAt: event.createdAt,
      updatedAt: event.updatedAt
    };

    res.json({
      success: true,
      event: formattedEvent
    });
  } catch (error) {
    console.error('Get event details error:', error);
    res.status(500).json({
      error: 'Failed to fetch event details',
      message: error.message || 'An error occurred while fetching event details'
    });
  }
};

/**
 * Get all events (no search)
 * GET /api/events/all
 */
const getAllEvents = async (req, res) => {
  try {
    const { limit = 100 } = req.query;

    const events = await Event.find({})
      .sort({ eventDate: 1 })
      .limit(parseInt(limit))
      .exec();

    const formattedEvents = events.map((event) => ({
      id: event._id.toString(),
      title: event.title,
      description: event.description,
      organizer: event.organizer,
      category: event.category,
      imageUrl: event.imageUrl,
      location: event.location,
      venue: event.venue,
      eventDate: event.eventDate,
      eventTime: event.eventTime,
      endDate: event.endDate,
      status: event.status,
      capacity: event.capacity,
      registeredCount: event.registeredCount,
      isFree: event.isFree,
      price: event.price,
      tags: event.tags,
      workKey: event._id.toString(),
      publishYear: event.eventDate ? new Date(event.eventDate).getFullYear() : null
    }));

    res.json({
      success: true,
      count: formattedEvents.length,
      events: formattedEvents
    });
  } catch (error) {
    console.error('Get all events error:', error);
    res.status(500).json({
      error: 'Failed to fetch events',
      message: error.message || 'An error occurred while fetching events'
    });
  }
};

module.exports = {
  searchEvents,
  getEventDetails,
  getAllEvents
};

