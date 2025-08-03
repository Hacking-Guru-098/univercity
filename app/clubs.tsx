import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Heart, Users, Calendar, Star, ChevronRight, Bell } from 'lucide-react-native';
import { router } from 'expo-router';
import Colors from '@/constants/Colors';
import Typography from '@/constants/Typography';
import { useTheme } from '@/lib/theme';

// Sample clubs data
const clubs = [
  {
    id: '1',
    name: 'Photography Club',
    category: 'Arts & Culture',
    members: 45,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    description: 'Join us to explore the art of photography through workshops, photo walks, and exhibitions. All skill levels welcome!',
    nextEvent: {
      title: 'Urban Photography Workshop',
      date: 'Apr 05, 2025',
      time: '15:00 - 17:30',
    },
  },
  {
    id: '2',
    name: 'Debate Society',
    category: 'Academic',
    members: 32,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    description: 'Our debate society helps students develop critical thinking and public speaking skills through competitive debating.',
    nextEvent: {
      title: 'Inter-University Debate Competition',
      date: 'Apr 12, 2025',
      time: '10:00 - 18:00',
    },
  },
  {
    id: '3',
    name: 'Robotics Club',
    category: 'Technology',
    members: 28,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    description: 'Design, build, and program robots while learning about mechanics, electronics, and artificial intelligence.',
    nextEvent: {
      title: 'Robotics Hackathon',
      date: 'Apr 18, 2025',
      time: '09:00 - 20:00',
    },
  },
  {
    id: '4',
    name: 'Environmental Action',
    category: 'Community Service',
    members: 64,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1516510266460-8c55ba7f1090?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    description: 'Dedicated to promoting environmental awareness and sustainability through campus initiatives and community outreach.',
    nextEvent: {
      title: 'Campus Clean-up Day',
      date: 'Apr 22, 2025', // Earth Day
      time: '14:00 - 17:00',
    },
  },
];

// Categories for filtering
const categories = [
  { id: '1', name: 'All Categories' },
  { id: '2', name: 'Arts & Culture' },
  { id: '3', name: 'Academic' },
  { id: '4', name: 'Technology' },
  { id: '5', name: 'Community Service' },
  { id: '6', name: 'Sports' },
];

export default function ClubsScreen() {
  const { colors, isDarkMode } = useTheme();
  const [activeCategory, setActiveCategory] = useState('1');
  const [favoriteClubs, setFavoriteClubs] = useState([]);

  // Function to navigate back to Social screen
  const navigateToSocial = () => {
    router.push('/(tabs)/social');
  };

  // Function to toggle favorite status
  const toggleFavorite = (clubId) => {
    if (favoriteClubs.includes(clubId)) {
      setFavoriteClubs(favoriteClubs.filter(id => id !== clubId));
    } else {
      setFavoriteClubs([...favoriteClubs, clubId]);
    }
  };

  // Function to join a club
  const joinClub = (clubId) => {
    Alert.alert(
      "Join Club",
      "Would you like to join this club?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Join",
          onPress: () => Alert.alert("Success", "You've successfully joined the club!")
        }
      ]
    );
  };

  // Function to follow a club
  const followClub = (clubId) => {
    Alert.alert("Notifications", "You will now receive notifications for this club's activities");
  };

  // Filter clubs based on selected category
  const filteredClubs = clubs.filter(club => 
    activeCategory === '1' || club.category === categories.find(c => c.id === activeCategory)?.name
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.cardBackground, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={navigateToSocial} style={styles.backButton}>
          <ArrowLeft size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Clubs</Text>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={[styles.categoriesContainer, { backgroundColor: colors.cardBackground }]}>
        {categories.map(category => (
          <TouchableOpacity 
            key={category.id} 
            style={[
              styles.categoryChip,
              { backgroundColor: colors.background },
              activeCategory === category.id && [styles.activeCategoryChip, { backgroundColor: colors.primary }]
            ]}
            onPress={() => setActiveCategory(category.id)}
          >
            <Text 
              style={[
                styles.categoryChipText,
                { color: colors.text },
                activeCategory === category.id && styles.activeCategoryChipText
              ]}
            >
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={styles.content}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Featured Clubs</Text>
        
        {filteredClubs.map(club => (
          <View key={club.id} style={[styles.clubCard, { backgroundColor: colors.cardBackground }]}>
            <Image source={{ uri: club.image }} style={styles.clubImage} />
            
            <TouchableOpacity 
              style={[
                styles.favoriteButton,
                favoriteClubs.includes(club.id) && styles.favoritedButton
              ]}
              onPress={() => toggleFavorite(club.id)}
            >
              <Heart 
                size={20} 
                color={favoriteClubs.includes(club.id) ? colors.error : Colors.white}
                fill={favoriteClubs.includes(club.id) ? colors.error : 'transparent'} 
              />
            </TouchableOpacity>
            
            <View style={styles.clubContent}>
              <View style={styles.clubHeader}>
                <Text style={[styles.clubCategory, { color: colors.primary }]}>{club.category}</Text>
                <View style={styles.ratingContainer}>
                  <Star size={16} color="#FFB800" fill="#FFB800" />
                  <Text style={[styles.ratingText, { color: colors.text }]}>{club.rating}</Text>
                </View>
              </View>
              
              <Text style={[styles.clubName, { color: colors.text }]}>{club.name}</Text>
              <Text style={[styles.clubDescription, { color: colors.textSecondary }]}>{club.description}</Text>
              
              <View style={styles.memberInfo}>
                <Users size={16} color={colors.textSecondary} />
                <Text style={[styles.memberText, { color: colors.textSecondary }]}>{club.members} members</Text>
              </View>
              
              <View style={[styles.nextEventContainer, { borderColor: colors.border }]}>
                <Text style={[styles.nextEventTitle, { color: colors.text }]}>Next Event</Text>
                <Text style={[styles.eventName, { color: colors.text }]}>{club.nextEvent.title}</Text>
                <View style={styles.eventTimeContainer}>
                  <Calendar size={14} color={colors.primary} />
                  <Text style={[styles.eventTime, { color: colors.textSecondary }]}>
                    {club.nextEvent.date} • {club.nextEvent.time}
                  </Text>
                </View>
              </View>
              
              <View style={styles.clubActions}>
                <TouchableOpacity 
                  style={[styles.joinButton, { backgroundColor: colors.primary }]}
                  onPress={() => joinClub(club.id)}
                >
                  <Text style={styles.joinButtonText}>Join Club</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={[styles.followButton, { borderColor: colors.primary }]}
                  onPress={() => followClub(club.id)}
                >
                  <Bell size={20} color={colors.primary} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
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
  categoriesContainer: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  activeCategoryChip: {
    backgroundColor: Colors.primary,
  },
  categoryChipText: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.caption,
  },
  activeCategoryChipText: {
    color: Colors.white,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    fontFamily: Typography.fontFamily.heading.medium,
    fontSize: Typography.fontSize.h3,
    marginBottom: 16,
  },
  clubCard: {
    borderRadius: 12,
    marginBottom: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  clubImage: {
    width: '100%',
    height: 180,
  },
  favoriteButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  favoritedButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  clubContent: {
    padding: 16,
  },
  clubHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  clubCategory: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.caption,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.caption,
    marginLeft: 4,
  },
  clubName: {
    fontFamily: Typography.fontFamily.heading.semiBold,
    fontSize: Typography.fontSize.h3,
    marginBottom: 8,
  },
  clubDescription: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.body,
    lineHeight: 22,
    marginBottom: 12,
  },
  memberInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  memberText: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.caption,
    marginLeft: 6,
  },
  nextEventContainer: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  nextEventTitle: {
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.caption,
    marginBottom: 4,
  },
  eventName: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.body,
    marginBottom: 6,
  },
  eventTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  eventTime: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.caption,
    marginLeft: 6,
  },
  clubActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  joinButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  joinButtonText: {
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.body,
    color: Colors.white,
  },
  followButton: {
    width: 44,
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
}); 