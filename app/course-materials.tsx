import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, FileText, FileImage, Video, Download, Book } from 'lucide-react-native';
import { router } from 'expo-router';
import Colors from '@/constants/Colors';
import Typography from '@/constants/Typography';
import { useTheme } from '@/lib/theme';

const courseMaterials = [
  {
    id: '1',
    title: 'Introduction to Computer Science',
    type: 'PDF',
    iconType: 'pdf',
    size: '2.4 MB',
    subject: 'Computer Science 101',
  },
  {
    id: '2',
    title: 'Data Structures and Algorithms',
    type: 'PDF',
    iconType: 'pdf',
    size: '3.1 MB',
    subject: 'Computer Science 101',
  },
  {
    id: '3',
    title: 'Linear Algebra Lecture Slides',
    type: 'PPT',
    iconType: 'ppt',
    size: '5.2 MB',
    subject: 'Advanced Mathematics',
  },
  {
    id: '4',
    title: 'Physics Lab Demonstration',
    type: 'Video',
    iconType: 'video',
    size: '45.8 MB',
    subject: 'Physics Fundamentals',
  },
  {
    id: '5',
    title: 'Calculus Reference Guide',
    type: 'PDF',
    iconType: 'pdf',
    size: '1.8 MB',
    subject: 'Advanced Mathematics',
  },
];

export default function CourseMaterialsScreen() {
  const { colors, isDarkMode } = useTheme();
  
  // Function to navigate back to Academic tab
  const navigateToAcademic = () => {
    router.push('/(tabs)/academic');
  };

  // Get icon and color based on type
  const getIcon = (iconType) => {
    if (iconType === 'ppt') {
      return <FileImage size={24} color="#F59E0B" />;
    } else if (iconType === 'video') {
      return <Video size={24} color="#EF4444" />;
    } else {
      return <FileText size={24} color={colors.primary} />;
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.cardBackground, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={navigateToAcademic} style={styles.backButton}>
          <ArrowLeft size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Course Materials</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.courseSection}>
          <View style={styles.sectionHeader}>
            <Book size={20} color={colors.primary} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>All Materials</Text>
          </View>

          {courseMaterials.map((material) => (
            <TouchableOpacity key={material.id} style={[styles.materialCard, { backgroundColor: colors.cardBackground }]}>
              <View style={styles.materialInfo}>
                {getIcon(material.iconType)}
                <View style={styles.materialDetails}>
                  <Text style={[styles.materialTitle, { color: colors.text }]}>{material.title}</Text>
                  <Text style={[styles.materialMeta, { color: colors.textSecondary }]}>
                    {material.type} • {material.size} • {material.subject}
                  </Text>
                </View>
              </View>
              <TouchableOpacity style={[styles.downloadButton, { backgroundColor: colors.primary }]}>
                <Download size={20} color="#FFFFFF" />
              </TouchableOpacity>
            </TouchableOpacity>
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
    padding: 16,
  },
  courseSection: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontFamily: Typography.fontFamily.heading.medium,
    fontSize: Typography.fontSize.h3,
    marginLeft: 8,
  },
  materialCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  materialInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  materialDetails: {
    marginLeft: 16,
    flex: 1,
  },
  materialTitle: {
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.body,
  },
  materialMeta: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.caption,
    marginTop: 4,
  },
  downloadButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
}); 