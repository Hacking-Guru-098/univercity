import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Calendar, Clock, MapPin, Users, Share2, Bookmark } from 'lucide-react-native';
import { router, useLocalSearchParams } from 'expo-router';
import Colors from '@/constants/Colors';
import Typography from '@/constants/Typography';
import { useTheme } from '@/lib/theme';

// Detailed events data with additional information
// Uses the same base data as in campus.tsx with added details
const eventsData = [
  {
    id: '1',
    title: 'Tech Talk: AI in Education',
    location: 'Main Auditorium',
    time: '14:00 - 16:00',
    date: 'Mar 15, 2025',
    image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    description: 'Join us for an insightful discussion on the future of AI in education. Leading experts will share their perspectives on how artificial intelligence is transforming teaching and learning experiences across educational institutions.',
    speaker: 'Dr. Emma Richards',
    speakerTitle: 'AI Research Lead, Tech Education Institute',
    attendees: 78,
    maxAttendees: 150,
    tags: ['Technology', 'Education', 'AI'],
  },
  {
    id: '2',
    title: 'Campus Art Exhibition',
    location: 'Student Center',
    time: '10:00 - 18:00',
    date: 'Mar 20, 2025',
    image: 'https://images.unsplash.com/photo-1561489413-985b06da5bee?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    description: 'Experience a stunning showcase of student artwork across various mediums including painting, sculpture, photography, and digital art. This exhibition highlights the creative talents of our campus community.',
    speaker: 'Prof. Michael Chen',
    speakerTitle: 'Head of Fine Arts Department',
    attendees: 45,
    maxAttendees: 200,
    tags: ['Art', 'Exhibition', 'Culture'],
  },
];

export default function EventDetailsScreen() {
  const { colors, isDarkMode } = useTheme();
  const { id } = useLocalSearchParams();
  const [event, setEvent] = useState(null);
  const [isRegistered, setIsRegistered] = useState(false);

  // Function to navigate back to Campus screen
  const navigateToCampus = () => {
    router.push('/(tabs)/campus');
  };

  // Find the event based on the ID from URL params
  useEffect(() => {
    if (id) {
      const foundEvent = eventsData.find(e => e.id === id);
      if (foundEvent) {
        setEvent(foundEvent);
      }
    }
  }, [id]);

  // Handle registration
  const handleRegistration = () => {
    if (isRegistered) {
      Alert.alert(
        "Cancel Registration",
        "Are you sure you want to cancel your registration?",
        [
          {
            text: "No",
            style: "cancel"
          },
          {
            text: "Yes",
            onPress: () => {
              setIsRegistered(false);
              Alert.alert("Registration Cancelled", "You have successfully cancelled your registration.");
            }
          }
        ]
      );
    } else {
      setIsRegistered(true);
      Alert.alert("Registration Successful", "You have successfully registered for this event!");
    }
  };

  // Handle share
  const handleShare = () => {
    Alert.alert("Share", "Share functionality would be implemented here");
  };

  // Handle bookmark
  const handleBookmark = () => {
    Alert.alert("Bookmark", "Event saved to your bookmarks");
  };

  if (!event) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.header, { backgroundColor: colors.cardBackground, borderBottomColor: colors.border }]}>
          <TouchableOpacity onPress={navigateToCampus} style={styles.backButton}>
            <ArrowLeft size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Event Details</Text>
        </View>
        <View style={styles.centerContent}>
          <Text style={[styles.noEventText, { color: colors.textSecondary }]}>Event not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.cardBackground, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={navigateToCampus} style={styles.backButton}>
          <ArrowLeft size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Event Details</Text>
      </View>

      <ScrollView style={styles.content}>
        <Image source={{ uri: event.image }} style={styles.eventImage} />

        <View style={[styles.eventContent, { backgroundColor: colors.cardBackground }]}>
          <Text style={[styles.eventTitle, { color: colors.text }]}>{event.title}</Text>

          <View style={styles.tagsContainer}>
            {event.tags.map((tag, index) => (
              <View key={index} style={[styles.tag, { backgroundColor: colors.primary + '20' }]}>
                <Text style={[styles.tagText, { color: colors.primary }]}>{tag}</Text>
              </View>
            ))}
          </View>

          <View style={styles.eventInfoContainer}>
            <View style={styles.eventInfoItem}>
              <Calendar size={20} color={colors.primary} />
              <Text style={[styles.eventInfoText, { color: colors.text }]}>{event.date}</Text>
            </View>
            <View style={styles.eventInfoItem}>
              <Clock size={20} color={colors.primary} />
              <Text style={[styles.eventInfoText, { color: colors.text }]}>{event.time}</Text>
            </View>
            <View style={styles.eventInfoItem}>
              <MapPin size={20} color={colors.primary} />
              <Text style={[styles.eventInfoText, { color: colors.text }]}>{event.location}</Text>
            </View>
          </View>

          <View style={styles.attendeesContainer}>
            <Users size={20} color={colors.primary} />
            <Text style={[styles.attendeesText, { color: colors.textSecondary }]}>
              {event.attendees} attending · {event.maxAttendees - event.attendees} spots left
            </Text>
          </View>

          <Text style={[styles.sectionTitle, { color: colors.text }]}>About Event</Text>
          <Text style={[styles.descriptionText, { color: colors.textSecondary }]}>{event.description}</Text>

          <Text style={[styles.sectionTitle, { color: colors.text }]}>Speaker</Text>
          <Text style={[styles.speakerName, { color: colors.text }]}>{event.speaker}</Text>
          <Text style={[styles.speakerTitle, { color: colors.textSecondary }]}>{event.speakerTitle}</Text>

          <View style={styles.actionsContainer}>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.background }]} onPress={handleShare}>
              <Share2 size={20} color={colors.text} />
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.background }]} onPress={handleBookmark}>
              <Bookmark size={20} color={colors.text} />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: colors.cardBackground, borderTopColor: colors.border }]}>
        <TouchableOpacity
          style={[
            styles.registerButton,
            { backgroundColor: colors.primary },
            isRegistered && [styles.registeredButton, { backgroundColor: colors.error }]
          ]}
          onPress={handleRegistration}
        >
          <Text style={styles.registerButtonText}>
            {isRegistered ? 'Cancel Registration' : 'Register for Event'}
          </Text>
        </TouchableOpacity>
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
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noEventText: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.body,
  },
  content: {
    flex: 1,
  },
  eventImage: {
    width: '100%',
    height: 250,
    resizeMode: 'cover',
  },
  eventContent: {
    padding: 16,
    marginTop: -20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  eventTitle: {
    fontFamily: Typography.fontFamily.heading.semiBold,
    fontSize: Typography.fontSize.h1,
    marginBottom: 12,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  tagText: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.caption,
  },
  eventInfoContainer: {
    marginBottom: 16,
  },
  eventInfoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  eventInfoText: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.body,
    marginLeft: 8,
  },
  attendeesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.extraLightGray,
  },
  attendeesText: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.body,
    marginLeft: 8,
  },
  sectionTitle: {
    fontFamily: Typography.fontFamily.heading.medium,
    fontSize: Typography.fontSize.h3,
    marginBottom: 8,
  },
  descriptionText: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.body,
    lineHeight: 24,
    marginBottom: 20,
  },
  speakerName: {
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.body,
    marginBottom: 4,
  },
  speakerTitle: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.body,
    marginBottom: 20,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 16,
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
  },
  registerButton: {
    paddingVertical: 14,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  registeredButton: {
    backgroundColor: Colors.error,
  },
  registerButtonText: {
    color: Colors.white,
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.body,
  },
}); 