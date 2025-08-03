import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Book, Clock, FileText, Search, Filter } from 'lucide-react-native';
import { router } from 'expo-router';
import Colors from '@/constants/Colors';
import Typography from '@/constants/Typography';
import { useTheme } from '@/lib/theme';

const courses = [
  { id: 1, name: 'Computer Science 101', progress: 75, deadline: '2025-03-15' },
  { id: 2, name: 'Advanced Mathematics', progress: 60, deadline: '2025-03-20' },
  { id: 3, name: 'Physics Fundamentals', progress: 45, deadline: '2025-03-25' },
];

export default function AcademicScreen() {
  const { colors, isDarkMode } = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.cardBackground, borderBottomColor: colors.border }]}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Academic</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconButton}>
            <Search size={24} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Filter size={24} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.quickActions}>
          <TouchableOpacity 
            style={[styles.actionCard, { backgroundColor: colors.cardBackground }]}
            onPress={() => router.push('/course-materials')}
          >
            <Book size={24} color={colors.primary} />
            <Text style={[styles.actionText, { color: colors.text }]}>Course Materials</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.actionCard, { backgroundColor: colors.cardBackground }]}
            onPress={() => router.push('/study-timer')}
          >
            <Clock size={24} color={colors.primary} />
            <Text style={[styles.actionText, { color: colors.text }]}>Study Timer</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.actionCard, { backgroundColor: colors.cardBackground }]}
            onPress={() => router.push('/past-papers')}
          >
            <FileText size={24} color={colors.primary} />
            <Text style={[styles.actionText, { color: colors.text }]}>Past Papers</Text>
          </TouchableOpacity>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>Current Courses</Text>
        {courses.map((course) => (
          <View key={course.id} style={[styles.courseCard, { backgroundColor: colors.cardBackground }]}>
            <Text style={[styles.courseName, { color: colors.text }]}>{course.name}</Text>
            <View style={[styles.progressContainer, { backgroundColor: colors.lightGray }]}>
              <View style={[styles.progressBar, { width: `${course.progress}%`, backgroundColor: colors.primary }]} />
            </View>
            <View style={styles.courseFooter}>
              <Text style={[styles.progressText, { color: colors.textSecondary }]}>{course.progress}% Complete</Text>
              <Text style={[styles.deadlineText, { color: colors.secondary }]}>Due: {course.deadline}</Text>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontFamily: Typography.fontFamily.heading.medium,
    fontSize: Typography.fontSize.h2,
  },
  headerIcons: {
    flexDirection: 'row',
    gap: 12,
  },
  iconButton: {
    padding: 8,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  actionCard: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    width: '31%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  actionText: {
    marginTop: 8,
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: 12,
    textAlign: 'center',
  },
  sectionTitle: {
    fontFamily: Typography.fontFamily.heading.medium,
    fontSize: Typography.fontSize.h3,
    marginBottom: 16,
  },
  courseCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  courseName: {
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.body,
    marginBottom: 12,
  },
  progressContainer: {
    height: 6,
    borderRadius: 3,
    marginBottom: 8,
  },
  progressBar: {
    height: '100%',
    borderRadius: 3,
  },
  courseFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressText: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.caption,
  },
  deadlineText: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.caption,
  },
});