import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Platform,
  Modal,
} from 'react-native';
import { useSelector } from 'react-redux';
import { Feather } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
// Using TouchableOpacity with Modal for picker instead of @react-native-picker/picker

import { updateCourse } from '../../services/adminService';
import { getTheme } from '../../utils/theme';

const EditCourseScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { course } = route.params || {};
  const isDarkMode = useSelector((state) => state.theme.isDarkMode);
  const theme = getTheme(isDarkMode);
  const [loading, setLoading] = useState(false);
  const [showLevelPicker, setShowLevelPicker] = useState(false);
  const [showStatusPicker, setShowStatusPicker] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    level: 'All Levels',
    status: 'Available',
    price: '',
    author: '',
    instructor: '',
    imageUrl: '',
    duration: '',
    rating: '',
    tags: '',
  });

  useEffect(() => {
    if (course) {
      setFormData({
        title: course.title || '',
        description: course.description || '',
        category: course.category || '',
        level: course.level || 'All Levels',
        status: course.status || 'Available',
        price: course.price?.toString() || '',
        author: course.author || '',
        instructor: course.instructor || '',
        imageUrl: course.imageUrl || '',
        duration: course.duration || '',
        rating: course.rating?.toString() || '',
        tags: course.tags?.join(', ') || '',
      });
    }
  }, [course]);

  const levels = ['All Levels', 'Beginner', 'Intermediate', 'Advanced'];
  const statuses = ['Available', 'Upcoming', 'Completed', 'Full'];

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    // Validation
    if (!formData.title.trim()) {
      Alert.alert('Error', 'Course title is required');
      return;
    }
    if (!formData.description.trim()) {
      Alert.alert('Error', 'Course description is required');
      return;
    }

    if (!course || !course.id) {
      Alert.alert('Error', 'Course ID is missing');
      return;
    }

    try {
      setLoading(true);
      
      // Prepare course data
      const courseData = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        category: formData.category.trim() || undefined,
        level: formData.level,
        status: formData.status,
        price: formData.price ? parseFloat(formData.price) : 0,
        author: formData.author.trim() || 'Admin',
        instructor: formData.instructor.trim() || 'Admin',
        imageUrl: formData.imageUrl.trim() || undefined,
        duration: formData.duration.trim() || 'N/A',
        rating: formData.rating ? parseFloat(formData.rating) : 0,
        tags: formData.tags
          ? formData.tags.split(',').map((tag) => tag.trim()).filter((tag) => tag)
          : [],
      };

      await updateCourse(course.id || course._id, courseData);
      Alert.alert('Success', 'Course updated successfully', [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]);
    } catch (error) {
      Alert.alert('Error', error.message || 'Failed to update course');
    } finally {
      setLoading(false);
    }
  };

  if (!course) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <Text style={[styles.errorText, { color: theme.text }]}>
          Course not found
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.content}
    >
      <View style={[styles.form, { backgroundColor: theme.card }]}>
        <Text style={[styles.label, { color: theme.text }]}>
          Title <Text style={styles.required}>*</Text>
        </Text>
        <TextInput
          style={[styles.input, { backgroundColor: theme.background, color: theme.text }]}
          placeholder="Enter course title"
          placeholderTextColor={theme.textSecondary}
          value={formData.title}
          onChangeText={(value) => handleChange('title', value)}
        />

        <Text style={[styles.label, { color: theme.text }]}>
          Description <Text style={styles.required}>*</Text>
        </Text>
        <TextInput
          style={[
            styles.textArea,
            { backgroundColor: theme.background, color: theme.text },
          ]}
          placeholder="Enter course description"
          placeholderTextColor={theme.textSecondary}
          value={formData.description}
          onChangeText={(value) => handleChange('description', value)}
          multiline
          numberOfLines={4}
        />

        <Text style={[styles.label, { color: theme.text }]}>Category</Text>
        <TextInput
          style={[styles.input, { backgroundColor: theme.background, color: theme.text }]}
          placeholder="e.g., Programming, Design, Business"
          placeholderTextColor={theme.textSecondary}
          value={formData.category}
          onChangeText={(value) => handleChange('category', value)}
        />

        <Text style={[styles.label, { color: theme.text }]}>Level</Text>
        <TouchableOpacity
          style={[styles.pickerButton, { backgroundColor: theme.background, borderColor: theme.border }]}
          onPress={() => setShowLevelPicker(true)}
        >
          <Text style={[styles.pickerButtonText, { color: theme.text }]}>
            {formData.level}
          </Text>
          <Feather name="chevron-down" size={20} color={theme.textSecondary} />
        </TouchableOpacity>

        <Text style={[styles.label, { color: theme.text }]}>Status</Text>
        <TouchableOpacity
          style={[styles.pickerButton, { backgroundColor: theme.background, borderColor: theme.border }]}
          onPress={() => setShowStatusPicker(true)}
        >
          <Text style={[styles.pickerButtonText, { color: theme.text }]}>
            {formData.status}
          </Text>
          <Feather name="chevron-down" size={20} color={theme.textSecondary} />
        </TouchableOpacity>

        <Text style={[styles.label, { color: theme.text }]}>Price</Text>
        <TextInput
          style={[styles.input, { backgroundColor: theme.background, color: theme.text }]}
          placeholder="0"
          placeholderTextColor={theme.textSecondary}
          value={formData.price}
          onChangeText={(value) => handleChange('price', value)}
          keyboardType="numeric"
        />

        <Text style={[styles.label, { color: theme.text }]}>Author</Text>
        <TextInput
          style={[styles.input, { backgroundColor: theme.background, color: theme.text }]}
          placeholder="Enter author name"
          placeholderTextColor={theme.textSecondary}
          value={formData.author}
          onChangeText={(value) => handleChange('author', value)}
        />

        <Text style={[styles.label, { color: theme.text }]}>Instructor</Text>
        <TextInput
          style={[styles.input, { backgroundColor: theme.background, color: theme.text }]}
          placeholder="Enter instructor name"
          placeholderTextColor={theme.textSecondary}
          value={formData.instructor}
          onChangeText={(value) => handleChange('instructor', value)}
        />

        <Text style={[styles.label, { color: theme.text }]}>Image URL</Text>
        <TextInput
          style={[styles.input, { backgroundColor: theme.background, color: theme.text }]}
          placeholder="https://example.com/image.jpg"
          placeholderTextColor={theme.textSecondary}
          value={formData.imageUrl}
          onChangeText={(value) => handleChange('imageUrl', value)}
        />

        <Text style={[styles.label, { color: theme.text }]}>Duration</Text>
        <TextInput
          style={[styles.input, { backgroundColor: theme.background, color: theme.text }]}
          placeholder="e.g., 10 hours, 5 weeks"
          placeholderTextColor={theme.textSecondary}
          value={formData.duration}
          onChangeText={(value) => handleChange('duration', value)}
        />

        <Text style={[styles.label, { color: theme.text }]}>Rating (0-5)</Text>
        <TextInput
          style={[styles.input, { backgroundColor: theme.background, color: theme.text }]}
          placeholder="0"
          placeholderTextColor={theme.textSecondary}
          value={formData.rating}
          onChangeText={(value) => handleChange('rating', value)}
          keyboardType="numeric"
        />

        <Text style={[styles.label, { color: theme.text }]}>Tags (comma-separated)</Text>
        <TextInput
          style={[styles.input, { backgroundColor: theme.background, color: theme.text }]}
          placeholder="e.g., JavaScript, React, Web Development"
          placeholderTextColor={theme.textSecondary}
          value={formData.tags}
          onChangeText={(value) => handleChange('tags', value)}
        />

        <TouchableOpacity
          style={[styles.submitButton, { backgroundColor: theme.primary }]}
          onPress={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Feather name="save" size={20} color="#fff" />
              <Text style={styles.submitButtonText}>Update Course</Text>
            </>
          )}
        </TouchableOpacity>
      </View>

      {/* Level Picker Modal */}
      <Modal
        visible={showLevelPicker}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowLevelPicker(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: theme.card }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: theme.text }]}>Select Level</Text>
              <TouchableOpacity onPress={() => setShowLevelPicker(false)}>
                <Feather name="x" size={24} color={theme.text} />
              </TouchableOpacity>
            </View>
            {levels.map((level) => (
              <TouchableOpacity
                key={level}
                style={[
                  styles.modalOption,
                  formData.level === level && { backgroundColor: theme.primary + '20' },
                ]}
                onPress={() => {
                  handleChange('level', level);
                  setShowLevelPicker(false);
                }}
              >
                <Text style={[styles.modalOptionText, { color: theme.text }]}>
                  {level}
                </Text>
                {formData.level === level && (
                  <Feather name="check" size={20} color={theme.primary} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Modal>

      {/* Status Picker Modal */}
      <Modal
        visible={showStatusPicker}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowStatusPicker(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: theme.card }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: theme.text }]}>Select Status</Text>
              <TouchableOpacity onPress={() => setShowStatusPicker(false)}>
                <Feather name="x" size={24} color={theme.text} />
              </TouchableOpacity>
            </View>
            {statuses.map((status) => (
              <TouchableOpacity
                key={status}
                style={[
                  styles.modalOption,
                  formData.status === status && { backgroundColor: theme.primary + '20' },
                ]}
                onPress={() => {
                  handleChange('status', status);
                  setShowStatusPicker(false);
                }}
              >
                <Text style={[styles.modalOptionText, { color: theme.text }]}>
                  {status}
                </Text>
                {formData.status === status && (
                  <Feather name="check" size={20} color={theme.primary} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  form: {
    borderRadius: 12,
    padding: 20,
    gap: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  required: {
    color: '#ff1744',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  pickerButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
  },
  pickerButtonText: {
    fontSize: 16,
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
    maxHeight: '50%',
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
  modalOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
  },
  modalOptionText: {
    fontSize: 16,
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 8,
    marginTop: 8,
    gap: 8,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 20,
  },
});

export default EditCourseScreen;

