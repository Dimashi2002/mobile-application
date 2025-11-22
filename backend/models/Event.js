/**
 * Event Model
 * MongoDB schema for campus events using Mongoose
 */

const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Event title is required'],
    trim: true,
    index: true
  },
  description: {
    type: String,
    required: [true, 'Event description is required'],
    trim: true
  },
  organizer: {
    type: String,
    default: 'Campus',
    trim: true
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
  location: {
    type: String,
    required: [true, 'Event location is required'],
    trim: true
  },
  venue: {
    type: String,
    trim: true
  },
  eventDate: {
    type: Date,
    required: [true, 'Event date is required'],
    index: true
  },
  eventTime: {
    type: String,
    default: 'TBA'
  },
  endDate: {
    type: Date
  },
  status: {
    type: String,
    enum: ['Upcoming', 'Ongoing', 'Completed', 'Cancelled'],
    default: 'Upcoming',
    index: true
  },
  capacity: {
    type: Number,
    default: 0
  },
  registeredCount: {
    type: Number,
    default: 0
  },
  isFree: {
    type: Boolean,
    default: true
  },
  price: {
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
eventSchema.index({ title: 'text', description: 'text', category: 'text' });
eventSchema.index({ status: 1, eventDate: 1 });
eventSchema.index({ eventDate: 1, status: 1 });
eventSchema.index({ createdAt: -1 });

const Event = mongoose.model('Event', eventSchema);

module.exports = Event;

