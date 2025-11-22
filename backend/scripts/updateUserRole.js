/**
 * Script to update user role directly in the database
 * Usage: node scripts/updateUserRole.js <userId> <role>
 * Example: node scripts/updateUserRole.js 691013d86aea14e7e8741113 admin
 */

// Load environment variables
require('dotenv').config();

const mongoose = require('mongoose');
const User = require('../models/User');
const { connectDB, disconnectDB } = require('../config/database');

// Get command line arguments
const userId = process.argv[2];
const newRole = process.argv[3];

// Validate arguments
if (!userId || !newRole) {
  console.error('❌ Error: Missing arguments');
  console.log('Usage: node scripts/updateUserRole.js <userId> <role>');
  console.log('Example: node scripts/updateUserRole.js 691013d86aea14e7e8741113 admin');
  console.log('Valid roles: user, admin, instructor');
  process.exit(1);
}

// Validate role
const validRoles = ['user', 'admin', 'instructor'];
if (!validRoles.includes(newRole)) {
  console.error(`❌ Error: Invalid role "${newRole}"`);
  console.log(`Valid roles are: ${validRoles.join(', ')}`);
  process.exit(1);
}

// Main function
async function updateUserRole() {
  try {
    console.log('🔄 Connecting to database...');
    await connectDB();
    
    console.log(`🔍 Finding user with ID: ${userId}`);
    const user = await User.findById(userId);
    
    if (!user) {
      console.error(`❌ Error: User with ID "${userId}" not found`);
      await disconnectDB();
      process.exit(1);
    }
    
    console.log(`📋 Current user info:`);
    console.log(`   - Username: ${user.username}`);
    console.log(`   - Email: ${user.email}`);
    console.log(`   - Current Role: ${user.role}`);
    
    if (user.role === newRole) {
      console.log(`ℹ️  User already has role "${newRole}"`);
      await disconnectDB();
      process.exit(0);
    }
    
    console.log(`🔄 Updating role from "${user.role}" to "${newRole}"...`);
    user.role = newRole;
    await user.save();
    
    console.log(`✅ Successfully updated user role!`);
    console.log(`📋 Updated user info:`);
    console.log(`   - Username: ${user.username}`);
    console.log(`   - Email: ${user.email}`);
    console.log(`   - New Role: ${user.role}`);
    console.log(`\n⚠️  Note: User needs to log out and log back in for the new role to take effect in the JWT token.`);
    
    await disconnectDB();
    console.log('✅ Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error updating user role:', error.message);
    await disconnectDB();
    process.exit(1);
  }
}

// Run the script
updateUserRole();

