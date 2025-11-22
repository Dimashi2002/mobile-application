# GrowUp - Backend API

Node.js/Express backend API for the GrowUp Campus & Education Tech Platform.

## Why Node.js/Express?

**Node.js/Express** is the most suitable backend language for this React Native project because:

1. **Same Language**: JavaScript/Node.js matches the frontend (React Native)
2. **Common Choice**: Most popular backend for React Native applications
3. **Easy Integration**: Seamless integration with React Native frontend
4. **Rich Ecosystem**: Large package ecosystem (npm)
5. **Code Sharing**: Can share utilities and types between frontend and backend
6. **Performance**: Fast and efficient for API development
7. **Community**: Large community and extensive documentation

## Features

- ✅ **Authentication**: Login and Registration with JWT
- ✅ **Courses API**: Proxy to Open Library API
- ✅ **Favourites API**: User favourites management
- ✅ **User Management**: User profile endpoints
- ✅ **Validation**: Request validation middleware
- ✅ **Error Handling**: Comprehensive error handling
- ✅ **Security**: Password hashing with bcrypt, JWT authentication

## Project Structure

```
backend/
├── server.js              # Main server file
├── routes/                # API routes
│   ├── auth.js            # Authentication routes
│   ├── courses.js        # Courses routes
│   ├── favourites.js     # Favourites routes
│   └── users.js          # Users routes
├── controllers/          # Business logic
│   ├── authController.js
│   ├── coursesController.js
│   ├── favouritesController.js
│   └── usersController.js
├── models/                # Data models
│   ├── userModel.js
│   └── favouriteModel.js
├── middleware/            # Middleware functions
│   ├── auth.js           # JWT authentication
│   └── validation.js     # Request validation
├── utils/                 # Utility functions
├── package.json           # Dependencies
├── .env.example           # Environment variables template
└── README.md              # This file
```

## Installation

1. Install dependencies:
```bash
cd backend
npm install
```

2. Copy environment variables:
```bash
cp .env.example .env
```

3. Update `.env` file with your configuration:
```env
PORT=3000
NODE_ENV=development
JWT_SECRET=your-secret-key-change-in-production
```

## Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:3000` (or the port specified in `.env`)

## API Endpoints

### Authentication

#### POST /api/auth/login
Login user
```json
{
  "username": "demo",
  "password": "password123"
}
```

#### POST /api/auth/register
Register new user
```json
{
  "username": "newuser",
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe"
}
```

### Courses

#### GET /api/courses?q=query
Search courses
- Query params: `q` (search query), `limit` (default: 50)

#### GET /api/courses/:workKey
Get course details
- Params: `workKey` (Open Library work key)

### Favourites (Requires Authentication)

#### GET /api/favourites
Get user favourites
- Headers: `Authorization: Bearer <token>`

#### POST /api/favourites
Add favourite
- Headers: `Authorization: Bearer <token>`
- Body: Course object

#### DELETE /api/favourites/:id
Remove favourite
- Headers: `Authorization: Bearer <token>`
- Params: `id` (course id)

### Users (Requires Authentication)

#### GET /api/users/profile
Get user profile
- Headers: `Authorization: Bearer <token>`

## Authentication

The API uses JWT (JSON Web Tokens) for authentication:

1. User logs in or registers
2. Server returns a JWT token
3. Client includes token in `Authorization` header for protected routes
4. Format: `Authorization: Bearer <token>`

## Data Storage

Currently uses in-memory storage (arrays) for:
- Users
- Favourites

**For production**, replace with a database:
- **MongoDB** (NoSQL) - Recommended for Node.js
- **PostgreSQL** (SQL) - Also a good choice
- **MySQL** (SQL) - Traditional option

## Example: Adding Database

### MongoDB Example

1. Install MongoDB:
```bash
npm install mongoose
```

2. Create database connection:
```javascript
// config/database.js
const mongoose = require('mongoose');

mongoose.connect(process.env.DATABASE_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});
```

3. Create User schema:
```javascript
// models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  firstName: String,
  lastName: String
});

module.exports = mongoose.model('User', userSchema);
```

## Testing

### Using Postman or cURL

#### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"demo","password":"password123"}'
```

#### Get Courses
```bash
curl http://localhost:3000/api/courses?q=education
```

#### Get Favourites (with token)
```bash
curl http://localhost:3000/api/favourites \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 3000 |
| `NODE_ENV` | Environment (development/production) | development |
| `JWT_SECRET` | JWT secret key | (required) |
| `DATABASE_URL` | Database connection string | (optional) |

## Security Notes

1. **JWT Secret**: Change `JWT_SECRET` in production
2. **Password Hashing**: Uses bcrypt for password hashing
3. **CORS**: Configured for cross-origin requests
4. **Validation**: Request validation for all inputs
5. **Error Handling**: Comprehensive error handling

## Future Enhancements

- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] User password reset
- [ ] Email verification
- [ ] Rate limiting
- [ ] API documentation (Swagger)
- [ ] Unit tests
- [ ] Integration tests
- [ ] Caching (Redis)
- [ ] File upload support
- [ ] WebSocket support

## License

This project is created for educational purposes as part of IN3210 Mobile Applications Development assignment.
