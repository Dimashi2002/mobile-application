/**
 * Authentication Routes
 * Handles user login and registration
 */

const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { validateLogin, validateRegister } = require('../middleware/validation');

// POST /api/auth/login
router.post('/login', validateLogin, authController.login);

// POST /api/auth/register
router.post('/register', validateRegister, authController.register);

module.exports = router;

