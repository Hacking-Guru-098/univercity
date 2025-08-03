import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FileText, ArrowLeft, Download } from 'lucide-react-native';
import { router } from 'expo-router';
import Colors from '@/constants/Colors';
import Typography from '@/constants/Typography';
import { useTheme } from '@/lib/theme';

const papers = [
  {
    id: '1',
    subject: 'Computer Science',
    year: '2024',
    term: 'Fall',
    type: 'Midterm',
  },
  {
    id: '2',
    subject: 'Mathematics',
    year: '2024',
    term: 'Spring',
    type: 'Final',
  },
  {
    id: '3',
    subject: 'Physics',
    year: '2023',
    term: 'Fall',
    type: 'Midterm',
  },
];

export default function PastPapersScreen() {
  const { colors, isDarkMode } = useTheme();
  
  // Function to navigate back to Academic tab
  const navigateToAcademic = () => {
    router.push('/(tabs)/academic');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.cardBackground, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={navigateToAcademic} style={styles.backButton}>
          <ArrowLeft size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Past Papers</Text>
      </View>

      <ScrollView style={styles.content}>
        {papers.map((paper) => (
          <TouchableOpacity key={paper.id} style={[styles.paperCard, { backgroundColor: colors.cardBackground }]}>
            <View style={styles.paperInfo}>
              <FileText size={24} color={colors.primary} />
              <View style={styles.paperDetails}>
                <Text style={[styles.paperSubject, { color: colors.text }]}>{paper.subject}</Text>
                <Text style={[styles.paperMeta, { color: colors.textSecondary }]}>
                  {paper.term} {paper.year} - {paper.type}
                </Text>
              </View>
            </View>
            <TouchableOpacity style={[styles.downloadButton, { backgroundColor: colors.primary }]}>
              <Download size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </TouchableOpacity>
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
  content: {
    flex: 1,
    padding: 16,
  },
  paperCard: {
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
  paperInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  paperDetails: {
    marginLeft: 16,
  },
  paperSubject: {
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.body,
  },
  paperMeta: {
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