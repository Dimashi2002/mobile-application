/**
 * Database Configuration
 * MongoDB connection using Mongoose
 */

const mongoose = require('mongoose');

// MongoDB connection URL
// Database Name: GrowUp (MongoDB uses lowercase: growup)
// For local development: mongodb://localhost:27017/growup
// For MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/growup
// Note: Password with special characters must be URL encoded
// Example: <DNw@2002> becomes %3CDNw%402002%3E
// 
// IMPORTANT: Make sure your .env file has DATABASE_URL pointing to growup database
// Example: DATABASE_URL=mongodb+srv://username:password@cluster.mongodb.net/growup
const MONGODB_URI = process.env.DATABASE_URL || 'mongodb://localhost:27017/growup';

/**
 * Connect to MongoDB
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(MONGODB_URI, {
      // These options are no longer needed in Mongoose 6+, but kept for compatibility
      // useNewUrlParser: true,
      // useUnifiedTopology: true,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📊 Database: ${conn.connection.name}`);
    
    return conn;
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    process.exit(1);
  }
};

/**
 * Disconnect from MongoDB
 */
const disconnectDB = async () => {
  try {
    await mongoose.disconnect();
    console.log('MongoDB disconnected');
  } catch (error) {
    console.error('Error disconnecting from MongoDB:', error);
  }
};

// Handle connection events
mongoose.connection.on('connected', () => {
  console.log('Mongoose connected to MongoDB');
});

mongoose.connection.on('error', (err) => {
  console.error('Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('Mongoose disconnected');
});

// Graceful shutdown
process.on('SIGINT', async () => {
  await disconnectDB();
  process.exit(0);
});

// Export connect function for direct use
const connect = async () => {
  return await connectDB();
};

module.exports = {
  connectDB,
  disconnectDB,
  connect,
  mongoose
};

