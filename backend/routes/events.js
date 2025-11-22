/**
 * Events Routes
 * Handles event search and details
 */

const express = require('express');
const router = express.Router();
const eventsController = require('../controllers/eventsController');

// GET /api/events?q=query
router.get('/', eventsController.searchEvents);

// GET /api/events/all
router.get('/all', eventsController.getAllEvents);

// GET /api/events/:id
router.get('/:id', eventsController.getEventDetails);

module.exports = router;

