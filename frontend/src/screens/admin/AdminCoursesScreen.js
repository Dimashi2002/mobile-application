import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  RefreshControl,
  TextInput,
  Dimensions,
  Modal,
} from 'react-native';
import { useSelector } from 'react-redux';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import { getAllCourses, updateCourse, deleteCourse, createCourse } from '../../services/adminService';
import { getTheme } from '../../utils/theme';

const { width } = Dimensions.get('window');

const AdminCoursesScreen = () => {
  const navigation = useNavigation();
  const isDarkMode = useSelector((state) => state.theme.isDarkMode);
  const theme = getTheme(isDarkMode);
  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadCourses();
    });
    loadCourses();
    return unsubscribe;
  }, [navigation]);

  useEffect(() => {
    filterCourses();
  }, [searchQuery, courses]);

  const loadCourses = async () => {
    try {
      setLoading(true);
      const data = await getAllCourses();
      setCourses(data);
      setFilteredCourses(data);
    } catch (error) {
      Alert.alert('Error', error.message || 'Failed to load courses');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadCourses();
    setRefreshing(false);
  };

  const filterCourses = () => {
    if (!searchQuery.trim()) {
      setFilteredCourses(courses);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = courses.filter((course) => {
      const title = (course.title || '').toLowerCase();
      const description = (course.description || '').toLowerCase();
      const category = (course.category || '').toLowerCase();
      const subjects = (course.subjects || []).join(' ').toLowerCase();
      
      return (
        title.includes(query) ||
        description.includes(query) ||
        category.includes(query) ||
        subjects.includes(query)
      );
    });
    setFilteredCourses(filtered);
  };

  const handleDeleteCourse = (courseId, courseTitle) => {
    Alert.alert(
      'Delete Course',
      `Are you sure you want to delete "${courseTitle}"?\n\nThis action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteCourse(courseId);
              await loadCourses();
              Alert.alert('Success', 'Course deleted successfully');
            } catch (error) {
              Alert.alert('Error', error.message || 'Failed to delete course');
            }
          },
        },
      ]
    );
  };

  const handleViewDetails = (course) => {
    setSelectedCourse(course);
    setShowDetailsModal(true);
  };

  const renderCourse = ({ item }) => (
    <View style={[styles.courseCard, { backgroundColor: theme.card }]}>
      <TouchableOpacity
        style={styles.courseContent}
        onPress={() => handleViewDetails(item)}
        activeOpacity={0.7}
      >
        <View style={styles.courseInfo}>
          <Text style={[styles.courseTitle, { color: theme.text }]} numberOfLines={2}>
            {item.title || 'Untitled Course'}
          </Text>
          <Text style={[styles.courseDescription, { color: theme.textSecondary }]} numberOfLines={2}>
            {item.description || 'No description available'}
          </Text>
          <View style={styles.courseMeta}>
            {item.category && (
              <View style={[styles.metaBadge, { backgroundColor: theme.primary + '20' }]}>
                <Feather name="tag" size={12} color={theme.primary} />
                <Text style={[styles.metaText, { color: theme.primary }]}>
                  {item.category}
                </Text>
              </View>
            )}
            {item.level && (
              <View style={[styles.metaBadge, { backgroundColor: theme.primary + '20' }]}>
                <Feather name="bar-chart-2" size={12} color={theme.primary} />
                <Text style={[styles.metaText, { color: theme.primary }]}>
                  {item.level}
                </Text>
              </View>
            )}
            {item.rating && (
              <View style={[styles.metaBadge, { backgroundColor: theme.primary + '20' }]}>
                <Feather name="star" size={12} color="#ffc107" />
                <Text style={[styles.metaText, { color: theme.textSecondary }]}>
                  {item.rating.toFixed(1)}
                </Text>
              </View>
            )}
          </View>
        </View>
      </TouchableOpacity>
      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: theme.primary + '20' }]}
          onPress={() => handleViewDetails(item)}
        >
          <Feather name="eye" size={18} color={theme.primary} />
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: theme.primary + '20' }]}
          onPress={() => navigation.navigate('EditCourse', { course: item })}
        >
          <Feather name="edit-2" size={18} color={theme.primary} />
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: '#ff1744' + '20' }]}
          onPress={() => handleDeleteCourse(item.id || item._id, item.title)}
        >
          <Feather name="trash-2" size={18} color="#ff1744" />
        </TouchableOpacity>
      </View>
    </View>
  );

  if (loading && courses.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header with Search */}
      <View style={[styles.header, { backgroundColor: theme.card }]}>
        <View style={styles.headerTop}>
          <View>
            <Text style={[styles.title, { color: theme.text }]}>Manage Courses</Text>
            <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
              {filteredCourses.length} {filteredCourses.length === 1 ? 'course' : 'courses'}
            </Text>
          </View>
          <TouchableOpacity
            style={[styles.addButton, { backgroundColor: theme.primary }]}
            onPress={() => navigation.navigate('CreateCourse')}
          >
            <Feather name="plus" size={20} color="#fff" />
            <Text style={styles.addButtonText}>Add Course</Text>
          </TouchableOpacity>
        </View>
        
        {/* Search Bar */}
        <View style={[styles.searchContainer, { backgroundColor: theme.background }]}>
          <Feather name="search" size={20} color={theme.textSecondary} style={styles.searchIcon} />
          <TextInput
            style={[styles.searchInput, { color: theme.text }]}
            placeholder="Search courses..."
            placeholderTextColor={theme.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearchQuery('')}
              style={styles.clearButton}
            >
              <Feather name="x" size={18} color={theme.textSecondary} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Courses List */}
      <FlatList
        data={filteredCourses}
        renderItem={renderCourse}
        keyExtractor={(item) => (item.id || item._id).toString()}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Feather name="book-open" size={60} color={theme.textSecondary} />
            <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
              {searchQuery ? 'No courses found matching your search' : 'No courses available'}
            </Text>
            {!searchQuery && (
              <TouchableOpacity
                style={[styles.emptyButton, { backgroundColor: theme.primary }]}
                onPress={() => navigation.navigate('CreateCourse')}
              >
                <Text style={styles.emptyButtonText}>Create First Course</Text>
              </TouchableOpacity>
            )}
          </View>
        }
      />

      {/* Course Details Modal */}
      <Modal
        visible={showDetailsModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowDetailsModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: theme.card }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: theme.text }]}>Course Details</Text>
              <TouchableOpacity
                onPress={() => setShowDetailsModal(false)}
                style={styles.closeButton}
              >
                <Feather name="x" size={24} color={theme.text} />
              </TouchableOpacity>
            </View>
            {selectedCourse && (
              <View style={styles.modalBody}>
                <Text style={[styles.detailTitle, { color: theme.text }]}>
                  {selectedCourse.title}
                </Text>
                <Text style={[styles.detailText, { color: theme.textSecondary }]}>
                  {selectedCourse.description || 'No description'}
                </Text>
                
                <View style={styles.detailRow}>
                  <Text style={[styles.detailLabel, { color: theme.text }]}>Category:</Text>
                  <Text style={[styles.detailValue, { color: theme.textSecondary }]}>
                    {selectedCourse.category || 'N/A'}
                  </Text>
                </View>
                
                <View style={styles.detailRow}>
                  <Text style={[styles.detailLabel, { color: theme.text }]}>Level:</Text>
                  <Text style={[styles.detailValue, { color: theme.textSecondary }]}>
                    {selectedCourse.level || 'N/A'}
                  </Text>
                </View>
                
                {selectedCourse.rating && (
                  <View style={styles.detailRow}>
                    <Text style={[styles.detailLabel, { color: theme.text }]}>Rating:</Text>
                    <Text style={[styles.detailValue, { color: theme.textSecondary }]}>
                      {selectedCourse.rating.toFixed(1)} ⭐
                    </Text>
                  </View>
                )}
                
                {selectedCourse.subjects && selectedCourse.subjects.length > 0 && (
                  <View style={styles.detailSection}>
                    <Text style={[styles.detailLabel, { color: theme.text }]}>Subjects:</Text>
                    <View style={styles.tagsContainer}>
                      {selectedCourse.subjects.slice(0, 5).map((subject, index) => (
                        <View
                          key={index}
                          style={[styles.tag, { backgroundColor: theme.primary + '20' }]}
                        >
                          <Text style={[styles.tagText, { color: theme.primary }]}>
                            {subject}
                          </Text>
                        </View>
                      ))}
                    </View>
                  </View>
                )}
                
                <View style={styles.modalActions}>
                  <TouchableOpacity
                    style={[styles.modalButton, { backgroundColor: theme.primary }]}
                    onPress={() => {
                      setShowDetailsModal(false);
                      navigation.navigate('EditCourse', { course: selectedCourse });
                    }}
                  >
                    <Feather name="edit-2" size={18} color="#fff" />
                    <Text style={styles.modalButtonText}>Edit Course</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.modalButton, { backgroundColor: '#ff1744' }]}
                    onPress={() => {
                      setShowDetailsModal(false);
                      handleDeleteCourse(
                        selectedCourse.id || selectedCourse._id,
                        selectedCourse.title
                      );
                    }}
                  >
                    <Feather name="trash-2" size={18} color="#fff" />
                    <Text style={styles.modalButtonText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    gap: 8,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 8,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  clearButton: {
    padding: 4,
  },
  list: {
    padding: 16,
  },
  courseCard: {
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  courseContent: {
    padding: 16,
  },
  courseInfo: {
    flex: 1,
  },
  courseTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  courseDescription: {
    fontSize: 14,
    marginBottom: 12,
    lineHeight: 20,
  },
  courseMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  metaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    fontWeight: '500',
  },
  actions: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
    padding: 8,
    gap: 8,
  },
  actionButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 24,
  },
  emptyButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  emptyButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  closeButton: {
    padding: 4,
  },
  modalBody: {
    flex: 1,
  },
  detailTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  detailText: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 20,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  detailValue: {
    fontSize: 14,
  },
  detailSection: {
    marginTop: 16,
    marginBottom: 20,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '500',
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },
  modalButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  modalButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
});

export default AdminCoursesScreen;

