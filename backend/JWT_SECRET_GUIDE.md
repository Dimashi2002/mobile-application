# JWT Secret Configuration Guide

## What is JWT_SECRET?

JWT_SECRET is a secret key used to sign and verify JSON Web Tokens (JWT) for authentication. It's critical for security - if someone gets your JWT_SECRET, they can create fake tokens and impersonate users.

## How to Set JWT_SECRET in .env File

### Option 1: Generate a Secure Random Secret (Recommended)

Run this command in your backend directory:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

This will generate a secure 128-character hexadecimal string. Copy the output and use it as your JWT_SECRET.

### Option 2: Use a Long Random String

You can use any long, random string (at least 32 characters recommended). For example:

```
JWT_SECRET=my-super-secret-jwt-key-2025-growup-platform-secure-token
```

### Option 3: Use the Generated Secret Below

Here's a pre-generated secure secret you can use:

```
JWT_SECRET=899bf511ab513fb4ede867ca32b98b0edfd43b6e5524e67ea01614f589adba6f0bd8dab622e8520f2bc20ef8770a443f88a137f9536247f20b87ef05921d9578
```

## .env File Format

Your `.env` file in the `backend` directory should look like this:

```env
# Environment Variables for GrowUp Backend
DATABASE_URL=mongodb+srv://username:password@cluster.mongodb.net/growup?retryWrites=true&w=majority

PORT=3000
NODE_ENV=development

# JWT Secret - Replace with your secure secret
JWT_SECRET=your-secure-secret-key-here
```

## Important Security Notes

1. **Never commit .env to Git** - The .env file is already in .gitignore
2. **Use different secrets for different environments** - Development, staging, and production should have different secrets
3. **Keep it secret** - Never share your JWT_SECRET publicly
4. **Change it if compromised** - If you suspect your secret is compromised, generate a new one and all users will need to log in again

## How to Update JWT_SECRET

1. Open `backend/.env` file
2. Find the line: `JWT_SECRET=your-secret-key-change-in-production`
3. Replace `your-secret-key-change-in-production` with your secure secret
4. Save the file
5. Restart your backend server

## Example .env File

```env
# Environment Variables for GrowUp Backend
# Database Configuration
DATABASE_URL=mongodb+srv://dimashiwickramage2002_db_user:D2YO7gW8OMYvFFwX@cluster0.zdizi6d.mongodb.net/growup?appName=Cluster0&retryWrites=true&w=majority

# Server Configuration
PORT=3000
NODE_ENV=development

# JWT Secret (IMPORTANT: Use a strong, random secret!)
JWT_SECRET=899bf511ab513fb4ede867ca32b98b0edfd43b6e5524e67ea01614f589adba6f0bd8dab622e8520f2bc20ef8770a443f88a137f9536247f20b87ef05921d9578
```

## Verification

After setting JWT_SECRET, restart your backend server. The server will use this secret to:
- Sign JWT tokens when users log in
- Verify JWT tokens on protected routes
- Check user roles for role-based access control

If you see authentication errors, make sure:
1. JWT_SECRET is set in .env file
2. No extra spaces around the `=` sign
3. The secret is on a single line
4. You've restarted the server after changing .env

