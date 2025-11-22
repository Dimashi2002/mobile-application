/**
 * Favourite Model
 * MongoDB schema for user favourites using Mongoose
 */

const mongoose = require('mongoose');

const favouriteSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required'],
    index: true
  },
  course: {
    id: {
      type: String,
      required: [true, 'Course ID is required']
    },
    title: {
      type: String,
      required: [true, 'Course title is required']
    },
    description: String,
    author: String,
    instructor: String,
    category: String,
    imageUrl: String,
    duration: String,
    level: String,
    status: {
      type: String,
      default: 'Available'
    },
    price: Number,
    rating: Number,
    enrolledCount: Number,
    tags: [String],
    workKey: String,
    publishYear: Number
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Compound index to ensure one user can't favourite the same course twice
favouriteSchema.index({ userId: 1, 'course.id': 1 }, { unique: true });

// Index for faster queries
favouriteSchema.index({ userId: 1, createdAt: -1 });

const Favourite = mongoose.model('Favourite', favouriteSchema);

module.exports = Favourite;

