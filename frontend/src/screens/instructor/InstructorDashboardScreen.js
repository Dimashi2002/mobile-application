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
import { useSelector } from 'react-redux';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import { getDashboardStats } from '../../services/instructorService';
import { getTheme } from '../../utils/theme';

const { width } = Dimensions.get('window');

const InstructorDashboardScreen = () => {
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
        <Text style={[styles.title, { color: theme.text }]}>Instructor Dashboard</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          Manage your courses and students
        </Text>
      </View>

      {stats && (
        <>
          {/* Statistics Cards */}
          <View style={styles.statsContainer}>
            <View style={[styles.statCard, { backgroundColor: theme.card }]}>
              <Feather name="book" size={24} color={theme.primary} />
              <Text style={[styles.statValue, { color: theme.text }]}>
                {stats.stats?.totalCourses || 0}
              </Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
                My Courses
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

            <View style={[styles.statCard, { backgroundColor: theme.card }]}>
              <Feather name="users" size={24} color={theme.primary} />
              <Text style={[styles.statValue, { color: theme.text }]}>
                {stats.stats?.totalStudents || 0}
              </Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
                Students
              </Text>
            </View>
          </View>

          {/* Quick Actions */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Quick Actions</Text>
            <View style={styles.actionsContainer}>
              <TouchableOpacity
                style={[styles.actionButton, { backgroundColor: theme.card }]}
                onPress={() => navigation.navigate('InstructorCourses')}
              >
                <Feather name="book" size={24} color={theme.primary} />
                <Text style={[styles.actionText, { color: theme.text }]}>My Courses</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionButton, { backgroundColor: theme.card }]}
                onPress={() => navigation.navigate('CreateCourse')}
              >
                <Feather name="plus-circle" size={24} color={theme.primary} />
                <Text style={[styles.actionText, { color: theme.text }]}>Create Course</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Recent Courses */}
          {stats.recentCourses && stats.recentCourses.length > 0 && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>Recent Courses</Text>
              {stats.recentCourses.map((course) => (
                <View
                  key={course.id}
                  style={[styles.courseItem, { backgroundColor: theme.card }]}
                >
                  <Feather name="book" size={20} color={theme.primary} />
                  <View style={styles.courseInfo}>
                    <Text style={[styles.courseTitle, { color: theme.text }]}>
                      {course.title}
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
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    gap: 8,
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
    borderRadius: 12,
    alignItems: 'center',
    gap: 8,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
  },
  courseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    gap: 12,
  },
  courseInfo: {
    flex: 1,
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default InstructorDashboardScreen;

