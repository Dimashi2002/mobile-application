import React, { useEffect, useState, useRef } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { NavigationContainer, CommonActions } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Feather } from '@expo/vector-icons';
import { useSelector, useDispatch } from 'react-redux';
import { storage } from '../utils/storage';

import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import HomeScreen from '../screens/home/HomeScreen';
import DetailsScreen from '../screens/details/DetailsScreen';
import FavouritesScreen from '../screens/favourites/FavouritesScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import AdminDashboardScreen from '../screens/admin/AdminDashboardScreen';
import AdminUsersScreen from '../screens/admin/AdminUsersScreen';
import AdminCoursesScreen from '../screens/admin/AdminCoursesScreen';
import CreateCourseScreen from '../screens/admin/CreateCourseScreen';
import EditCourseScreen from '../screens/admin/EditCourseScreen';
import InstructorDashboardScreen from '../screens/instructor/InstructorDashboardScreen';
import InstructorCoursesScreen from '../screens/instructor/InstructorCoursesScreen';

import { setUser, login } from '../store/slices/authSlice';
import { setFavourites, fetchFavourites } from '../store/slices/favouritesSlice';
import { setTheme } from '../store/slices/themeSlice';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Custom Header Component for Home Screen
const HomeHeader = () => {
  const user = useSelector((state) => state.auth.user);
  const isDarkMode = useSelector((state) => state.theme.isDarkMode);
  const colors = isDarkMode
    ? { primary: '#6200ee', background: '#121212', text: '#ffffff', card: '#1e1e1e' }
    : { primary: '#6200ee', background: '#f5f5f5', text: '#000000', card: '#ffffff' };
  const userName = user?.firstName || user?.username || 'User';
  
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <Text style={{ color: colors.text, fontSize: 18, fontWeight: 'bold' }}>
        {userName}
      </Text>
    </View>
  );
};

const MainTabs = () => {
  const isDarkMode = useSelector((state) => state.theme.isDarkMode);
  const user = useSelector((state) => state.auth.user);
  const userRole = user?.role || 'user';
  const colors = isDarkMode
    ? { primary: '#6200ee', background: '#121212', text: '#ffffff', card: '#1e1e1e' }
    : { primary: '#6200ee', background: '#f5f5f5', text: '#000000', card: '#ffffff' };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'book-open' : 'book';
          } else if (route.name === 'Favourites') {
            iconName = focused ? 'heart' : 'heart';
          } else if (route.name === 'Admin') {
            iconName = focused ? 'shield' : 'shield';
          } else if (route.name === 'Instructor') {
            iconName = focused ? 'book-open' : 'book';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'user' : 'user';
          }

          return <Feather name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: '#gray',
        headerStyle: {
          backgroundColor: colors.card,
        },
        headerTintColor: colors.text,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: isDarkMode ? '#333' : '#e0e0e0',
        },
      })}
    >
      {userRole === 'admin' ? (
        <>
          <Tab.Screen 
            name="Admin" 
            component={AdminDashboardScreen}
            options={{ 
              headerShown: true,
              title: 'Admin Dashboard'
            }}
          />
          <Tab.Screen 
            name="Profile" 
            component={ProfileScreen}
            options={{ headerShown: true }}
          />
        </>
      ) : userRole === 'instructor' ? (
        <>
          <Tab.Screen 
            name="Home" 
            component={HomeScreen}
            options={{
              headerShown: true,
              headerTitle: () => <HomeHeader />,
            }}
          />
          <Tab.Screen 
            name="Instructor" 
            component={InstructorDashboardScreen}
            options={{ 
              headerShown: true,
              title: 'Instructor Dashboard'
            }}
          />
          <Tab.Screen 
            name="Favourites" 
            component={FavouritesScreen}
            options={{ headerShown: true }}
          />
          <Tab.Screen 
            name="Profile" 
            component={ProfileScreen}
            options={{ headerShown: true }}
          />
        </>
      ) : (
        <>
          <Tab.Screen 
            name="Home" 
            component={HomeScreen}
            options={{
              headerShown: true,
              headerTitle: () => <HomeHeader />,
            }}
          />
          <Tab.Screen 
            name="Favourites" 
            component={FavouritesScreen}
            options={{ headerShown: true }}
          />
          <Tab.Screen 
            name="Profile" 
            component={ProfileScreen}
            options={{ headerShown: true }}
          />
        </>
      )}
    </Tab.Navigator>
  );
};

const AppNavigator = () => {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const isDarkMode = useSelector((state) => state.theme.isDarkMode);
  const [isLoading, setIsLoading] = useState(true);
  const navigationRef = useRef(null);
  const theme = isDarkMode ? 'dark' : 'light';
  const colors = theme === 'dark' 
    ? { primary: '#6200ee', background: '#121212', text: '#ffffff', card: '#1e1e1e' }
    : { primary: '#6200ee', background: '#f5f5f5', text: '#000000', card: '#ffffff' };

  // Watch for authentication changes and reset navigation
  useEffect(() => {
    console.log('AppNavigator: isAuthenticated changed to:', isAuthenticated);
    
    if (!isLoading && navigationRef.current) {
      console.log('AppNavigator: Navigation state - isAuthenticated:', isAuthenticated);
      
      // If user logged out, reset navigation to Login screen
      if (!isAuthenticated) {
        console.log('AppNavigator: User logged out, resetting navigation to Login...');
        // Reset navigation immediately
        if (navigationRef.current) {
          try {
            navigationRef.current.dispatch(
              CommonActions.reset({
                index: 0,
                routes: [{ name: 'Login' }],
              })
            );
            console.log('AppNavigator: Navigation reset to Login screen');
          } catch (error) {
            console.error('AppNavigator: Error resetting navigation:', error);
            // Retry after a short delay if first attempt fails
            setTimeout(() => {
              if (navigationRef.current) {
                try {
                  navigationRef.current.dispatch(
                    CommonActions.reset({
                      index: 0,
                      routes: [{ name: 'Login' }],
                    })
                  );
                } catch (retryError) {
                  console.error('AppNavigator: Retry navigation reset also failed:', retryError);
                }
              }
            }, 200);
          }
        }
      }
    }
  }, [isAuthenticated, isLoading]);

  // Track if we've already loaded persisted data to prevent re-loading after logout
  const hasLoadedPersistedData = useRef(false);

  useEffect(() => {
    // Only load persisted data once on mount
    if (hasLoadedPersistedData.current) {
      return;
    }

    const loadPersistedData = async () => {
      try {
        setIsLoading(true);
        const user = await storage.getItem('user');
        const token = await storage.getItem('token');
        const favourites = await storage.getItem('favourites');
        const isDarkModeStored = await storage.getItem('isDarkMode');

        // Only auto-login if both user and token exist
        // This only runs once on mount, so isAuthenticated will be false initially
        if (user && token) {
          try {
            // Parse user data
            const userData = JSON.parse(user);
            
            console.log('AppNavigator: Auto-login from persisted data');
            // Set both user and token in auth state
            dispatch(login({
              user: userData,
              token: token
            }));
            
            // Load favourites from database when user is logged in
            // This will automatically fallback to local storage if token is expired
            try {
              await dispatch(fetchFavourites());
            } catch (error) {
              // Only log non-auth errors
              if (!error.isAuthError && !error.message?.includes('expired') && !error.message?.includes('session has expired')) {
                console.error('Error loading favourites from database:', error);
              }
              // Fallback to local storage if database fails
              if (favourites) {
                dispatch(setFavourites(JSON.parse(favourites)));
              }
            }
          } catch (parseError) {
            console.error('Error parsing user data:', parseError);
            // If parsing fails, clear storage and show login
            await storage.removeItem('user');
            await storage.removeItem('token');
          }
        } else {
          // If not logged in, ensure state is cleared
          // Use local storage for favourites
          if (favourites) {
            dispatch(setFavourites(JSON.parse(favourites)));
          }
        }

        if (isDarkModeStored !== null) {
          dispatch(setTheme(JSON.parse(isDarkModeStored)));
        }

        hasLoadedPersistedData.current = true;
      } catch (error) {
        console.error('Error loading persisted data:', error);
        // On error, ensure we show login screen
        try {
          await storage.removeItem('user');
          await storage.removeItem('token');
        } catch (clearError) {
          console.error('Error clearing storage:', clearError);
        }
        hasLoadedPersistedData.current = true;
      } finally {
        setIsLoading(false);
      }
    };

    loadPersistedData();
  }, [dispatch]); // Only run once on mount, don't include isAuthenticated to prevent re-running after logout

  // Show loading screen while checking authentication
  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background }}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={{ marginTop: 16, color: colors.text }}>Loading...</Text>
      </View>
    );
  }

  return (
    <NavigationContainer
      ref={navigationRef}
      key={isAuthenticated ? 'authenticated' : 'unauthenticated'}
      onReady={() => {
        console.log('AppNavigator: NavigationContainer ready, isAuthenticated:', isAuthenticated);
        // If not authenticated when ready, ensure we're on Login screen
        if (!isAuthenticated && navigationRef.current) {
          console.log('AppNavigator: Not authenticated, ensuring Login screen is shown');
          try {
            navigationRef.current.dispatch(
              CommonActions.reset({
                index: 0,
                routes: [{ name: 'Login' }],
              })
            );
          } catch (error) {
            console.error('AppNavigator: Error resetting to Login on ready:', error);
          }
        }
      }}
      onStateChange={() => {
        console.log('AppNavigator: Navigation state changed, isAuthenticated:', isAuthenticated);
      }}
      theme={{
        dark: isDarkMode,
        colors: {
          primary: colors.primary,
          background: colors.background,
          card: colors.card,
          text: colors.text,
          border: colors.text,
          notification: colors.primary,
        },
      }}
    >
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.card,
          },
          headerTintColor: colors.text,
          cardStyle: { backgroundColor: colors.background },
          // Note: shadow* deprecation warning is from react-navigation's internal styles
          // This is a known issue with react-native-web and cannot be fixed directly
        }}
        initialRouteName={isAuthenticated ? "MainTabs" : "Login"}
      >
        {!isAuthenticated ? (
          <>
            <Stack.Screen 
              name="Login" 
              component={LoginScreen}
              options={{ 
                headerShown: false,
                animationTypeForReplace: 'pop'
              }}
            />
            <Stack.Screen 
              name="Register" 
              component={RegisterScreen}
              options={{ 
                headerShown: false,
                animationTypeForReplace: 'pop'
              }}
            />
          </>
        ) : (
          <>
            <Stack.Screen 
              name="MainTabs" 
              component={MainTabs}
              options={{ headerShown: false }}
            />
            <Stack.Screen 
              name="Details" 
              component={DetailsScreen}
              options={{
                headerShown: true,
                headerBackTitleVisible: false,
              }}
            />
            {/* Admin Screens */}
            <Stack.Screen 
              name="AdminUsers" 
              component={AdminUsersScreen}
              options={{
                headerShown: true,
                title: 'Manage Users',
              }}
            />
            <Stack.Screen 
              name="AdminCourses" 
              component={AdminCoursesScreen}
              options={{
                headerShown: true,
                title: 'Manage Courses',
              }}
            />
            {/* Instructor Screens */}
            <Stack.Screen 
              name="InstructorCourses" 
              component={InstructorCoursesScreen}
              options={{
                headerShown: true,
                title: 'My Courses',
              }}
            />
            <Stack.Screen 
              name="CreateCourse" 
              component={CreateCourseScreen}
              options={{
                headerShown: true,
                title: 'Create Course',
              }}
            />
            <Stack.Screen 
              name="EditCourse" 
              component={EditCourseScreen}
              options={{
                headerShown: true,
                title: 'Edit Course',
              }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;

