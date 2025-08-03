import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MapPin, Calendar, Clock, Coffee, Book } from 'lucide-react-native';
import { router } from 'expo-router';
import Colors from '@/constants/Colors';
import Typography from '@/constants/Typography';
import { useTheme } from '@/lib/theme';

const events = [
  {
    id: '1',
    title: 'Tech Talk: AI in Education',
    location: 'Main Auditorium',
    time: '14:00 - 16:00',
    date: 'Mar 15, 2025',
    image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '2',
    title: 'Campus Art Exhibition',
    location: 'Student Center',
    time: '10:00 - 18:00',
    date: 'Mar 20, 2025',
    image: 'https://images.unsplash.com/photo-1561489413-985b06da5bee?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
];

const services = [
  { id: 1, name: 'Library', icon: Book, status: 'Open', hours: '8:00 - 22:00' },
  { id: 2, name: 'Cafeteria', icon: Coffee, status: 'Busy', hours: '7:00 - 20:00' },
];

export default function CampusScreen() {
  const { colors, isDarkMode } = useTheme();
  
  // Function to navigate to event details
  const navigateToEventDetails = (eventId) => {
    router.push(`/event-details?id=${eventId}`);
  };
  
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.cardBackground, borderBottomColor: colors.border }]}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Campus</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.mapPreview}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1592595896616-c37162298647?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' }}
            style={styles.mapImage}
          />
          <TouchableOpacity 
            style={[styles.mapButton, { backgroundColor: colors.primary }]}
            onPress={() => router.push('/campus-map')}
          >
            <MapPin size={20} color="#FFFFFF" />
            <Text style={styles.mapButtonText}>Open Campus Map</Text>
          </TouchableOpacity>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>Upcoming Events</Text>
        {events.map((event) => (
          <TouchableOpacity 
            key={event.id} 
            style={[styles.eventCard, { backgroundColor: colors.cardBackground }]}
            onPress={() => navigateToEventDetails(event.id)}
          >
            <Image source={{ uri: event.image }} style={styles.eventImage} />
            <View style={styles.eventContent}>
              <Text style={[styles.eventTitle, { color: colors.text }]}>{event.title}</Text>
              <View style={styles.eventDetails}>
                <View style={styles.eventDetail}>
                  <Calendar size={16} color={colors.textSecondary} />
                  <Text style={[styles.eventDetailText, { color: colors.textSecondary }]}>{event.date}</Text>
                </View>
                <View style={styles.eventDetail}>
                  <Clock size={16} color={colors.textSecondary} />
                  <Text style={[styles.eventDetailText, { color: colors.textSecondary }]}>{event.time}</Text>
                </View>
                <View style={styles.eventDetail}>
                  <MapPin size={16} color={colors.textSecondary} />
                  <Text style={[styles.eventDetailText, { color: colors.textSecondary }]}>{event.location}</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}

        <Text style={[styles.sectionTitle, { color: colors.text }]}>Campus Services</Text>
        <View style={styles.servicesGrid}>
          {services.map((service) => (
            <View key={service.id} style={[styles.serviceCard, { backgroundColor: colors.cardBackground }]}>
              <service.icon size={24} color={colors.primary} />
              <Text style={[styles.serviceName, { color: colors.text }]}>{service.name}</Text>
              <View style={[styles.statusBadge, { backgroundColor: service.status === 'Open' ? colors.success : colors.warning }]}>
                <Text style={styles.statusText}>{service.status}</Text>
              </View>
              <Text style={[styles.serviceHours, { color: colors.textSecondary }]}>{service.hours}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontFamily: Typography.fontFamily.heading.medium,
    fontSize: Typography.fontSize.h2,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  mapPreview: {
    height: 200,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 24,
  },
  mapImage: {
    width: '100%',
    height: '100%',
  },
  mapButton: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
  },
  mapButtonText: {
    color: Colors.white,
    marginLeft: 8,
    fontFamily: Typography.fontFamily.body.medium,
  },
  sectionTitle: {
    fontFamily: Typography.fontFamily.heading.medium,
    fontSize: Typography.fontSize.h3,
    marginBottom: 16,
  },
  eventCard: {
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  eventImage: {
    width: '100%',
    height: 160,
  },
  eventContent: {
    padding: 16,
  },
  eventTitle: {
    fontFamily: Typography.fontFamily.heading.medium,
    fontSize: Typography.fontSize.body,
    marginBottom: 12,
  },
  eventDetails: {
    gap: 8,
  },
  eventDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  eventDetailText: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.caption,
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  serviceCard: {
    padding: 16,
    borderRadius: 12,
    width: '47%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  serviceName: {
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.body,
    marginTop: 8,
    marginBottom: 8,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 4,
  },
  statusText: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: 12,
    color: Colors.white,
  },
  serviceHours: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.caption,
  },
});