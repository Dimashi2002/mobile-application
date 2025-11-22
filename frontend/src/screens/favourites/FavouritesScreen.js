import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Feather } from '@expo/vector-icons';

import { fetchFavourites, addFavouriteAsync, removeFavouriteAsync } from '../../store/slices/favouritesSlice';
import CourseCard from '../../components/CourseCard';
import { getTheme } from '../../utils/theme';

const { width } = Dimensions.get('window');

const FavouritesScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const isDarkMode = useSelector((state) => state.theme.isDarkMode);
  const theme = getTheme(isDarkMode);
  const favourites = useSelector((state) => state.favourites.items);

  useEffect(() => {
    // Load favourites from database
    dispatch(fetchFavourites());
  }, [dispatch]);

  const handleCoursePress = (item) => {
    navigation.navigate('Details', { course: item });
  };

  const handleFavouritePress = async (item) => {
    // Remove from favourites (database)
    await dispatch(removeFavouriteAsync(item.id));
  };

  const isFavourite = (itemId) => {
    return favourites.some((fav) => fav.id === itemId);
  };

  if (favourites.length === 0) {
    return (
      <View
        style={[styles.emptyContainer, { backgroundColor: theme.background }]}
      >
        <Feather name="heart" size={80} color={theme.textSecondary} />
        <Text style={[styles.emptyTitle, { color: theme.text }]}>
          No Favourites Yet
        </Text>
        <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
          Start adding courses & events to your favourites to see them here
        </Text>
        <TouchableOpacity
          style={[styles.browseButton, { backgroundColor: theme.primary }]}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.browseButtonText}>Browse Courses & Skills</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>
          My Favourites
        </Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          {favourites.length} {favourites.length === 1 ? 'course' : 'courses'}
        </Text>
      </View>
      <FlatList
        data={favourites}
        renderItem={({ item }) => (
          <CourseCard
            item={item}
            onPress={() => handleCoursePress(item)}
            onFavouritePress={handleFavouritePress}
            isFavourite={isFavourite(item.id)}
          />
        )}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    paddingBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
  },
  listContent: {
    padding: 16,
    paddingTop: 8,
  },
  row: {
    justifyContent: 'space-between',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 24,
  },
  browseButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  browseButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default FavouritesScreen;

