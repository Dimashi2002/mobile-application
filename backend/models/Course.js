/**
 * Course Model
 * MongoDB schema for courses using Mongoose
 */

const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Course title is required'],
    trim: true,
    index: true
  },
  description: {
    type: String,
    required: [true, 'Course description is required'],
    trim: true
  },
  author: {
    type: String,
    default: 'Unknown Author',
    trim: true
  },
  instructor: {
    type: String,
    trim: true
  },
  instructorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  category: {
    type: String,
    trim: true,
    index: true
  },
  imageUrl: {
    type: String,
    default: null
  },
  duration: {
    type: String,
    default: 'N/A'
  },
  level: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced', 'All Levels'],
    default: 'All Levels'
  },
  status: {
    type: String,
    enum: ['Available', 'Upcoming', 'Completed', 'Full'],
    default: 'Available',
    index: true
  },
  price: {
    type: Number,
    default: 0
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0
  },
  enrolledCount: {
    type: Number,
    default: 0
  },
  tags: [{
    type: String,
    trim: true
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Indexes for better query performance
courseSchema.index({ title: 'text', description: 'text', category: 'text' });
courseSchema.index({ status: 1, category: 1 });
courseSchema.index({ createdAt: -1 });

const Course = mongoose.model('Course', courseSchema);

module.exports = Course;

