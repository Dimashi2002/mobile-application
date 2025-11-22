import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import { logoutAsync, logout } from '../../store/slices/authSlice';
import { toggleTheme } from '../../store/slices/themeSlice';
import { getTheme } from '../../utils/theme';

const ProfileScreen = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const isDarkMode = useSelector((state) => state.theme.isDarkMode);
  const theme = getTheme(isDarkMode);
  const user = useSelector((state) => state.auth.user);
  const favourites = useSelector((state) => state.favourites.items);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const performLogout = async () => {
    try {
      console.log('ProfileScreen: Starting logout process...');
      setIsLoggingOut(true);
      
      // Dispatch logout and wait for it to complete
      const result = await dispatch(logoutAsync());
      
      console.log('ProfileScreen: Logout result:', result);
      
      // Check if logout was successful
      if (logoutAsync.fulfilled.match(result)) {
        console.log('ProfileScreen: Logout successful - navigation should redirect to login');
        // Navigation will happen automatically via AppNavigator when isAuthenticated becomes false
      } else if (logoutAsync.rejected.match(result)) {
        console.error('ProfileScreen: Logout rejected:', result.error);
        setIsLoggingOut(false);
        // Try fallback logout
        dispatch(logout());
        console.log('ProfileScreen: Fallback logout dispatched');
      } else {
        // If result doesn't match, still consider it successful
        console.log('ProfileScreen: Logout completed (unknown result type)');
      }
    } catch (error) {
      console.error('ProfileScreen: Logout error:', error);
      setIsLoggingOut(false);
      // Try to logout anyway by dispatching logout action directly
      try {
        dispatch(logout());
        console.log('ProfileScreen: Fallback logout successful');
      } catch (fallbackError) {
        console.error('ProfileScreen: Fallback logout also failed:', fallbackError);
        Alert.alert('Error', 'An error occurred during logout. Please try again.');
      }
    }
  };

  const handleLogout = () => {
    console.log('ProfileScreen: handleLogout called - button pressed');
    
    if (isLoggingOut) {
      console.log('ProfileScreen: Logout already in progress');
      return; // Prevent multiple clicks
    }
    
    // Direct logout - works like favorites and dark mode buttons
    performLogout();
  };

  const handleThemeToggle = () => {
    dispatch(toggleTheme());
  };

  const menuItems = [
    {
      icon: 'heart',
      title: 'My Favourites',
      subtitle: `${favourites.length} courses saved`,
      onPress: () => navigation.navigate('Favourites'),
      showChevron: true,
    },
    {
      icon: isDarkMode ? 'sun' : 'moon',
      title: 'Dark Mode',
      subtitle: isDarkMode ? 'Switch to light mode' : 'Switch to dark mode',
      onPress: handleThemeToggle,
      showChevron: false,
    },
    {
      icon: 'log-out',
      title: 'Logout',
      subtitle: 'Sign out of your account',
      onPress: handleLogout,
      showChevron: true,
      isDestructive: true,
    },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={[styles.header, { backgroundColor: theme.card }]}>
        <View style={[styles.avatarContainer, { backgroundColor: theme.primary }]}>
          <Feather name="user" size={40} color="#ffffff" />
        </View>
        <Text style={[styles.name, { color: theme.text }]}>
          {user?.firstName && user?.lastName
            ? `${user.firstName} ${user.lastName}`
            : user?.username || 'User'}
        </Text>
        <Text style={[styles.email, { color: theme.textSecondary }]}>
          {user?.email || 'No email available'}
        </Text>
        {user?.role && (
          <View style={[styles.roleBadge, { backgroundColor: theme.primary + '20' }]}>
            <Text style={[styles.roleText, { color: theme.primary }]}>
              {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.menuContainer}>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.menuItem,
              {
                backgroundColor: theme.card,
                borderBottomColor: theme.border,
              },
              item.isDestructive && styles.destructiveItem,
              (item.isDestructive && isLoggingOut) && styles.disabledItem,
            ]}
            onPress={() => {
              console.log(`ProfileScreen: Menu item "${item.title}" pressed`);
              if (item.onPress) {
                item.onPress();
              }
            }}
            activeOpacity={0.7}
            disabled={item.isDestructive && isLoggingOut}
          >
            <View style={styles.menuItemLeft}>
              <View
                style={[
                  styles.iconContainer,
                  {
                    backgroundColor: item.isDestructive
                      ? theme.error + '20'
                      : theme.primary + '20',
                  },
                ]}
              >
                <Feather
                  name={item.icon}
                  size={20}
                  color={
                    item.isDestructive
                      ? theme.error
                      : item.icon === 'heart'
                      ? '#ff1744'
                      : theme.primary
                  }
                />
              </View>
              <View style={styles.menuItemText}>
                <Text
                  style={[
                    styles.menuItemTitle,
                    {
                      color: item.isDestructive ? theme.error : theme.text,
                    },
                  ]}
                >
                  {item.title}
                </Text>
                <Text style={[styles.menuItemSubtitle, { color: theme.textSecondary }]}>
                  {item.subtitle}
                </Text>
              </View>
            </View>
            {item.isDestructive && isLoggingOut ? (
              <ActivityIndicator size="small" color={theme.error} />
            ) : item.showChevron ? (
              <Feather
                name="chevron-right"
                size={20}
                color={theme.textSecondary}
              />
            ) : null}
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.footer}>
        <Text style={[styles.footerText, { color: theme.textSecondary }]}>
          GrowUp v1.0.0
        </Text>
        <Text style={[styles.footerText, { color: theme.textSecondary }]}>
          © 2025 All rights reserved
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 20,
  },
  header: {
    alignItems: 'center',
    padding: 30,
    marginBottom: 20,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
  },
  menuContainer: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderBottomWidth: 1,
  },
  destructiveItem: {
    marginTop: 8,
  },
  disabledItem: {
    opacity: 0.6,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  menuItemText: {
    flex: 1,
  },
  menuItemTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  menuItemSubtitle: {
    fontSize: 12,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  footerText: {
    fontSize: 12,
    marginBottom: 4,
  },
  roleBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginTop: 8,
  },
  roleText: {
    fontSize: 12,
    fontWeight: '600',
  },
});

export default ProfileScreen;

