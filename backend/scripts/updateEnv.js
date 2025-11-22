/**
 * Update .env file with MongoDB connection string
 * Adds growup database name to the connection string
 */

const fs = require('fs');
const path = require('path');

// Your MongoDB connection string
const MONGODB_URL = 'mongodb+srv://dimashiwickramage2002_db_user:D2YO7gW8OMYvFFwX@cluster0.zdizi6d.mongodb.net/?appName=Cluster0';

// Add growup database name
const getConnectionString = () => {
  // Remove existing database name if present
  let baseUrl = MONGODB_URL;
  
  // Remove database name if exists
  if (baseUrl.includes('/skillup')) {
    baseUrl = baseUrl.replace('/skillup', '');
  } else if (baseUrl.includes('/growup')) {
    baseUrl = baseUrl.replace('/growup', '');
  }
  
  // Remove query parameters to add database name
  const urlWithoutParams = baseUrl.split('?')[0];
  const params = baseUrl.includes('?') ? baseUrl.split('?')[1] : '';
  
  // Ensure URL ends with .net (not .net/)
  let cleanUrl = urlWithoutParams;
  if (cleanUrl.endsWith('/')) {
    cleanUrl = cleanUrl.slice(0, -1);
  }
  
  // Add growup database name
  const dbName = '/growup';
  
  // Reconstruct with database name
  if (params) {
    // If there are existing params, add database name before them
    // Combine params with retryWrites and w=majority
    const paramList = params.split('&');
    if (!paramList.includes('retryWrites=true')) {
      paramList.push('retryWrites=true');
    }
    if (!paramList.some(p => p.startsWith('w='))) {
      paramList.push('w=majority');
    }
    return `${cleanUrl}${dbName}?${paramList.join('&')}`;
  } else {
    // If no params, add database name and default params
    return `${cleanUrl}${dbName}?retryWrites=true&w=majority`;
  }
};

const DATABASE_URL = getConnectionString();

// .env file content
const envContent = `# Environment Variables for GrowUp Backend
# Database Configuration
# Database Name: GrowUp (MongoDB uses lowercase: growup)
DATABASE_URL=${DATABASE_URL}

# Server Configuration
PORT=3000
NODE_ENV=development

# JWT Secret (IMPORTANT: Use a strong, random secret in production!)
# Generate a secure secret using: node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
# Or use any long, random string (at least 32 characters recommended)
# Example secure secret: 899bf511ab513fb4ede867ca32b98b0edfd43b6e5524e67ea01614f589adba6f0bd8dab622e8520f2bc20ef8770a443f88a137f9536247f20b87ef05921d9578
JWT_SECRET=your-secret-key-change-in-production
`;

// Path to .env file
const envPath = path.join(__dirname, '..', '.env');

try {
  // Write .env file
  fs.writeFileSync(envPath, envContent, 'utf8');
  console.log('✅ .env file updated successfully!');
  console.log(`\n📊 Database URL: ${DATABASE_URL.replace(/\/\/.*@/, '//***:***@')}`);
  console.log(`📊 Database Name: growup (GrowUp)`);
  console.log(`\n💡 Next step: Run automatic setup:`);
  console.log(`   npm run setup:db`);
} catch (error) {
  console.error('❌ Error updating .env file:', error.message);
  process.exit(1);
}

