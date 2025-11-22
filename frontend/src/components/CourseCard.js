import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { getTheme } from '../utils/theme';
import { useSelector } from 'react-redux';

const { width } = Dimensions.get('window');
const cardWidth = (width - 48) / 2;

const CourseCard = ({ item, onPress, onFavouritePress, isFavourite }) => {
  const isDarkMode = useSelector((state) => state.theme.isDarkMode);
  const theme = getTheme(isDarkMode);

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: theme.card }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {item.imageUrl ? (
        <Image
          source={{ uri: item.imageUrl }}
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
          <Feather name="book" size={40} color={theme.textSecondary} />
        </View>
      )}

      <View style={styles.content}>
        <Text
          style={[styles.title, { color: theme.text }]}
          numberOfLines={2}
        >
          {item.title}
        </Text>
        <Text
          style={[styles.author, { color: theme.textSecondary }]}
          numberOfLines={1}
        >
          {item.author}
        </Text>
        <View style={styles.footer}>
          <View
            style={[
              styles.statusBadge,
              {
                backgroundColor:
                  item.status === 'Available'
                    ? theme.success
                    : theme.warning,
              },
            ]}
          >
            <Text style={styles.statusText}>{item.status || 'Available'}</Text>
          </View>
          <TouchableOpacity
            onPress={(e) => {
              e.stopPropagation();
              onFavouritePress(item);
            }}
            style={styles.favouriteButton}
            activeOpacity={0.7}
          >
            <View style={[
              styles.heartContainer,
              isFavourite && styles.heartFilled
            ]}>
              <Feather
                name="heart"
                size={18}
                color={isFavourite ? "#ffffff" : theme.textSecondary}
              />
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: cardWidth,
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 150,
    backgroundColor: '#f0f0f0',
  },
  placeholderImage: {
    width: '100%',
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
    minHeight: 36,
  },
  author: {
    fontSize: 12,
    marginBottom: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '600',
  },
  favouriteButton: {
    padding: 4,
  },
  heartContainer: {
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heartFilled: {
    backgroundColor: '#ff1744',
  },
});

export default CourseCard;

