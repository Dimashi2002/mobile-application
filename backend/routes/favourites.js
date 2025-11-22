/**
 * Favourites Routes
 * Handles user favourites management
 */

const express = require('express');
const router = express.Router();
const favouritesController = require('../controllers/favouritesController');
const { authenticateToken } = require('../middleware/auth');

// All favourites routes require authentication
router.use(authenticateToken);

// GET /api/favourites
router.get('/', favouritesController.getFavourites);

// POST /api/favourites
router.post('/', favouritesController.addFavourite);

// DELETE /api/favourites/:id
router.delete('/:id', favouritesController.removeFavourite);

module.exports = router;

