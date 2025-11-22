/**
 * Authentication Controller
 * Handles login and registration logic with MongoDB
 */

const jwt = require('jsonwebtoken');
const User = require('../models/User');

// JWT Secret (in production, use environment variable)
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

/**
 * Login user
 * POST /api/auth/login
 */
const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Find user by username and include password
    const user = await User.findOne({ username }).select('+password');
    
    if (!user) {
      return res.status(401).json({
        error: 'Invalid credentials',
        message: 'Username or password is incorrect'
      });
    }

    // Verify password
    const isValidPassword = await user.comparePassword(password);
    
    if (!isValidPassword) {
      return res.status(401).json({
        error: 'Invalid credentials',
        message: 'Username or password is incorrect'
      });
    }

    // Update lastLogin and increment loginCount
    user.lastLogin = new Date();
    user.loginCount = (user.loginCount || 0) + 1;
    await user.save();

    // Ensure role is set (default to 'user' if not set)
    const userRole = user.role || 'user';
    
    console.log('Login - User role:', userRole);
    console.log('Login - User ID:', user._id);

    // Generate JWT token with role information
    const tokenPayload = {
      id: user._id.toString(),
      username: user.username,
      email: user.email,
      role: userRole
    };
    
    console.log('JWT Token payload:', tokenPayload);
    
    const token = jwt.sign(
      tokenPayload,
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Return user data (without password) and token
    res.json({
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role || 'user',
        lastLogin: user.lastLogin,
        loginCount: user.loginCount
      },
      token
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      error: 'Login failed',
      message: 'An error occurred during login. Please try again.'
    });
  }
};

/**
 * Register new user
 * POST /api/auth/register
 */
const register = async (req, res) => {
  try {
    const { username, email, password, firstName, lastName } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [{ username }, { email }]
    });
    
    if (existingUser) {
      return res.status(400).json({
        error: 'User already exists',
        message: existingUser.username === username 
          ? 'Username is already registered'
          : 'Email is already registered'
      });
    }

    // Create new user (password will be hashed by pre-save hook)
    const newUser = new User({
      username,
      email,
      password,
      firstName: firstName || '',
      lastName: lastName || ''
    });

    // Save user to MongoDB
    await newUser.save();
    
    // Log successful registration
    console.log(`✅ User registered successfully: ${newUser.username} (ID: ${newUser._id})`);
    console.log(`📊 User saved to database: skillup.users`);

    // Set initial login information
    newUser.lastLogin = new Date();
    newUser.loginCount = 1;
    await newUser.save();

    // Ensure role is set (default to 'user' if not set)
    const userRole = newUser.role || 'user';
    
    console.log('Register - User role:', userRole);
    console.log('Register - User ID:', newUser._id);

    // Generate JWT token with role information
    const tokenPayload = {
      id: newUser._id.toString(),
      username: newUser.username,
      email: newUser.email,
      role: userRole
    };
    
    console.log('JWT Token payload:', tokenPayload);
    
    const token = jwt.sign(
      tokenPayload,
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Return user data (without password) and token
    res.status(201).json({
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        role: newUser.role || 'user',
        lastLogin: newUser.lastLogin,
        loginCount: newUser.loginCount
      },
      token
    });
  } catch (error) {
    console.error('Registration error:', error);
    
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        error: 'Validation failed',
        message: messages.join(', ')
      });
    }

    // Handle duplicate key error
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern)[0];
      return res.status(400).json({
        error: 'User already exists',
        message: `${field} is already registered`
      });
    }

    res.status(500).json({
      error: 'Registration failed',
      message: 'An error occurred during registration. Please try again.'
    });
  }
};

const authController = {
  login,
  register
};

module.exports = authController;
