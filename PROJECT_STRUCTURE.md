# Project Structure

## Overview

This project is organized into separate frontend and backend folders for better code organization and maintainability.

**Project Name**: GrowUp

```
Mobile Application Project/
├── frontend/              # React Native Mobile App (Expo)
│   ├── src/               # Source code
│   │   ├── components/    # Reusable components
│   │   ├── navigation/    # Navigation configuration
│   │   ├── screens/       # Screen components
│   │   ├── services/     # API services
│   │   ├── store/         # Redux store
│   │   └── utils/         # Utility functions
│   ├── assets/            # Images, icons, etc.
│   ├── App.js             # Main app component
│   ├── index.js           # Entry point
│   ├── app.json           # Expo configuration
│   ├── babel.config.js    # Babel configuration
│   ├── metro.config.js    # Metro bundler configuration
│   └── package.json       # Frontend dependencies
│
├── backend/               # Backend API Server
│   ├── server.js          # Main server file
│   ├── package.json       # Backend dependencies
│   ├── .env.example       # Environment variables template
│   ├── .gitignore         # Git ignore file
│   └── README.md          # Backend documentation
│
├── package.json           # Root package.json (workspace configuration)
├── README.md              # Main project documentation
├── ASSIGNMENT_REQUIREMENTS.md  # Assignment requirements
└── PROJECT_STRUCTURE.md   # This file
```

## Frontend Structure

```
frontend/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Button.js
│   │   ├── InputField.js
│   │   └── CourseCard.js
│   │
│   ├── navigation/        # Navigation setup
│   │   └── AppNavigator.js
│   │
│   ├── screens/           # Screen components
│   │   ├── auth/
│   │   │   ├── LoginScreen.js
│   │   │   └── RegisterScreen.js
│   │   ├── home/
│   │   │   └── HomeScreen.js
│   │   ├── details/
│   │   │   └── DetailsScreen.js
│   │   ├── favourites/
│   │   │   └── FavouritesScreen.js
│   │   └── profile/
│   │       └── ProfileScreen.js
│   │
│   ├── services/          # API services
│   │   └── authService.js
│   │
│   ├── store/             # Redux store
│   │   ├── index.js
│   │   └── slices/
│   │       ├── authSlice.js
│   │       ├── coursesSlice.js
│   │       ├── favouritesSlice.js
│   │       └── themeSlice.js
│   │
│   └── utils/             # Utility functions
│       ├── storage.js
│       ├── theme.js
│       └── validation.js
│
├── assets/                # Static assets
│   └── icon.png
│
├── App.js                 # Main app component
├── index.js              # Entry point
├── app.json              # Expo configuration
├── babel.config.js       # Babel configuration
├── metro.config.js       # Metro bundler configuration
└── package.json          # Frontend dependencies
```

## Backend Structure

```
backend/
├── server.js             # Main server file
├── package.json         # Backend dependencies
├── .env.example         # Environment variables template
├── .gitignore          # Git ignore file
└── README.md           # Backend documentation
```

## Getting Started

### Install All Dependencies

From the root directory:

```bash
npm run install:all
```

This will install dependencies for:
- Root workspace
- Frontend
- Backend

### Run Frontend

From the root directory:

```bash
npm start
# or
npm run start:frontend
```

Or from the frontend directory:

```bash
cd frontend
npm start
```

### Run Backend

From the root directory:

```bash
npm run start:backend
# or for development with nodemon
npm run dev:backend
```

Or from the backend directory:

```bash
cd backend
npm start
# or
npm run dev
```

## Development Workflow

1. **Frontend Development**
   - Work in `frontend/` directory
   - All React Native code goes in `frontend/src/`
   - Run `npm start` from `frontend/` directory

2. **Backend Development**
   - Work in `backend/` directory
   - Add API endpoints in `backend/server.js`
   - Run `npm run dev` from `backend/` directory for auto-reload

3. **Full Stack Development**
   - Run both frontend and backend simultaneously
   - Frontend: `npm run start:frontend` (in one terminal)
   - Backend: `npm run dev:backend` (in another terminal)

## File Organization Principles

1. **Separation of Concerns**
   - Frontend and backend are completely separate
   - Each has its own `package.json` and dependencies
   - Clear boundaries between client and server code

2. **Modular Structure**
   - Components are reusable and self-contained
   - Services handle API communication
   - Utils contain shared utility functions

3. **Scalability**
   - Easy to add new features
   - Clear structure for team collaboration
   - Backend can be extended independently

## Notes

- The frontend currently uses external APIs (DummyJSON, Open Library)
- The backend is a placeholder and can be extended for custom functionality
- Both frontend and backend can be developed and deployed independently
- The root `package.json` manages the workspace configuration

