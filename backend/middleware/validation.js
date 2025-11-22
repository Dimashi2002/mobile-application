/**
 * Validation Middleware
 * Validates request data for authentication routes
 */

const { body, validationResult } = require('express-validator');

/**
 * Handle validation errors
 */
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    // Log validation errors for debugging
    console.log('Validation errors:', errors.array());
    console.log('Request body:', req.body);
    
    // Get first error message for user-friendly response
    const firstError = errors.array()[0];
    return res.status(400).json({
      error: 'Validation failed',
      message: firstError.msg || 'Please check your input data',
      errors: errors.array()
    });
  }
  
  next();
};

/**
 * Validate login request
 */
const validateLogin = [
  body('username')
    .trim()
    .notEmpty()
    .withMessage('Username is required')
    .isLength({ min: 3 })
    .withMessage('Username must be at least 3 characters'),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),
  handleValidationErrors
];

/**
 * Validate register request
 */
const validateRegister = [
  body('username')
    .trim()
    .notEmpty()
    .withMessage('Username is required')
    .isLength({ min: 3 })
    .withMessage('Username must be at least 3 characters'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Invalid email address'),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),
  body('firstName')
    .optional({ checkFalsy: true })
    .trim()
    .custom((value) => {
      // If provided, must be at least 2 characters
      if (value && value.length > 0 && value.length < 2) {
        throw new Error('First name must be at least 2 characters');
      }
      return true;
    }),
  body('lastName')
    .optional({ checkFalsy: true })
    .trim()
    .custom((value) => {
      // If provided, must be at least 2 characters
      if (value && value.length > 0 && value.length < 2) {
        throw new Error('Last name must be at least 2 characters');
      }
      return true;
    }),
  handleValidationErrors
];

module.exports = {
  validateLogin,
  validateRegister
};

