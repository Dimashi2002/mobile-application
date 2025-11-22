import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  ActivityIndicator,
  TouchableOpacity,
  Dimensions,
  Alert,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Feather } from '@expo/vector-icons';

import { fetchCourseDetails } from '../../store/slices/coursesSlice';
import { addFavouriteAsync, removeFavouriteAsync } from '../../store/slices/favouritesSlice';
import { getTheme } from '../../utils/theme';
import Button from '../../components/Button';

const { width } = Dimensions.get('window');

const DetailsScreen = ({ route, navigation }) => {
  const dispatch = useDispatch();
  const { course } = route.params;
  const isDarkMode = useSelector((state) => state.theme.isDarkMode);
  const theme = getTheme(isDarkMode);
  const favourites = useSelector((state) => state.favourites.items);
  const { currentCourse, loading } = useSelector((state) => state.courses);
  const [isFavourite, setIsFavourite] = useState(false);

  useEffect(() => {
    // Use course ID from database (workKey is the same as id)
    const courseId = course?.id || course?.workKey;
    if (courseId) {
      dispatch(fetchCourseDetails(courseId));
    }
    setIsFavourite(favourites.some((fav) => fav.id === course.id));
  }, [course, dispatch, favourites]);

  const handleFavouriteToggle = async () => {
    try {
      if (isFavourite) {
        // Remove from favourites (database)
        const result = await dispatch(removeFavouriteAsync(course.id));
        if (removeFavouriteAsync.rejected.match(result)) {
          Alert.alert(
            'Error',
            result.payload || 'Failed to remove favourite. Please try again.'
          );
          return;
        }
        setIsFavourite(false);
      } else {
        // Add to favourites (database)
        const result = await dispatch(addFavouriteAsync(course));
        if (addFavouriteAsync.rejected.match(result)) {
          Alert.alert(
            'Error',
            result.payload || 'Failed to add favourite. Please try again.'
          );
          return;
        }
        setIsFavourite(true);
      }
    } catch (error) {
      console.error('Favourite toggle error:', error);
      Alert.alert(
        'Error',
        error.message || 'An error occurred. Please try again.'
      );
    }
  };

  const favouriteCount = favourites.length;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.contentContainer}
    >
      {course?.imageUrl ? (
        <Image
          source={{ uri: course.imageUrl }}
          style={styles.image}
          resizeMode="cover"
        />
      ) : (
        <View
          style={[
            styles.placeholderImage,
            { backgroundColor: theme.border },
          ]}
        >
          <Feather name="book" size={60} color={theme.textSecondary} />
        </View>
      )}

      <View style={[styles.content, { backgroundColor: theme.card }]}>
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <Text style={[styles.title, { color: theme.text }]}>
              {course.title}
            </Text>
            <TouchableOpacity
              onPress={handleFavouriteToggle}
              style={styles.favouriteButton}
            >
              <Feather
                name="heart"
                size={24}
                color={isFavourite ? '#ff1744' : theme.textSecondary}
              />
            </TouchableOpacity>
          </View>
          <Text style={[styles.author, { color: theme.textSecondary }]}>
            By {course.author}
          </Text>
          {course.publishYear && (
            <Text style={[styles.year, { color: theme.textSecondary }]}>
              Published: {course.publishYear}
            </Text>
          )}
        </View>

        <View
          style={[
            styles.section,
            {
              backgroundColor: theme.surface,
              borderColor: theme.border,
            },
          ]}
        >
          <View style={styles.statusContainer}>
            <View
              style={[
                styles.statusBadge,
                {
                  backgroundColor:
                    course.status === 'Available'
                      ? theme.success
                      : theme.warning,
                },
              ]}
            >
              <Text style={styles.statusText}>
                {course.status || 'Available'}
              </Text>
            </View>
            <View style={styles.metaContainer}>
              <Feather name="heart" size={16} color={theme.textSecondary} />
              <Text style={[styles.metaText, { color: theme.textSecondary }]}>
                {favouriteCount} favourites
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Description
          </Text>
          <Text style={[styles.description, { color: theme.textSecondary }]}>
            {course.description ||
              currentCourse?.description?.value ||
              'No description available for this course.'}
          </Text>
        </View>

        {loading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="small" color={theme.primary} />
            <Text style={[styles.loadingText, { color: theme.textSecondary }]}>
              Loading additional details...
            </Text>
          </View>
        )}

        {currentCourse && (
          <>
            {currentCourse.subjects && (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.text }]}>
                  Subjects
                </Text>
                <View style={styles.tagsContainer}>
                  {currentCourse.subjects.slice(0, 5).map((subject, index) => (
                    <View
                      key={index}
                      style={[
                        styles.tag,
                        {
                          backgroundColor: theme.surface,
                          borderColor: theme.border,
                        },
                      ]}
                    >
                      <Text style={[styles.tagText, { color: theme.primary }]}>
                        {subject}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {currentCourse.languages && (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.text }]}>
                  Languages
                </Text>
                <Text style={[styles.description, { color: theme.textSecondary }]}>
                  {currentCourse.languages.map((lang) => lang.key).join(', ')}
                </Text>
              </View>
            )}
          </>
        )}

        <Button
          title={isFavourite ? 'Remove from Favourites' : 'Add to Favourites'}
          onPress={handleFavouriteToggle}
          variant={isFavourite ? 'secondary' : 'primary'}
          style={styles.actionButton}
        />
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
  image: {
    width: width,
    height: 300,
    backgroundColor: '#f0f0f0',
  },
  placeholderImage: {
    width: width,
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 20,
    marginTop: -20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    minHeight: 400,
  },
  header: {
    marginBottom: 20,
  },
  titleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    flex: 1,
    marginRight: 12,
  },
  favouriteButton: {
    padding: 4,
  },
  author: {
    fontSize: 16,
    marginBottom: 4,
  },
  year: {
    fontSize: 14,
  },
  section: {
    marginBottom: 20,
  },
  statusContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '500',
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  loadingText: {
    marginTop: 8,
    fontSize: 12,
  },
  actionButton: {
    marginTop: 10,
  },
});

export default DetailsScreen;

