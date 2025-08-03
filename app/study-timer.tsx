import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Play, Pause, RefreshCw, Clock, Settings } from 'lucide-react-native';
import { router } from 'expo-router';
import Colors from '@/constants/Colors';
import Typography from '@/constants/Typography';
import { useTheme } from '@/lib/theme';

// Define timer mode types without using Colors directly
const TIMER_MODES_CONFIG = {
  FOCUS: { label: 'Focus', time: 25 * 60, colorName: 'primary' },
  SHORT_BREAK: { label: 'Short Break', time: 5 * 60, colorKey: '#10B981' }, // Green
  LONG_BREAK: { label: 'Long Break', time: 15 * 60, colorKey: '#6366F1' }, // Indigo
};

// Mock study sessions
const recentSessions = [
  { id: '1', subject: 'Computer Science', duration: '25 min', date: 'Today, 2:30 PM' },
  { id: '2', subject: 'Mathematics', duration: '50 min', date: 'Today, 11:45 AM' },
  { id: '3', subject: 'Physics', duration: '25 min', date: 'Yesterday, 4:15 PM' },
];

export default function StudyTimerScreen() {
  const { colors, isDarkMode } = useTheme();
  
  // Set up timer modes with dynamic colors
  const TIMER_MODES = {
    FOCUS: { 
      ...TIMER_MODES_CONFIG.FOCUS, 
      color: colors.primary 
    },
    SHORT_BREAK: { 
      ...TIMER_MODES_CONFIG.SHORT_BREAK, 
      color: TIMER_MODES_CONFIG.SHORT_BREAK.colorKey 
    },
    LONG_BREAK: { 
      ...TIMER_MODES_CONFIG.LONG_BREAK, 
      color: TIMER_MODES_CONFIG.LONG_BREAK.colorKey 
    }
  };
  
  const [mode, setMode] = useState(TIMER_MODES.FOCUS);
  const [timeLeft, setTimeLeft] = useState(mode.time);
  const [isActive, setIsActive] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);

  // Function to navigate back to Academic tab
  const navigateToAcademic = () => {
    router.push('/(tabs)/academic');
  };

  // Format time as MM:SS
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Timer logic
  useEffect(() => {
    let interval = null;
    
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      // Timer finished
      setIsActive(false);
      setSessionsCompleted(sessionsCompleted + 1);
      
      // Auto switch to break after focus, or focus after break
      if (mode === TIMER_MODES.FOCUS) {
        // After every 4 focus sessions, take a long break
        if ((sessionsCompleted + 1) % 4 === 0) {
          setMode(TIMER_MODES.LONG_BREAK);
          setTimeLeft(TIMER_MODES.LONG_BREAK.time);
        } else {
          setMode(TIMER_MODES.SHORT_BREAK);
          setTimeLeft(TIMER_MODES.SHORT_BREAK.time);
        }
      } else {
        setMode(TIMER_MODES.FOCUS);
        setTimeLeft(TIMER_MODES.FOCUS.time);
      }
    }
    
    return () => clearInterval(interval);
  }, [isActive, timeLeft, mode, sessionsCompleted]);

  // Reset timer
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(mode.time);
  };

  // Toggle timer
  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  // Change timer mode
  const changeMode = (newMode) => {
    setIsActive(false);
    setMode(newMode);
    setTimeLeft(newMode.time);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.cardBackground, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={navigateToAcademic} style={styles.backButton}>
          <ArrowLeft size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Study Timer</Text>
        <TouchableOpacity style={styles.settingsButton}>
          <Settings size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.timerSection}>
          <View style={[styles.modeSelector, { backgroundColor: colors.cardBackground }]}>
            {Object.values(TIMER_MODES).map((timerMode) => (
              <TouchableOpacity
                key={timerMode.label}
                style={[
                  styles.modeButton,
                  mode.label === timerMode.label && { backgroundColor: timerMode.color },
                ]}
                onPress={() => changeMode(timerMode)}
              >
                <Text
                  style={[
                    styles.modeButtonText,
                    { color: mode.label === timerMode.label ? '#FFFFFF' : colors.text },
                  ]}
                >
                  {timerMode.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View
            style={[
              styles.timerDisplay,
              { borderColor: mode.color, backgroundColor: colors.cardBackground }
            ]}
          >
            <Text style={[styles.timerText, { color: colors.text }]}>{formatTime(timeLeft)}</Text>
            <Text style={[styles.sessionCount, { color: colors.textSecondary }]}>
              {sessionsCompleted} {sessionsCompleted === 1 ? 'Session' : 'Sessions'} Completed
            </Text>
          </View>

          <View style={styles.timerControls}>
            <TouchableOpacity
              style={[styles.controlButton, { backgroundColor: mode.color }]}
              onPress={resetTimer}
            >
              <RefreshCw size={24} color="#FFFFFF" />
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.controlButton, { backgroundColor: mode.color, width: 70, height: 70 }]}
              onPress={toggleTimer}
            >
              {isActive ? (
                <Pause size={32} color="#FFFFFF" />
              ) : (
                <Play size={32} color="#FFFFFF" />
              )}
            </TouchableOpacity>
            
            <View style={{ width: 50 }} /> {/* Empty space for balance */}
          </View>
        </View>

        <View style={styles.sessionSection}>
          <View style={styles.sectionHeader}>
            <Clock size={20} color={colors.primary} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Sessions</Text>
          </View>
          
          <ScrollView style={styles.sessionList}>
            {recentSessions.map((session) => (
              <View key={session.id} style={[styles.sessionCard, { backgroundColor: colors.cardBackground }]}>
                <View style={styles.sessionInfo}>
                  <Text style={[styles.sessionSubject, { color: colors.text }]}>{session.subject}</Text>
                  <Text style={[styles.sessionMeta, { color: colors.textSecondary }]}>{session.date}</Text>
                </View>
                <Text style={[styles.sessionDuration, { color: colors.primary }]}>{session.duration}</Text>
              </View>
            ))}
          </ScrollView>
        </View>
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
    justifyContent: 'space-between',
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
  settingsButton: {
    marginLeft: 16,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  timerSection: {
    alignItems: 'center',
    marginBottom: 30,
  },
  modeSelector: {
    flexDirection: 'row',
    marginBottom: 24,
    borderRadius: 12,
    padding: 4,
  },
  modeButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginHorizontal: 4,
  },
  modeButtonText: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.caption,
  },
  timerDisplay: {
    width: 250,
    height: 250,
    borderRadius: 125,
    borderWidth: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  timerText: {
    fontFamily: Typography.fontFamily.heading.bold,
    fontSize: 48,
  },
  sessionCount: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.caption,
    marginTop: 8,
  },
  timerControls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 12,
  },
  sessionSection: {
    marginTop: 16,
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
  sessionList: {
    maxHeight: 200,
  },
  sessionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  sessionInfo: {
    flex: 1,
  },
  sessionSubject: {
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.body,
  },
  sessionMeta: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.caption,
    marginTop: 4,
  },
  sessionDuration: {
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.body,
  },
}); 