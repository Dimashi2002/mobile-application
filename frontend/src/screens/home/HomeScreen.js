import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  ActivityIndicator,
  RefreshControl,
  Dimensions,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Feather } from '@expo/vector-icons';

import { fetchCourses, setSearchQuery, setFilter, setSort, resetFilters } from '../../store/slices/coursesSlice';
import { addFavouriteAsync, removeFavouriteAsync } from '../../store/slices/favouritesSlice';
import CourseCard from '../../components/CourseCard';
import { getTheme } from '../../utils/theme';

const { width } = Dimensions.get('window');

// Filter and Sort Options
const CATEGORIES = ['All', 'Technology', 'Data Science', 'Mobile Development', 'Marketing', 'Programming', 'Design', 'Cloud Computing', 'Security', 'Blockchain', 'AI/ML'];
const STATUSES = ['All', 'Available', 'Upcoming', 'Completed', 'Full'];
const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced', 'All Levels'];
const SORT_OPTIONS = [
  { value: 'createdAt', label: 'Newest', order: 'desc' },
  { value: 'createdAt', label: 'Oldest', order: 'asc' },
  { value: 'title', label: 'Title A-Z', order: 'asc' },
  { value: 'title', label: 'Title Z-A', order: 'desc' },
  { value: 'rating', label: 'Highest Rated', order: 'desc' },
  { value: 'rating', label: 'Lowest Rated', order: 'asc' },
  { value: 'enrolledCount', label: 'Most Popular', order: 'desc' },
  { value: 'enrolledCount', label: 'Least Popular', order: 'asc' },
];

const HomeScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const isDarkMode = useSelector((state) => state.theme.isDarkMode);
  const theme = getTheme(isDarkMode);
  const user = useSelector((state) => state.auth.user);
  const { 
    items, 
    loading, 
    loadingMore,
    searchQuery, 
    filters, 
    sort, 
    pagination 
  } = useSelector((state) => state.courses);
  const favourites = useSelector((state) => state.favourites.items);
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery || '');
  const [refreshing, setRefreshing] = useState(false);

  // Load courses function
  const loadCourses = useCallback((page = 1, append = false) => {
    dispatch(fetchCourses({
      query: localSearchQuery,
      category: filters.category,
      status: filters.status,
      level: filters.level,
      sortBy: sort.sortBy,
      sortOrder: sort.sortOrder,
      page,
      limit: 10,
      append
    }));
  }, [dispatch, localSearchQuery, filters, sort]);

  // Load initial data
  useEffect(() => {
    loadCourses(1, false);
  }, [loadCourses]);

  // Handle search
  const handleSearch = () => {
    dispatch(setSearchQuery(localSearchQuery));
    loadCourses(1, false);
  };

  // Handle filter change
  const handleFilterChange = (filterType, value) => {
    dispatch(setFilter({ filterType, value }));
    setTimeout(() => {
      loadCourses(1, false);
    }, 100);
  };

  // Handle sort change
  const handleSortChange = (sortBy, sortOrder) => {
    dispatch(setSort({ sortBy, sortOrder }));
    setTimeout(() => {
      loadCourses(1, false);
    }, 100);
  };

  // Handle reset filters
  const handleResetFilters = () => {
    dispatch(resetFilters());
    setLocalSearchQuery('');
    dispatch(setSearchQuery(''));
    setTimeout(() => {
      loadCourses(1, false);
    }, 100);
  };

  // Load more data (pagination)
  const loadMore = () => {
    if (!loadingMore && pagination.hasMore) {
      loadCourses(pagination.page + 1, true);
    }
  };

  // Refresh data
  const onRefresh = async () => {
    setRefreshing(true);
    await loadCourses(1, false);
    setRefreshing(false);
  };

  const handleCoursePress = (item) => {
    navigation.navigate('Details', { course: item });
  };

  const handleFavouritePress = async (item) => {
    try {
      const isFav = isFavourite(item.id);
      if (isFav) {
        // Remove from favourites (database)
        const result = await dispatch(removeFavouriteAsync(item.id));
        if (removeFavouriteAsync.rejected.match(result)) {
          Alert.alert(
            'Error',
            result.payload || 'Failed to remove favourite. Please try again.'
          );
        }
      } else {
        // Add to favourites (database)
        const result = await dispatch(addFavouriteAsync(item));
        if (addFavouriteAsync.rejected.match(result)) {
          Alert.alert(
            'Error',
            result.payload || 'Failed to add favourite. Please try again.'
          );
        }
      }
    } catch (error) {
      console.error('Favourite toggle error:', error);
      Alert.alert(
        'Error',
        error.message || 'An error occurred. Please try again.'
      );
    }
  };

  const isFavourite = (itemId) => {
    return favourites.some((fav) => fav.id === itemId);
  };

  // Render filter buttons
  const renderFilters = () => (
    <View style={styles.filtersContainer}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filtersScroll}
      >
        {/* Category Filter */}
        <View style={styles.filterGroup}>
          <Text style={[styles.filterLabel, { color: theme.textSecondary }]}>Category:</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterButtons}>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.filterButton,
                  {
                    backgroundColor: filters.category === cat ? theme.primary : theme.surface,
                    borderColor: filters.category === cat ? theme.primary : theme.border,
                  },
                ]}
                onPress={() => handleFilterChange('category', cat)}
              >
                <Text
                  style={[
                    styles.filterButtonText,
                    { color: filters.category === cat ? '#fff' : theme.text },
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Status Filter */}
        <View style={styles.filterGroup}>
          <Text style={[styles.filterLabel, { color: theme.textSecondary }]}>Status:</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterButtons}>
            {STATUSES.map((status) => (
              <TouchableOpacity
                key={status}
                style={[
                  styles.filterButton,
                  {
                    backgroundColor: filters.status === status ? theme.primary : theme.surface,
                    borderColor: filters.status === status ? theme.primary : theme.border,
                  },
                ]}
                onPress={() => handleFilterChange('status', status)}
              >
                <Text
                  style={[
                    styles.filterButtonText,
                    { color: filters.status === status ? '#fff' : theme.text },
                  ]}
                >
                  {status}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Level Filter */}
        <View style={styles.filterGroup}>
          <Text style={[styles.filterLabel, { color: theme.textSecondary }]}>Level:</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterButtons}>
            {LEVELS.map((level) => (
              <TouchableOpacity
                key={level}
                style={[
                  styles.filterButton,
                  {
                    backgroundColor: filters.level === level ? theme.primary : theme.surface,
                    borderColor: filters.level === level ? theme.primary : theme.border,
                  },
                ]}
                onPress={() => handleFilterChange('level', level)}
              >
                <Text
                  style={[
                    styles.filterButtonText,
                    { color: filters.level === level ? '#fff' : theme.text },
                  ]}
                >
                  {level}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </View>
  );

  // Render sort buttons
  const renderSortButtons = () => (
    <View style={[styles.sortContainer, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <Text style={[styles.sortLabel, { color: theme.textSecondary }]}>Sort by:</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.sortButtons}>
        {SORT_OPTIONS.map((option, index) => {
          const isActive = sort.sortBy === option.value && sort.sortOrder === option.order;
          return (
            <TouchableOpacity
              key={index}
              style={[
                styles.sortButton,
                {
                  backgroundColor: isActive ? theme.primary : 'transparent',
                  borderColor: isActive ? theme.primary : theme.border,
                },
              ]}
              onPress={() => handleSortChange(option.value, option.order)}
            >
              <Text
                style={[
                  styles.sortButtonText,
                  { color: isActive ? '#fff' : theme.text },
                ]}
              >
                {option.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );

  // Render header
  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={[styles.greeting, { color: theme.text }]}>
        Welcome back, {user?.firstName || user?.username || 'User'}!
      </Text>
      <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
        Browse courses & campus events
      </Text>
      
      {/* Search Bar */}
      <View
        style={[
          styles.searchContainer,
          {
            backgroundColor: theme.surface,
            borderColor: theme.border,
          },
        ]}
      >
        <Feather name="search" size={20} color={theme.textSecondary} />
        <TextInput
          style={[styles.searchInput, { color: theme.text }]}
          placeholder="Search courses & events..."
          placeholderTextColor={theme.textSecondary}
          value={localSearchQuery}
          onChangeText={setLocalSearchQuery}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />
        <TouchableOpacity onPress={handleSearch}>
          <Feather name="arrow-right" size={20} color={theme.primary} />
        </TouchableOpacity>
      </View>

      {/* Filter Buttons */}
      {renderFilters()}

      {/* Sort Buttons */}
      {renderSortButtons()}

      {/* Results Count */}
      <View style={styles.resultsContainer}>
        <Text style={[styles.resultsText, { color: theme.textSecondary }]}>
          Showing {items.length} of {pagination.total} courses
        </Text>
        {(filters.category !== 'All' || filters.status !== 'All' || filters.level !== 'All') && (
          <TouchableOpacity onPress={handleResetFilters}>
            <Text style={[styles.resetText, { color: theme.primary }]}>Reset Filters</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  // Render footer (loading more indicator)
  const renderFooter = () => {
    if (!loadingMore) return null;
    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="small" color={theme.primary} />
        <Text style={[styles.loadingMoreText, { color: theme.textSecondary }]}>
          Loading more...
        </Text>
      </View>
    );
  };

  if (loading && items.length === 0) {
    return (
      <View
        style={[
          styles.loadingContainer,
          { backgroundColor: theme.background },
        ]}
      >
        <ActivityIndicator size="large" color={theme.primary} />
        <Text style={[styles.loadingText, { color: theme.textSecondary }]}>
          Loading courses & events from database...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <FlatList
        data={items}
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
        ListHeaderComponent={renderHeader}
        ListFooterComponent={renderFooter}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.primary}
          />
        }
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Feather name="book-open" size={60} color={theme.textSecondary} />
            <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
              No courses found. Try adjusting your filters or search term.
            </Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
  },
  listContent: {
    padding: 16,
    paddingBottom: 40,
  },
  row: {
    justifyContent: 'space-between',
  },
  header: {
    marginBottom: 20,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    gap: 10,
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  filtersContainer: {
    marginBottom: 12,
  },
  filtersScroll: {
    paddingVertical: 8,
  },
  filterGroup: {
    marginRight: 16,
    marginBottom: 8,
  },
  filterLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 6,
  },
  filterButtons: {
    flexDirection: 'row',
  },
  filterButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    marginRight: 8,
  },
  filterButtonText: {
    fontSize: 12,
    fontWeight: '500',
  },
  sortContainer: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  sortLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
  },
  sortButtons: {
    flexDirection: 'row',
  },
  sortButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    marginRight: 8,
  },
  sortButtonText: {
    fontSize: 12,
    fontWeight: '500',
  },
  resultsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  resultsText: {
    fontSize: 12,
  },
  resetText: {
    fontSize: 12,
    fontWeight: '600',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    marginTop: 16,
    fontSize: 14,
    textAlign: 'center',
  },
  footerLoader: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
    gap: 8,
  },
  loadingMoreText: {
    fontSize: 12,
  },
});

export default HomeScreen;
