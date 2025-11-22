import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import { getDashboardStats } from '../../services/adminService';
import { getTheme } from '../../utils/theme';

const { width } = Dimensions.get('window');

const AdminDashboardScreen = () => {
  const navigation = useNavigation();
  const isDarkMode = useSelector((state) => state.theme.isDarkMode);
  const theme = getTheme(isDarkMode);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setLoading(true);
      const data = await getDashboardStats();
      setStats(data);
    } catch (error) {
      console.error('Error loading dashboard stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadStats();
    setRefreshing(false);
  };

  if (loading && !stats) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>Admin Dashboard</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          Overview of your platform
        </Text>
      </View>

      {stats && (
        <>
          {/* Statistics Cards */}
          <View style={styles.statsContainer}>
            <View style={[styles.statCard, { backgroundColor: theme.card }]}>
              <Feather name="users" size={24} color={theme.primary} />
              <Text style={[styles.statValue, { color: theme.text }]}>
                {stats.stats?.totalUsers || 0}
              </Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
                Total Users
              </Text>
            </View>

            <View style={[styles.statCard, { backgroundColor: theme.card }]}>
              <Feather name="book" size={24} color={theme.primary} />
              <Text style={[styles.statValue, { color: theme.text }]}>
                {stats.stats?.totalCourses || 0}
              </Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
                Total Courses
              </Text>
            </View>

            <View style={[styles.statCard, { backgroundColor: theme.card }]}>
              <Feather name="calendar" size={24} color={theme.primary} />
              <Text style={[styles.statValue, { color: theme.text }]}>
                {stats.stats?.totalEvents || 0}
              </Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
                Total Events
              </Text>
            </View>

            <View style={[styles.statCard, { backgroundColor: theme.card }]}>
              <Feather name="heart" size={24} color="#ff1744" />
              <Text style={[styles.statValue, { color: theme.text }]}>
                {stats.stats?.totalFavourites || 0}
              </Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
                Favourites
              </Text>
            </View>
          </View>

          {/* Quick Actions */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Quick Actions</Text>
            <View style={styles.actionsContainer}>
              <TouchableOpacity
                style={[styles.actionButton, { backgroundColor: theme.card }]}
                onPress={() => navigation.navigate('AdminUsers')}
                activeOpacity={0.7}
              >
                <View style={[styles.actionIconContainer, { backgroundColor: theme.primary + '20' }]}>
                  <Feather name="users" size={24} color={theme.primary} />
                </View>
                <Text style={[styles.actionText, { color: theme.text }]}>Manage Users</Text>
                <Text style={[styles.actionSubtext, { color: theme.textSecondary }]}>
                  View, edit, and manage all users
                </Text>
                <Feather name="chevron-right" size={20} color={theme.textSecondary} style={styles.chevron} />
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionButton, { backgroundColor: theme.card }]}
                onPress={() => navigation.navigate('AdminCourses')}
                activeOpacity={0.7}
              >
                <View style={[styles.actionIconContainer, { backgroundColor: theme.primary + '20' }]}>
                  <Feather name="book" size={24} color={theme.primary} />
                </View>
                <Text style={[styles.actionText, { color: theme.text }]}>Manage Courses</Text>
                <Text style={[styles.actionSubtext, { color: theme.textSecondary }]}>
                  Edit, delete, and manage courses
                </Text>
                <Feather name="chevron-right" size={20} color={theme.textSecondary} style={styles.chevron} />
              </TouchableOpacity>
            </View>
          </View>

          {/* User Role Statistics */}
          {stats.stats?.usersByRole && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>Users by Role</Text>
              <View style={styles.roleStatsContainer}>
                {Object.entries(stats.stats.usersByRole).map(([role, count]) => (
                  <View
                    key={role}
                    style={[styles.roleStatCard, { backgroundColor: theme.card }]}
                  >
                    <Text style={[styles.roleStatValue, { color: theme.text }]}>
                      {count}
                    </Text>
                    <Text style={[styles.roleStatLabel, { color: theme.textSecondary }]}>
                      {role.charAt(0).toUpperCase() + role.slice(1)}s
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Recent Users */}
          {stats.recentUsers && stats.recentUsers.length > 0 && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>Recent Users</Text>
              {stats.recentUsers.map((user) => (
                <View
                  key={user.id}
                  style={[styles.userItem, { backgroundColor: theme.card }]}
                >
                  <View style={styles.userInfo}>
                    <Text style={[styles.userName, { color: theme.text }]}>
                      {user.username}
                    </Text>
                    <Text style={[styles.userEmail, { color: theme.textSecondary }]}>
                      {user.email}
                    </Text>
                  </View>
                  <View style={[styles.roleBadge, { backgroundColor: theme.primary + '20' }]}>
                    <Text style={[styles.roleText, { color: theme.primary }]}>
                      {user.role || 'user'}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 16,
    gap: 12,
  },
  statCard: {
    width: (width - 48) / 2,
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 12,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    padding: 20,
    borderRadius: 16,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    position: 'relative',
  },
  actionIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  actionText: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  actionSubtext: {
    fontSize: 12,
    textAlign: 'center',
  },
  chevron: {
    position: 'absolute',
    top: 20,
    right: 20,
  },
  roleStatsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  roleStatCard: {
    flex: 1,
    minWidth: (width - 64) / 3,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    gap: 8,
  },
  roleStatValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  roleStatLabel: {
    fontSize: 12,
    textAlign: 'center',
  },
  userItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 12,
  },
  roleBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  roleText: {
    fontSize: 12,
    fontWeight: '600',
  },
});

export default AdminDashboardScreen;

