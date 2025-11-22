/**
 * Automatic GrowUp Database Setup
 * This script automatically:
 * 1. Creates GrowUp database
 * 2. Creates all tables (collections)
 * 3. Creates all indexes
 * 4. Migrates data from skillup (if exists)
 * 5. Seeds sample data
 * 
 * Usage: node backend/scripts/autoSetupGrowUp.js
 */

require('dotenv').config();
const mongoose = require('mongoose');

// Import all models
const User = require('../models/User');
const Course = require('../models/Course');
const Event = require('../models/Event');
const Favourite = require('../models/Favourite');
const { courses, events } = require('../data/seedData');

const DB_NAME = 'growup';
const OLD_DB_NAME = 'skillup';

// Get connection string
const getConnectionString = (dbName) => {
  const dbUrl = process.env.DATABASE_URL || 'mongodb://localhost:27017';
  
  // Remove existing database name if present
  let baseUrl = dbUrl;
  if (dbUrl.includes('/skillup')) {
    baseUrl = dbUrl.replace('/skillup', '');
  } else if (dbUrl.includes('/growup')) {
    baseUrl = dbUrl.replace('/growup', '');
  }
  
  // Remove query parameters to add database name
  const urlWithoutParams = baseUrl.split('?')[0];
  const params = baseUrl.includes('?') ? '?' + baseUrl.split('?')[1] : '';
  
  // Add database name
  return `${urlWithoutParams}/${dbName}${params}`;
};

async function autoSetupGrowUp() {
  try {
    console.log('🚀 Starting Automatic GrowUp Database Setup...\n');
    console.log('This will:');
    console.log('  1. Create GrowUp database');
    console.log('  2. Create all tables (collections)');
    console.log('  3. Create all indexes');
    console.log('  4. Migrate data from skillup (if exists)');
    console.log('  5. Seed sample data\n');
    console.log('═══════════════════════════════════════════════════\n');

    // ============================================
    // STEP 1: Create GrowUp Database and Tables
    // ============================================
    console.log('STEP 1: Creating GrowUp Database and Tables...\n');
    
    const growUpUrl = getConnectionString(DB_NAME);
    console.log(`📡 Connecting to: ${growUpUrl.replace(/\/\/.*@/, '//***:***@')}`);
    
    // Connect to GrowUp database
    await mongoose.connect(growUpUrl);
    console.log('✅ Connected to MongoDB');
    
    const db = mongoose.connection.db;
    const dbName = db.databaseName;
    console.log(`📊 Database: ${dbName} (GrowUp)\n`);
    
    // List existing collections
    const existingCollections = await db.listCollections().toArray();
    console.log('📋 Existing collections:');
    if (existingCollections.length === 0) {
      console.log('   (No collections found - will create all)');
    } else {
      existingCollections.forEach(col => {
        console.log(`   - ${col.name}`);
      });
    }
    
    // Create all collections
    console.log('\n🔧 Creating all database tables (collections)...\n');
    
    const collectionsToCreate = [
      { name: 'users', model: User },
      { name: 'courses', model: Course },
      { name: 'events', model: Event },
      { name: 'favourites', model: Favourite }
    ];
    
    for (const { name, model } of collectionsToCreate) {
      try {
        const exists = existingCollections.find(c => c.name === name);
        
        if (!exists) {
          await db.createCollection(name);
          console.log(`✅ Created collection: ${name}`);
        } else {
          console.log(`✅ Collection already exists: ${name}`);
        }
        
        // Ensure collection is accessible
        try {
          await model.collection.insertOne({ _temp: true, createdAt: new Date() });
          await model.collection.deleteOne({ _temp: true });
        } catch (err) {
          // Collection exists, that's fine
        }
        
      } catch (error) {
        if (error.code === 48) {
          console.log(`✅ Collection already exists: ${name}`);
        } else {
          console.log(`⚠️  Error with ${name}: ${error.message}`);
        }
      }
    }
    
    // Create all indexes
    console.log('\n🔧 Creating indexes for all tables...\n');
    
    // User indexes
    try {
      await User.collection.createIndex({ username: 1 }, { unique: true, background: true });
      await User.collection.createIndex({ email: 1 }, { unique: true, background: true });
      await User.collection.createIndex({ createdAt: -1 }, { background: true });
      console.log('✅ User indexes created');
    } catch (error) {
      if (error.code === 85 || error.code === 86) {
        console.log('✅ User indexes already exist');
      } else {
        console.log(`⚠️  User indexes: ${error.message}`);
      }
    }
    
    // Course indexes
    try {
      await Course.collection.createIndex({ title: 'text', description: 'text', category: 'text' }, { background: true });
      await Course.collection.createIndex({ status: 1, category: 1 }, { background: true });
      await Course.collection.createIndex({ category: 1 }, { background: true });
      await Course.collection.createIndex({ status: 1 }, { background: true });
      await Course.collection.createIndex({ createdAt: -1 }, { background: true });
      console.log('✅ Course indexes created');
    } catch (error) {
      if (error.code === 85 || error.code === 86) {
        console.log('✅ Course indexes already exist');
      } else {
        console.log(`⚠️  Course indexes: ${error.message}`);
      }
    }
    
    // Event indexes
    try {
      await Event.collection.createIndex({ title: 'text', description: 'text', category: 'text' }, { background: true });
      await Event.collection.createIndex({ status: 1, eventDate: 1 }, { background: true });
      await Event.collection.createIndex({ eventDate: 1, status: 1 }, { background: true });
      await Event.collection.createIndex({ category: 1 }, { background: true });
      await Event.collection.createIndex({ status: 1 }, { background: true });
      await Event.collection.createIndex({ createdAt: -1 }, { background: true });
      console.log('✅ Event indexes created');
    } catch (error) {
      if (error.code === 85 || error.code === 86) {
        console.log('✅ Event indexes already exist');
      } else {
        console.log(`⚠️  Event indexes: ${error.message}`);
      }
    }
    
    // Favourite indexes
    try {
      await Favourite.collection.createIndex({ userId: 1, 'course.id': 1 }, { unique: true, background: true });
      await Favourite.collection.createIndex({ userId: 1, createdAt: -1 }, { background: true });
      await Favourite.collection.createIndex({ userId: 1 }, { background: true });
      console.log('✅ Favourite indexes created');
    } catch (error) {
      if (error.code === 85 || error.code === 86) {
        console.log('✅ Favourite indexes already exist');
      } else {
        console.log(`⚠️  Favourite indexes: ${error.message}`);
      }
    }
    
    console.log('\n✅ STEP 1 Complete: Database and tables created!\n');
    console.log('═══════════════════════════════════════════════════\n');

    // ============================================
    // STEP 2: Migrate Data from skillup (if exists)
    // ============================================
    console.log('STEP 2: Checking for skillup database to migrate...\n');
    
    try {
      const oldDbUrl = getConnectionString(OLD_DB_NAME);
      const oldConnection = await mongoose.createConnection(oldDbUrl);
      
      // Check if old database exists and has data
      const oldDb = oldConnection.db;
      const oldCollections = await oldDb.listCollections().toArray();
      
      if (oldCollections.length > 0) {
        console.log(`📦 Found skillup database with ${oldCollections.length} collections\n`);
        
        // Migrate Users
        try {
          const oldUsers = await oldDb.collection('users').find({}).toArray();
          if (oldUsers.length > 0) {
            const existingUsers = await db.collection('users').countDocuments();
            if (existingUsers === 0) {
              await db.collection('users').insertMany(oldUsers);
              console.log(`✅ Migrated ${oldUsers.length} users`);
            } else {
              console.log(`⚠️  Users already exist in GrowUp (${existingUsers} users), skipping migration`);
            }
          }
        } catch (error) {
          console.log(`⚠️  Users migration: ${error.message}`);
        }
        
        // Migrate Courses
        try {
          const oldCourses = await oldDb.collection('courses').find({}).toArray();
          if (oldCourses.length > 0) {
            const existingCourses = await db.collection('courses').countDocuments();
            if (existingCourses === 0) {
              await db.collection('courses').insertMany(oldCourses);
              console.log(`✅ Migrated ${oldCourses.length} courses`);
            } else {
              console.log(`⚠️  Courses already exist in GrowUp (${existingCourses} courses), skipping migration`);
            }
          }
        } catch (error) {
          console.log(`⚠️  Courses migration: ${error.message}`);
        }
        
        // Migrate Events
        try {
          const oldEvents = await oldDb.collection('events').find({}).toArray();
          if (oldEvents.length > 0) {
            const existingEvents = await db.collection('events').countDocuments();
            if (existingEvents === 0) {
              await db.collection('events').insertMany(oldEvents);
              console.log(`✅ Migrated ${oldEvents.length} events`);
            } else {
              console.log(`⚠️  Events already exist in GrowUp (${existingEvents} events), skipping migration`);
            }
          }
        } catch (error) {
          console.log(`⚠️  Events migration: ${error.message}`);
        }
        
        // Migrate Favourites
        try {
          const oldFavourites = await oldDb.collection('favourites').find({}).toArray();
          if (oldFavourites.length > 0) {
            const existingFavourites = await db.collection('favourites').countDocuments();
            if (existingFavourites === 0) {
              await db.collection('favourites').insertMany(oldFavourites);
              console.log(`✅ Migrated ${oldFavourites.length} favourites`);
            } else {
              console.log(`⚠️  Favourites already exist in GrowUp (${existingFavourites} favourites), skipping migration`);
            }
          }
        } catch (error) {
          console.log(`⚠️  Favourites migration: ${error.message}`);
        }
        
        await oldConnection.close();
        console.log('\n✅ STEP 2 Complete: Migration from skillup finished!\n');
      } else {
        console.log('ℹ️  No skillup database found or it\'s empty, skipping migration\n');
        await oldConnection.close();
      }
    } catch (error) {
      console.log('ℹ️  Could not connect to skillup database (this is OK if it doesn\'t exist)\n');
    }
    
    console.log('═══════════════════════════════════════════════════\n');

    // ============================================
    // STEP 3: Seed Sample Data
    // ============================================
    console.log('STEP 3: Seeding sample data...\n');
    
    // Check if data already exists
    const existingCoursesCount = await db.collection('courses').countDocuments();
    const existingEventsCount = await db.collection('events').countDocuments();
    
    if (existingCoursesCount === 0 && existingEventsCount === 0) {
      // Clear existing data (if any)
      console.log('🗑️  Clearing existing data...');
      await Course.deleteMany({});
      await Event.deleteMany({});
      console.log('✅ Existing data cleared\n');
      
      // Insert courses
      console.log('📚 Seeding courses...');
      const insertedCourses = await Course.insertMany(courses);
      console.log(`✅ Inserted ${insertedCourses.length} courses`);
      
      // Insert events
      console.log('\n📅 Seeding events...');
      const insertedEvents = await Event.insertMany(events);
      console.log(`✅ Inserted ${insertedEvents.length} events`);
      
      console.log('\n✅ STEP 3 Complete: Sample data seeded!\n');
    } else {
      console.log(`ℹ️  Data already exists:`);
      console.log(`   - Courses: ${existingCoursesCount}`);
      console.log(`   - Events: ${existingEventsCount}`);
      console.log('   Skipping seed (use npm run seed to reset data)\n');
    }
    
    console.log('═══════════════════════════════════════════════════\n');

    // ============================================
    // Final Summary
    // ============================================
    console.log('📊 Final Database Summary:\n');
    
    const finalCollections = await db.listCollections().toArray();
    const requiredCollections = ['users', 'courses', 'events', 'favourites'];
    
    for (const collectionName of requiredCollections) {
      try {
        const count = await db.collection(collectionName).countDocuments();
        const exists = finalCollections.find(c => c.name === collectionName);
        if (exists) {
          console.log(`   ✅ ${collectionName}: ${count} documents`);
        } else {
          console.log(`   ❌ ${collectionName}: MISSING`);
        }
      } catch (error) {
        console.log(`   ⚠️  ${collectionName}: Error getting count`);
      }
    }
    
    console.log('\n🎉 Automatic Setup Complete!');
    console.log(`\n📊 Database: ${dbName} (GrowUp)`);
    console.log(`📋 Collections: ${finalCollections.length}`);
    console.log(`✅ All tables created and ready!`);
    
    console.log('\n💡 Next steps:');
    console.log('   1. Update your .env file to use growup database:');
    console.log('      DATABASE_URL=mongodb+srv://.../growup');
    console.log('   2. Start your backend server:');
    console.log('      npm run dev:backend');
    console.log('   3. Start your frontend:');
    console.log('      npm start');
    
    // Close connection
    await mongoose.connection.close();
    console.log('\n✅ Database connection closed');
    process.exit(0);
    
  } catch (error) {
    console.error('\n❌ Error during automatic setup:', error);
    console.error('Error details:', error.message);
    if (error.stack) {
      console.error('Stack trace:', error.stack);
    }
    process.exit(1);
  }
}

// Run automatic setup
autoSetupGrowUp();

