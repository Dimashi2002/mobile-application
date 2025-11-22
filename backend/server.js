/**
 * Backend API Server for GrowUp - Campus & Education Tech Platform
 * 
 * Node.js/Express backend that matches the frontend requirements
 * 
 * Features:
 * - Authentication (Login, Register)
 * - Courses API (from database)
 * - Events API (from database)
 * - Favourites API
 * - User Management
 */

const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Import database connection
const database = require('./config/database');

// Import routes
const authRoutes = require('./routes/auth');
const coursesRoutes = require('./routes/courses');
const eventsRoutes = require('./routes/events');
const favouritesRoutes = require('./routes/favourites');
const usersRoutes = require('./routes/users');
const adminRoutes = require('./routes/admin');
const instructorRoutes = require('./routes/instructor');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Routes
app.get('/', (req, res) => {
  res.json({
    message: 'GrowUp Backend API - Campus & Education Tech Platform',
    version: '1.0.0',
    status: 'running',
    endpoints: {
      health: '/api/health',
      auth: {
        login: 'POST /api/auth/login',
        register: 'POST /api/auth/register'
      },
      courses: {
        search: 'GET /api/courses?q=query',
        all: 'GET /api/courses/all',
        details: 'GET /api/courses/:id'
      },
      events: {
        search: 'GET /api/events?q=query',
        all: 'GET /api/events/all',
        details: 'GET /api/events/:id'
      },
      favourites: {
        list: 'GET /api/favourites',
        add: 'POST /api/favourites',
        remove: 'DELETE /api/favourites/:id'
      },
      users: {
        profile: 'GET /api/users/profile'
      },
      admin: {
        users: 'GET /api/admin/users',
        dashboard: 'GET /api/admin/dashboard',
        courses: 'GET /api/admin/courses'
      },
      instructor: {
        courses: 'GET /api/instructor/courses',
        dashboard: 'GET /api/instructor/dashboard'
      }
    }
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/courses', coursesRoutes);
app.use('/api/events', eventsRoutes);
app.use('/api/favourites', favouritesRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/instructor', instructorRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Something went wrong!',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found',
    path: req.path
  });
});

// Connect to database and start server
const startServer = async () => {
  try {
    // Connect to MongoDB
    await database.connect();
    
    // Start server
    app.listen(PORT, () => {
      console.log(`🚀 GrowUp Backend server running on port ${PORT}`);
      console.log(`📍 Health check: http://localhost:${PORT}/api/health`);
      console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

// Start the server
startServer();

module.exports = app;
