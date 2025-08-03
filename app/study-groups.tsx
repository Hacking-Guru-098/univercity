import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Search, Filter, Users, Calendar, Clock, BookOpen, ChevronRight, Plus } from 'lucide-react-native';
import { router } from 'expo-router';
import Colors from '@/constants/Colors';
import Typography from '@/constants/Typography';
import { useTheme } from '@/lib/theme';

// Sample study groups data
const studyGroups = [
  {
    id: '1',
    name: 'Calculus Study Group',
    subject: 'Mathematics',
    nextMeeting: 'Mar 18, 2025',
    time: '16:00 - 18:00',
    location: 'Library, Study Room 3',
    members: 8,
    maxMembers: 10,
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    topics: ['Differential Equations', 'Integrals', 'Vector Calculus'],
  },
  {
    id: '2',
    name: 'Organic Chemistry',
    subject: 'Chemistry',
    nextMeeting: 'Mar 19, 2025',
    time: '15:00 - 17:00',
    location: 'Science Building, Room 204',
    members: 6,
    maxMembers: 8,
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    topics: ['Organic Reactions', 'Molecular Structure', 'Lab Preparation'],
  },
  {
    id: '3',
    name: 'Machine Learning Basics',
    subject: 'Computer Science',
    nextMeeting: 'Mar 21, 2025',
    time: '14:00 - 16:30',
    location: 'Tech Hub, Meeting Room 2',
    members: 12,
    maxMembers: 15,
    image: 'https://images.unsplash.com/photo-1527474305487-b87b222841cc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    topics: ['Supervised Learning', 'Neural Networks', 'Python Libraries'],
  },
  {
    id: '4',
    name: 'World Literature Circle',
    subject: 'Literature',
    nextMeeting: 'Mar 22, 2025',
    time: '18:00 - 20:00',
    location: 'Arts Building, Common Room',
    members: 7,
    maxMembers: 12,
    image: 'https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    topics: ['Contemporary Fiction', 'Poetry', 'Critical Analysis'],
  }
];

// Filter options
const filterOptions = [
  { id: '1', name: 'All Subjects' },
  { id: '2', name: 'Mathematics' },
  { id: '3', name: 'Computer Science' },
  { id: '4', name: 'Chemistry' },
  { id: '5', name: 'Literature' },
];

export default function StudyGroupsScreen() {
  const { colors, isDarkMode } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('1');
  const [likedGroups, setLikedGroups] = useState([]);

  // Function to navigate back to Social screen
  const navigateToSocial = () => {
    router.push('/(tabs)/social');
  };

  // Function to join a study group
  const joinGroup = (groupId) => {
    // Here you would implement the actual join logic
    // For demo purposes, we'll just show an alert
    alert(`You've joined the study group!`);
  };

  // Function to like/bookmark a group
  const toggleLike = (groupId) => {
    if (likedGroups.includes(groupId)) {
      setLikedGroups(likedGroups.filter(id => id !== groupId));
    } else {
      setLikedGroups([...likedGroups, groupId]);
    }
  };

  // Filter groups based on search and filter selection
  const filteredGroups = studyGroups.filter(group => {
    const matchesSearch = group.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          group.subject.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === '1' || group.subject === filterOptions.find(f => f.id === activeFilter)?.name;
    
    return matchesSearch && matchesFilter;
  });

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.cardBackground, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={navigateToSocial} style={styles.backButton}>
          <ArrowLeft size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Study Groups</Text>
      </View>

      <View style={[styles.searchContainer, { backgroundColor: colors.cardBackground }]}>
        <View style={[styles.searchBar, { backgroundColor: colors.background }]}>
          <Search size={20} color={colors.textSecondary} />
          <TextInput 
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search study groups..."
            placeholderTextColor={colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <TouchableOpacity style={styles.filterButton}>
          <Filter size={20} color={colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtersContainer}>
        {filterOptions.map(filter => (
          <TouchableOpacity 
            key={filter.id} 
            style={[
              styles.filterChip,
              { backgroundColor: colors.cardBackground },
              activeFilter === filter.id && [styles.activeFilterChip, { backgroundColor: colors.primary }]
            ]}
            onPress={() => setActiveFilter(filter.id)}
          >
            <Text 
              style={[
                styles.filterChipText,
                { color: colors.text },
                activeFilter === filter.id && styles.activeFilterChipText
              ]}
            >
              {filter.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={styles.content}>
        {filteredGroups.map(group => (
          <View key={group.id} style={[styles.groupCard, { backgroundColor: colors.cardBackground }]}>
            <Image source={{ uri: group.image }} style={styles.groupImage} />
            <View style={styles.groupContent}>
              <Text style={[styles.groupSubject, { color: colors.primary }]}>{group.subject}</Text>
              <Text style={[styles.groupName, { color: colors.text }]}>{group.name}</Text>
              
              <View style={styles.groupDetailsContainer}>
                <View style={styles.groupDetailItem}>
                  <Calendar size={16} color={colors.primary} />
                  <Text style={[styles.groupDetailText, { color: colors.textSecondary }]}>{group.nextMeeting}</Text>
                </View>
                <View style={styles.groupDetailItem}>
                  <Clock size={16} color={colors.primary} />
                  <Text style={[styles.groupDetailText, { color: colors.textSecondary }]}>{group.time}</Text>
                </View>
                <View style={styles.groupDetailItem}>
                  <Users size={16} color={colors.primary} />
                  <Text style={[styles.groupDetailText, { color: colors.textSecondary }]}>
                    {group.members}/{group.maxMembers} members
                  </Text>
                </View>
              </View>
              
              <View style={styles.topicsContainer}>
                {group.topics.map((topic, index) => (
                  <View key={index} style={[styles.topicChip, { backgroundColor: colors.primary + '15' }]}>
                    <BookOpen size={12} color={colors.primary} />
                    <Text style={[styles.topicText, { color: colors.primary }]}>{topic}</Text>
                  </View>
                ))}
              </View>
              
              <View style={styles.groupActions}>
                <TouchableOpacity 
                  style={[styles.joinButton, { backgroundColor: colors.primary }]}
                  onPress={() => joinGroup(group.id)}
                >
                  <Text style={styles.joinButtonText}>Join Group</Text>
                  <ChevronRight size={16} color={Colors.white} />
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={[
                    styles.likeButton,
                    { borderColor: colors.primary },
                    likedGroups.includes(group.id) && [styles.likedButton, { backgroundColor: colors.primary }]
                  ]}
                  onPress={() => toggleLike(group.id)}
                >
                  <BookOpen 
                    size={16} 
                    color={likedGroups.includes(group.id) ? Colors.white : colors.primary} 
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
      
      <TouchableOpacity style={[styles.createButton, { backgroundColor: colors.primary }]}>
        <Plus size={24} color={Colors.white} />
      </TouchableOpacity>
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
  searchContainer: {
    flexDirection: 'row',
    padding: 16,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderRadius: 8,
    height: 40,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.body,
  },
  filterButton: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  filtersContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  activeFilterChip: {
    backgroundColor: Colors.primary,
  },
  filterChipText: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.caption,
  },
  activeFilterChipText: {
    color: Colors.white,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  groupCard: {
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  groupImage: {
    width: '100%',
    height: 150,
  },
  groupContent: {
    padding: 16,
  },
  groupSubject: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.caption,
    marginBottom: 4,
  },
  groupName: {
    fontFamily: Typography.fontFamily.heading.semiBold,
    fontSize: Typography.fontSize.body,
    marginBottom: 12,
  },
  groupDetailsContainer: {
    marginBottom: 16,
  },
  groupDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  groupDetailText: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.caption,
    marginLeft: 8,
  },
  topicsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  topicChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 8,
  },
  topicText: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: 12,
    marginLeft: 4,
  },
  groupActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  joinButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    flex: 1,
    marginRight: 12,
  },
  joinButtonText: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.body,
    color: Colors.white,
    marginRight: 4,
  },
  likeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  likedButton: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  createButton: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
}); 