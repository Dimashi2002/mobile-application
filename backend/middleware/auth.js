/**
 * Authentication Middleware
 * Verifies JWT tokens for protected routes
 */

const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

/**
 * Authenticate token middleware
 * Verifies JWT token from Authorization header
 */
const authenticateToken = (req, res, next) => {
  try {
    // Get token from Authorization header
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({
        error: 'Unauthorized',
        message: 'Access token is required'
      });
    }

    // Verify token
    jwt.verify(token, JWT_SECRET, (err, decoded) => {
      if (err) {
        console.error('JWT verification error:', err);
        return res.status(403).json({
          error: 'Forbidden',
          message: 'Invalid or expired token'
        });
      }

      // Log decoded token for debugging
      console.log('JWT decoded:', {
        id: decoded.id,
        username: decoded.username,
        role: decoded.role
      });

      // Attach user info to request (id is now MongoDB ObjectId)
      req.user = {
        id: decoded.id,
        username: decoded.username,
        email: decoded.email,
        role: decoded.role || 'user'
      };
      next();
    });
  } catch (error) {
    console.error('Authentication error:', error);
    res.status(500).json({
      error: 'Authentication failed',
      message: 'An error occurred during authentication'
    });
  }
};

/**
 * Role-based authorization middleware
 * Checks if user has required role(s)
 * @param {string|string[]} roles - Required role(s)
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      console.error('Authorize: No user in request');
      return res.status(401).json({
        error: 'Unauthorized',
        message: 'Authentication required'
      });
    }

    const userRole = req.user.role || 'user';
    
    console.log('Role check:', {
      userRole,
      requiredRoles: roles,
      hasAccess: roles.includes(userRole)
    });
    
    if (!roles.includes(userRole)) {
      return res.status(403).json({
        error: 'Forbidden',
        message: `You do not have permission to access this resource. Required role: ${roles.join(' or ')}, Your role: ${userRole}`
      });
    }

    next();
  };
};

module.exports = {
  authenticateToken,
  authorize
};

