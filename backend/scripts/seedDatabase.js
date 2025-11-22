/**
 * Database Seeding Script for GrowUp
 * Populates the database with sample courses and events data
 * 
 * Usage: node backend/scripts/seedDatabase.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Course = require('../models/Course');
const Event = require('../models/Event');
const { courses, events } = require('../data/seedData');
const database = require('../config/database');

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding for GrowUp...\n');

    // Connect to database
    await database.connectDB();
    console.log('✅ Connected to MongoDB');

    const db = mongoose.connection.db;
    const dbName = db.databaseName;
    console.log(`📊 Database: ${dbName} (GrowUp)\n`);

    // Check if collections exist
    const collections = await db.listCollections().toArray();
    const hasCourses = collections.find(c => c.name === 'courses');
    const hasEvents = collections.find(c => c.name === 'events');

    if (!hasCourses || !hasEvents) {
      console.log('⚠️  Warning: Collections may not exist. Run migration first:');
      console.log('   node backend/scripts/migrateDatabase.js\n');
    }

    // Clear existing data (optional - comment out if you want to keep existing data)
    console.log('🗑️  Clearing existing data...');
    const deletedCourses = await Course.deleteMany({});
    const deletedEvents = await Event.deleteMany({});
    console.log(`   - Deleted ${deletedCourses.deletedCount} courses`);
    console.log(`   - Deleted ${deletedEvents.deletedCount} events`);
    console.log('✅ Existing data cleared\n');

    // Insert courses
    console.log('📚 Seeding courses...');
    const insertedCourses = await Course.insertMany(courses);
    console.log(`✅ Inserted ${insertedCourses.length} courses`);
    
    // Display course categories
    const courseCategories = [...new Set(insertedCourses.map(c => c.category))];
    console.log(`   Categories: ${courseCategories.join(', ')}`);

    // Insert events
    console.log('\n📅 Seeding events...');
    const insertedEvents = await Event.insertMany(events);
    console.log(`✅ Inserted ${insertedEvents.length} events`);
    
    // Display event categories
    const eventCategories = [...new Set(insertedEvents.map(e => e.category))];
    console.log(`   Categories: ${eventCategories.join(', ')}`);

    // Verify data
    console.log('\n📊 Verifying seeded data...');
    const courseCount = await Course.countDocuments();
    const eventCount = await Event.countDocuments();
    console.log(`   - Courses in database: ${courseCount}`);
    console.log(`   - Events in database: ${eventCount}`);

    console.log('\n🎉 Database seeding completed successfully!');
    console.log(`\n📊 Summary:`);
    console.log(`   Database: ${dbName} (GrowUp)`);
    console.log(`   - Courses: ${insertedCourses.length}`);
    console.log(`   - Events: ${insertedEvents.length}`);
    console.log(`   - Total: ${insertedCourses.length + insertedEvents.length} items`);

    console.log('\n💡 Next steps:');
    console.log('   1. Start your backend server:');
    console.log('      npm run dev:backend');
    console.log('   2. Start your frontend:');
    console.log('      npm start');

    // Close connection
    await mongoose.connection.close();
    console.log('\n✅ Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Error seeding database:', error);
    if (error.code === 11000) {
      console.error('   Duplicate key error - some data may already exist');
    }
    process.exit(1);
  }
}

// Run seeding
seedDatabase();
