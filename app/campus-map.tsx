import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, MapPin, Info, Navigation, Clock, Phone, Star } from 'lucide-react-native';
import { router } from 'expo-router';
import Colors from '@/constants/Colors';
import Typography from '@/constants/Typography';
import { useTheme } from '@/lib/theme';

const SCREEN_WIDTH = Dimensions.get('window').width;

// Campus locations data
const campusLocations = [
  {
    id: '1',
    name: 'Main Library',
    category: 'Academic',
    description: 'The central library with study spaces, book collections, and digital resources.',
    hours: '8:00 AM - 10:00 PM',
    phone: '(555) 123-4567',
    image: 'https://images.unsplash.com/photo-1568667256549-094345857637?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    coordinate: { x: 45, y: 30 },
    rating: 4.8,
  },
  {
    id: '2',
    name: 'Student Center',
    category: 'Social',
    description: 'Hub for student activities, dining options, and relaxation areas.',
    hours: '7:00 AM - 11:00 PM',
    phone: '(555) 123-8910',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    coordinate: { x: 70, y: 55 },
    rating: 4.5,
  },
  {
    id: '3',
    name: 'Science Building',
    category: 'Academic',
    description: 'Houses the science departments with laboratories and research facilities.',
    hours: '7:30 AM - 9:00 PM',
    phone: '(555) 123-5678',
    image: 'https://images.unsplash.com/photo-1565916252352-d43e3fa13f0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    coordinate: { x: 25, y: 65 },
    rating: 4.6,
  },
  {
    id: '4',
    name: 'Sports Complex',
    category: 'Athletic',
    description: 'Modern athletic facilities including gym, swimming pool, and sports courts.',
    hours: '6:00 AM - 9:00 PM',
    phone: '(555) 123-9012',
    image: 'https://images.unsplash.com/photo-1569517282132-25d22f4573e6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    coordinate: { x: 80, y: 25 },
    rating: 4.7,
  },
  {
    id: '5',
    name: 'University Cafeteria',
    category: 'Dining',
    description: 'Main dining hall offering a variety of food options for students and staff.',
    hours: '7:00 AM - 8:00 PM',
    phone: '(555) 123-3456',
    image: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    coordinate: { x: 60, y: 40 },
    rating: 4.2,
  },
];

export default function CampusMapScreen() {
  const { colors, isDarkMode } = useTheme();
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [showingDetail, setShowingDetail] = useState(false);

  // Function to navigate back to Campus tab
  const navigateToCampus = () => {
    router.push('/(tabs)/campus');
  };

  const handlePinPress = (location) => {
    setSelectedLocation(location);
    setShowingDetail(true);
  };

  const handleCloseDetail = () => {
    setShowingDetail(false);
  };

  const handleLocationItemPress = (location) => {
    setSelectedLocation(location);
    setShowingDetail(true);
  };

  const calculatePinPosition = (coordinate) => {
    return {
      left: `${coordinate.x}%`,
      top: `${coordinate.y}%`,
    };
  };

  const renderStarRating = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    return (
      <View style={styles.ratingContainer}>
        {[...Array(fullStars)].map((_, i) => (
          <Star key={`star-${i}`} size={16} color="#FFD700" fill="#FFD700" />
        ))}
        {hasHalfStar && <Star key="half-star" size={16} color="#FFD700" />}
        <Text style={[styles.ratingText, { color: colors.textSecondary }]}>{rating.toFixed(1)}</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.cardBackground, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={navigateToCampus} style={styles.backButton}>
          <ArrowLeft size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Campus Map</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.mapContainer}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1592595896616-c37162298647?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' }}
            style={styles.mapImage}
          />
          
          {/* Map pins */}
          {campusLocations.map((location) => (
            <TouchableOpacity
              key={location.id}
              style={[
                styles.mapPin,
                calculatePinPosition(location.coordinate),
                selectedLocation?.id === location.id && styles.selectedMapPin,
              ]}
              onPress={() => handlePinPress(location)}
            >
              <MapPin
                size={24}
                color={selectedLocation?.id === location.id ? Colors.white : colors.primary}
                fill={selectedLocation?.id === location.id ? colors.primary : 'transparent'}
              />
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.locationListContainer}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Campus Locations</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.locationList}>
            {campusLocations.map((location) => (
              <TouchableOpacity
                key={location.id}
                style={[
                  styles.locationItem,
                  { backgroundColor: colors.cardBackground },
                  selectedLocation?.id === location.id && [styles.selectedLocationItem, { borderColor: colors.primary }],
                ]}
                onPress={() => handleLocationItemPress(location)}
              >
                <Text
                  style={[
                    styles.locationName,
                    { color: colors.text },
                    selectedLocation?.id === location.id && styles.selectedLocationName,
                  ]}
                >
                  {location.name}
                </Text>
                <Text
                  style={[
                    styles.locationCategory,
                    { color: colors.textSecondary },
                    selectedLocation?.id === location.id && styles.selectedLocationCategory,
                  ]}
                >
                  {location.category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Location Details */}
        {showingDetail && selectedLocation && (
          <View style={[styles.detailContainer, { backgroundColor: colors.cardBackground }]}>
            <TouchableOpacity style={styles.closeButton} onPress={handleCloseDetail}>
              <Text style={[styles.closeButtonText, { color: colors.text }]}>×</Text>
            </TouchableOpacity>
            
            <Image source={{ uri: selectedLocation.image }} style={styles.detailImage} />
            
            <View style={styles.detailContent}>
              <Text style={[styles.detailTitle, { color: colors.text }]}>{selectedLocation.name}</Text>
              <View style={[styles.detailCategory, { backgroundColor: colors.primary + '20' }]}>
                <Text style={[styles.detailCategoryText, { color: colors.primary }]}>{selectedLocation.category}</Text>
              </View>
              
              {renderStarRating(selectedLocation.rating)}
              
              <Text style={[styles.detailDescription, { color: colors.text }]}>{selectedLocation.description}</Text>
              
              <View style={styles.detailInfoRow}>
                <Clock size={18} color={colors.textSecondary} />
                <Text style={[styles.detailInfoText, { color: colors.textSecondary }]}>{selectedLocation.hours}</Text>
              </View>
              
              <View style={styles.detailInfoRow}>
                <Phone size={18} color={colors.textSecondary} />
                <Text style={[styles.detailInfoText, { color: colors.textSecondary }]}>{selectedLocation.phone}</Text>
              </View>
              
              <TouchableOpacity style={[styles.directionsButton, { backgroundColor: colors.primary }]}>
                <Navigation size={18} color={Colors.white} />
                <Text style={styles.directionsButtonText}>Get Directions</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  backButton: {
    marginRight: 16,
  },
  headerTitle: {
    fontFamily: Typography.fontFamily.heading.medium,
    fontSize: Typography.fontSize.h2,
  },
  content: {
    flex: 1,
  },
  mapContainer: {
    width: '100%',
    height: 250,
    position: 'relative',
  },
  mapImage: {
    width: '100%',
    height: '100%',
  },
  mapPin: {
    position: 'absolute',
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 18,
    backgroundColor: 'transparent',
    transform: [{ translateX: -18 }, { translateY: -18 }],
  },
  selectedMapPin: {
    backgroundColor: Colors.primary,
  },
  locationListContainer: {
    padding: 16,
  },
  sectionTitle: {
    fontFamily: Typography.fontFamily.heading.medium,
    fontSize: Typography.fontSize.h3,
    marginBottom: 16,
  },
  locationList: {
    flexDirection: 'row',
  },
  locationItem: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginRight: 12,
    borderRadius: 12,
    minWidth: 150,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  selectedLocationItem: {
    backgroundColor: Colors.primary + '10',
    borderWidth: 1,
  },
  locationName: {
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.body,
    marginBottom: 4,
  },
  selectedLocationName: {
    color: Colors.primary,
  },
  locationCategory: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.caption,
  },
  selectedLocationCategory: {
    color: Colors.primary,
  },
  detailContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  closeButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 10,
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
    lineHeight: 24,
  },
  detailImage: {
    width: '100%',
    height: 150,
  },
  detailContent: {
    padding: 16,
  },
  detailTitle: {
    fontFamily: Typography.fontFamily.heading.semiBold,
    fontSize: Typography.fontSize.h3,
    marginBottom: 8,
  },
  detailCategory: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
  },
  detailCategoryText: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.caption,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  ratingText: {
    marginLeft: 4,
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.caption,
  },
  detailDescription: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.body,
    lineHeight: 22,
    marginBottom: 16,
  },
  detailInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  detailInfoText: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.body,
    marginLeft: 8,
  },
  directionsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 16,
  },
  directionsButtonText: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.body,
    color: Colors.white,
    marginLeft: 8,
  },
}); 