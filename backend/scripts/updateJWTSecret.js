/**
 * Update JWT Secret in .env file
 * Generates a secure random JWT secret and updates the .env file
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

// Generate a secure random JWT secret (128 characters)
const generateJWTSecret = () => {
  return crypto.randomBytes(64).toString('hex');
};

// Path to .env file
const envPath = path.join(__dirname, '..', '.env');

try {
  // Check if .env file exists
  if (!fs.existsSync(envPath)) {
    console.error('❌ .env file not found!');
    console.log('💡 Run: node scripts/updateEnv.js first to create .env file');
    process.exit(1);
  }

  // Read current .env file
  let envContent = fs.readFileSync(envPath, 'utf8');

  // Generate new JWT secret
  const newJWTSecret = generateJWTSecret();

  // Update JWT_SECRET in .env file
  // Match any existing JWT_SECRET line and replace it
  const jwtSecretRegex = /^JWT_SECRET=.*$/m;
  
  if (jwtSecretRegex.test(envContent)) {
    // Replace existing JWT_SECRET
    envContent = envContent.replace(jwtSecretRegex, `JWT_SECRET=${newJWTSecret}`);
  } else {
    // Add JWT_SECRET if it doesn't exist
    envContent += `\n# JWT Secret (IMPORTANT: Use a strong, random secret in production!)\nJWT_SECRET=${newJWTSecret}\n`;
  }

  // Write updated .env file
  fs.writeFileSync(envPath, envContent, 'utf8');

  console.log('✅ JWT_SECRET updated successfully in .env file!');
  console.log(`\n🔐 New JWT Secret: ${newJWTSecret}`);
  console.log(`\n⚠️  IMPORTANT: Keep this secret secure and never commit it to Git!`);
  console.log(`\n💡 Next step: Restart your backend server for changes to take effect.`);
} catch (error) {
  console.error('❌ Error updating JWT_SECRET:', error.message);
  process.exit(1);
}

