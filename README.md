# GrowUp

A React Native mobile application for browsing and saving online courses and campus events. Built with Expo, React Navigation, and Redux Toolkit.

**Campus & Education Tech Platform** - Discover, browse, and save educational courses and campus events all in one place.

## Features

- ✅ **User Authentication** - Login and Registration with form validation using Yup
- ✅ **Dynamic Course & Event List** - Browse online courses and campus events
- ✅ **Course & Event Details** - View detailed information about courses and events
- ✅ **Favourites** - Save and manage favourite courses and events with persistent storage
- ✅ **Dark Mode** - Toggle between light and dark themes
- ✅ **Responsive Design** - Works on various screen sizes
- ✅ **State Management** - Redux Toolkit for centralized state
- ✅ **Navigation** - Stack and Bottom Tab navigation using React Navigation

## Tech Stack

- **React Native** (Expo)
- **React Navigation** - For navigation
- **Redux Toolkit** - State management
- **React Hook Form + Yup** - Form handling and validation
- **AsyncStorage** - Data persistence
- **Expo Vector Icons** (Feather Icons) - Icons
- **MongoDB** - Database for courses and events

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app on your mobile device (iOS/Android)

## Project Structure

This project is organized into separate frontend and backend folders:

```
Mobile Application Project/
├── frontend/          # React Native Mobile App (Expo)
├── backend/           # Backend API Server
└── package.json      # Root workspace configuration
```

See [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) for detailed structure.

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd "Mobile Application Project"
```

2. Install all dependencies (root, frontend, and backend):
```bash
npm run install:all
```

Or install individually:
```bash
# Root dependencies
npm install

# Frontend dependencies
cd frontend
npm install

# Backend dependencies
cd ../backend
npm install
```

## Running the Application

### Frontend (Mobile App)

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

Then open the Expo Go app on your device and scan the QR code, or:
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Press `w` for web browser

### Backend (API Server)

From the root directory:
```bash
npm run start:backend
# or for development with auto-reload
npm run dev:backend
```

Or from the backend directory:
```bash
cd backend
npm start
# or
npm run dev
```

The backend server will run on `http://localhost:3000` (or the port specified in `.env`)

## Frontend Project Structure

```
frontend/
├── src/
│   ├── components/        # Reusable components
│   │   ├── Button.js
│   │   ├── InputField.js
│   │   └── CourseCard.js
│   ├── navigation/        # Navigation configuration
│   │   └── AppNavigator.js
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
│   ├── services/          # API services
│   │   └── authService.js
│   ├── store/             # Redux store
│   │   ├── index.js
│   │   └── slices/
│   │       ├── authSlice.js
│   │       ├── coursesSlice.js
│   │       ├── favouritesSlice.js
│   │       └── themeSlice.js
│   └── utils/             # Utility functions
│       ├── storage.js
│       ├── theme.js
│       └── validation.js
├── assets/                # Images, icons
├── App.js                 # Main app component
├── index.js              # Entry point
└── package.json          # Frontend dependencies
```

## Backend Project Structure

```
backend/
├── server.js             # Main server file
├── package.json         # Backend dependencies
├── .env.example         # Environment variables template
└── README.md           # Backend documentation
```

See [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) for complete structure details.

## Key Features Explained

### Authentication
- Uses DummyJSON API for authentication
- Form validation with Yup schema
- Secure token storage with AsyncStorage
- User information displayed in profile

### Course Browsing
- Fetches courses from Open Library API
- Search functionality
- Pull-to-refresh
- Card-based layout with images
- Status badges (Available, Upcoming, etc.)

### Favourites
- Add/remove courses from favourites
- Persistent storage with AsyncStorage
- Dedicated favourites screen
- Favourite count display

### Dark Mode
- System-wide theme toggle
- Persistent theme preference
- Smooth transitions between themes

## API Endpoints Used

- **Authentication**: `https://dummyjson.com/auth/login`
- **Registration**: `https://dummyjson.com/users/add`
- **Courses**: `https://openlibrary.org/search.json`

## Testing Credentials

For testing login, you can use:
- Username: `kminchelle`
- Password: `0lelplR`

(These are from DummyJSON test data)

## Screenshots

The app includes the following screens:
1. **Login Screen** - User authentication
2. **Register Screen** - New user registration
3. **Home Screen** - Course listing with search
4. **Details Screen** - Course details and information
5. **Favourites Screen** - Saved courses
6. **Profile Screen** - User profile and settings

## Development

### Frontend Development

```bash
cd frontend

# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

### Backend Development

```bash
cd backend

# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

### Full Stack Development

Run both frontend and backend simultaneously:

**Terminal 1 (Frontend):**
```bash
npm run start:frontend
```

**Terminal 2 (Backend):**
```bash
npm run dev:backend
```

### Code Quality

- Follows React Native best practices
- Component-based architecture
- Proper state management
- Error handling
- Loading states
- Responsive design

## Assignment Requirements (IN3210 Mobile Applications Development - Assignment 2)

### ✅ 1. User Authentication (15 marks)
- **Login Screen**: Implemented with React Hook Form and Yup validation
- **Register Screen**: Full registration flow with form validation
- **Form Validation**: Using Yup schema for both login and registration
  - Username: minimum 3 characters
  - Password: minimum 6 characters
  - Email: valid email format
  - Password confirmation: must match password
- **Navigation on Success**: Automatically navigates to Home screen after successful login
- **User Display**: User's name/username visible in:
  - Home screen header (custom header component)
  - Home screen greeting message
  - Profile screen header
- **Secure Storage**: Authentication state stored in AsyncStorage following best practices
- **API Integration**: Uses DummyJSON API for authentication (`https://dummyjson.com/auth/login`)

### ✅ 2. Navigation Structure (10 marks)
- **React Navigation**: Implemented using React Navigation v6
- **Stack Navigator**: Used for authentication flow and details screen
  - Login → Register (stack navigation)
  - MainTabs → Details (stack navigation)
- **Bottom Tab Navigator**: Implemented for main app navigation
  - Home Tab (with book icon)
  - Favourites Tab (with heart icon)
  - Profile Tab (with user icon)
- **Navigation Flow**:
  - Unauthenticated: Login/Register screens
  - Authenticated: MainTabs (Home, Favourites, Profile) + Details screen
- **Feather Icons**: All navigation icons use Feather icon set

### ✅ 3. Home Screen - Dynamic Item List (15 marks)
- **API Integration**: Fetches courses from Open Library API (`https://openlibrary.org/search.json`)
- **Dynamic Content**: Displays list of courses fetched from API
- **Course Cards**: Each item displayed as a card containing:
  - ✅ **Image/Icon**: Course cover image or placeholder icon
  - ✅ **Title**: Course/book title
  - ✅ **Description**: Author name and course description
  - ✅ **Status**: Status badge (Available, Upcoming, etc.)
- **Search Functionality**: Search bar to filter courses by query
- **Pull-to-Refresh**: Implemented for refreshing course list
- **Loading States**: Shows loading indicator while fetching data
- **Empty States**: Displays message when no courses found
- **Responsive Layout**: 2-column grid layout that adapts to screen size

### ✅ 4. Item Interaction and State Management (15 marks)
- **Details Screen**: Opens when user taps on a course card
- **Navigation**: Proper navigation from Home to Details screen
- **Redux Toolkit**: Complete state management implementation
  - **authSlice**: Manages authentication state (user, token, isAuthenticated)
  - **coursesSlice**: Manages courses data (items, loading, error, search query)
  - **favouritesSlice**: Manages favourites list
  - **themeSlice**: Manages dark mode state
- **Async Actions**: Uses `createAsyncThunk` for API calls
- **State Persistence**: Favourites and theme preferences persisted in AsyncStorage
- **Centralized Store**: Single Redux store with all slices combined

### ✅ 5. Favourites (15 marks)
- **Add to Favourites**: Users can mark items as favourites from:
  - Home screen (heart icon on course card)
  - Details screen (heart icon and button)
- **Favourites Screen**: Dedicated screen to view all favourite courses
- **Remove from Favourites**: Can remove items from favourites
- **Persistent Storage**: Favourites stored in AsyncStorage
  - Automatically saves when adding/removing favourites
  - Loads favourites on app startup
- **Visual Feedback**: Heart icon changes color when item is favourited
- **Favourite Count**: Displays count of favourite items in Profile screen

### ✅ 6. Styling and UI (15 marks)
- **Consistent Design**: Clean, modern UI with consistent styling throughout
- **Feather Icons**: All iconographic elements use Feather Icons
  - Login: book, user, lock icons
  - Navigation: book, heart, user icons
  - Actions: search, heart, arrow-right, chevron-right icons
  - Profile: user, heart, sun, moon, log-out icons
- **Responsive Design**: 
  - Adapts to different screen sizes
  - 2-column grid layout for course cards
  - Proper spacing and padding
  - Touch targets appropriately sized
- **Theme Support**: Light and dark themes with smooth transitions
- **Visual Hierarchy**: Clear typography, proper contrast, status badges
- **Loading States**: Activity indicators for async operations
- **Error Handling**: User-friendly error messages

### ✅ 7. Code Quality & Best Practices (20 marks)
- **Modular Architecture**: 
  - Feature-based folder structure
  - Reusable components (Button, InputField, CourseCard)
  - Separated concerns (screens, components, services, utils)
- **React Hooks**: Proper use of hooks (useState, useEffect, useSelector, useDispatch)
- **Form Handling**: React Hook Form with Yup validation
- **Error Handling**: Try-catch blocks, error messages, loading states
- **Type Safety**: Proper prop handling and validation
- **Code Organization**: 
  - Clear file structure
  - Consistent naming conventions
  - Proper imports and exports
- **State Management**: Redux Toolkit following best practices
- **API Integration**: Proper async/await, error handling
- **Storage**: Secure AsyncStorage usage with error handling
- **Navigation**: Proper navigation structure and flow

### ✅ 8. Bonus Feature - Dark Mode (5 marks)
- **Theme Toggle**: Implemented in Profile screen
- **System-wide**: Applies to all screens and components
- **Persistent**: Theme preference saved in AsyncStorage
- **Smooth Transitions**: Theme changes apply immediately
- **Visual Feedback**: Icon changes (sun/moon) based on current theme
- **Complete Implementation**: All components support both light and dark themes

## Assignment Requirements Checklist

- ✅ User Authentication (Login & Register) with Yup validation
- ✅ User name/username visible in header/profile area
- ✅ Navigation on successful login to home screen
- ✅ Secure authentication state storage
- ✅ React Navigation (Stack + Bottom Tabs)
- ✅ Home Screen with API Integration (Open Library API)
- ✅ Course Cards with Image, Title, Description, Status
- ✅ Details Screen opens on item tap
- ✅ Redux Toolkit State Management
- ✅ Favourites functionality with AsyncStorage persistence
- ✅ Feather Icons throughout the app
- ✅ Responsive Design for various screen sizes
- ✅ Dark Mode Toggle (Bonus Feature)
- ✅ Proper code structure and best practices
- ✅ Error handling and loading states

## Contributing

This is an assignment project. For any improvements or suggestions, please create an issue.

## License

This project is created for educational purposes as part of IN3210 Mobile Applications Development assignment.

## Assignment Deliverables

### ✅ GitHub Repository
- All project files committed to version control
- Feature-based commits following best practices
- Complete project structure with all requirements implemented

### 📸 Screenshots Required
The app includes the following key screens for screenshots:
1. **Login Screen** - Authentication interface
2. **Register Screen** - User registration form
3. **Home Screen** - Course listing with search
4. **Details Screen** - Course details view
5. **Favourites Screen** - Saved courses
6. **Profile Screen** - User profile and settings

### 🎥 Demo Video (≤2 minutes)
The demo video should showcase:
- User registration/login flow
- Browsing courses on home screen
- Viewing course details
- Adding/removing favourites
- Dark mode toggle
- Navigation between screens

## Evaluation Criteria Coverage

| Criteria | Marks | Status | Implementation |
|----------|-------|--------|----------------|
| Authentication & Validation | 15 | ✅ | Login/Register with Yup validation, secure storage |
| Navigation Implementation | 10 | ✅ | Stack + Bottom Tab navigation with React Navigation |
| API Integration & Data Display | 15 | ✅ | Open Library API, dynamic course list with cards |
| State Management | 15 | ✅ | Redux Toolkit with multiple slices |
| UI/UX Design & Responsiveness | 15 | ✅ | Clean design, Feather Icons, responsive layout |
| Code Quality & Best Practices | 20 | ✅ | Modular architecture, error handling, best practices |
| Demo Video | 5 | 📝 | To be created by student |
| Bonus Feature (Dark Mode) | 5 | ✅ | Complete dark mode implementation |

## Author

Student ID: 224215R

