import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Modal, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Book, Calendar, Clock, Settings, Menu, FileText, Users, Building2, ChevronDown, Bell, X, Moon, Sun, LogOut, LucideIcon } from 'lucide-react-native';
import { router } from 'expo-router';
import SwipeableCard from '@/components/SwipeableCard';
import PullDownMenu from '@/components/PullDownMenu';
import Sidebar from '@/components/Sidebar';
import Colors from '@/constants/Colors';
import Typography from '@/constants/Typography';
import { useAuth } from '@/lib/auth';
import { useTheme, ThemeType } from '@/lib/theme';
import { useFocusEffect } from '@react-navigation/native';

// Define types for our data
type QuickAccessItem = {
  id: string;
  title: string;
  description: string;
  iconComponent: LucideIcon;
  onPress: () => void;
};

type SettingsState = {
  darkMode: boolean;
  notifications: boolean;
  soundEffects: boolean;
  language: string;
};

// Define quickAccessItems here, but pass colors in when used in the component
const quickAccessItemsData: QuickAccessItem[] = [
  {
    id: '1',
    title: 'Past Papers',
    description: 'Access previous exam papers',
    iconComponent: FileText,
    onPress: () => router.push('/past-papers'),
  },
  {
    id: '2',
    title: 'Study Groups',
    description: 'Join or create study groups',
    iconComponent: Users,
    onPress: () => router.push('/study-groups'),
  },
  {
    id: '3',
    title: 'Campus Map',
    description: 'Navigate campus facilities',
    iconComponent: Building2,
    onPress: () => router.push('/campus-map'),
  },
];

export default function HomeScreen() {
  const { theme, isDarkMode, toggleTheme, colors } = useTheme();
  const { logout, user, userProfile } = useAuth();
  
  const [isPullDownMenuOpen, setIsPullDownMenuOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isNotificationsModalVisible, setIsNotificationsModalVisible] = useState(false);
  const [isCalendarModalVisible, setIsCalendarModalVisible] = useState(false);
  const [isStudyTimerModalVisible, setIsStudyTimerModalVisible] = useState(false);
  const [isCoursesModalVisible, setIsCoursesModalVisible] = useState(false);
  const [isSettingsModalVisible, setIsSettingsModalVisible] = useState(false);
  
  const [settings, setSettings] = useState<SettingsState>({
    darkMode: isDarkMode,
    notifications: true,
    soundEffects: true,
    language: 'English'
  });

  const [notificationsList, setNotificationsList] = useState([
    { id: '1', title: 'Assignment Due', message: 'Physics Lab Report due tomorrow', time: '2 hours ago', read: false },
    { id: '2', title: 'Grade Posted', message: 'New grade posted for Mathematics', time: '1 day ago', read: true },
    { id: '3', title: 'Reminder', message: 'Study group meeting at 5 PM', time: '3 days ago', read: false },
  ]);

  const [calendarEvents, setCalendarEvents] = useState([
    { id: '1', title: 'Physics Midterm', date: 'Tomorrow', time: '10:00 AM', location: 'Science Building, Room 101' },
    { id: '2', title: 'Study Group Meeting', date: 'Friday, March 17', time: '5:00 PM', location: 'Library, Study Room 3' },
    { id: '3', title: 'Computer Science Project Due', date: 'Monday, March 20', time: '11:59 PM', location: 'Online Submission' },
  ]);

  const [studyTimerActive, setStudyTimerActive] = useState(false);
  const [studyTime, setStudyTime] = useState(25 * 60); // 25 minutes in seconds
  const [breakTime, setBreakTime] = useState(5 * 60); // 5 minutes in seconds
  const [currentTimer, setCurrentTimer] = useState(25 * 60);
  const [isBreak, setIsBreak] = useState(false);
  const [timerInterval, setTimerInterval] = useState<NodeJS.Timeout | null>(null);

  const [myCourses] = useState([
    { id: '1', code: 'CS101', title: 'Introduction to Computer Science', instructor: 'Dr. Smith', grade: 'A-', progress: 85 },
    { id: '2', code: 'MATH201', title: 'Advanced Calculus', instructor: 'Prof. Johnson', grade: 'B+', progress: 72 },
    { id: '3', code: 'PHYS150', title: 'General Physics', instructor: 'Dr. Williams', grade: 'A', progress: 92 },
    { id: '4', code: 'ENG102', title: 'Academic Writing', instructor: 'Prof. Davis', grade: 'B', progress: 68 },
  ]);

  // Map quickAccessItems with proper colors
  const quickAccessItems = quickAccessItemsData.map(item => {
    const Icon = item.iconComponent;
    return {
      ...item,
      icon: <Icon size={24} color={colors.primary} />
    };
  });

  // Define menu items with proper colors
  const menuItems = [
    {
      id: '1',
      title: 'Notifications',
      icon: <Bell size={24} color={colors.primary} />,
      onPress: () => setIsNotificationsModalVisible(true),
    },
    {
      id: '2',
      title: 'Calendar',
      icon: <Calendar size={24} color={colors.primary} />,
      onPress: () => setIsCalendarModalVisible(true),
    },
    {
      id: '3',
      title: 'Study Timer',
      icon: <Clock size={24} color={colors.primary} />,
      onPress: () => setIsStudyTimerModalVisible(true),
    },
    {
      id: '4',
      title: 'My Courses',
      icon: <Book size={24} color={colors.primary} />,
      onPress: () => setIsCoursesModalVisible(true),
    },
    {
      id: '5',
      title: 'Settings',
      icon: <Settings size={24} color={colors.primary} />,
      onPress: () => setIsSettingsModalVisible(true),
    },
  ];

  // Modal handlers
  const openCoursesModal = useCallback(() => {
    setIsSidebarOpen(false);
    setTimeout(() => {
      setIsCoursesModalVisible(true);
    }, 600);
  }, []);

  const closeCoursesModal = useCallback(() => {
    setIsCoursesModalVisible(false);
  }, []);

  const openSettingsModal = useCallback(() => {
    setIsSidebarOpen(false);
    setTimeout(() => {
      setIsSettingsModalVisible(true);
    }, 600);
  }, []);

  const closeSettingsModal = useCallback(() => {
    setIsSettingsModalVisible(false);
  }, []);

  const handleLogout = useCallback(() => {
    setIsSidebarOpen(false);
    setTimeout(() => {
      Alert.alert(
        "Logout",
        "Are you sure you want to logout?",
        [
          {
            text: "Cancel",
            style: "cancel"
          },
          { 
            text: "Logout", 
            onPress: async () => {
              try {
                await logout();
                // The auth state listener will handle navigation
              } catch (error) {
                Alert.alert("Error", "Failed to logout. Please try again.");
              }
            }
          }
        ]
      );
    }, 600);
  }, [logout]);

  // Reset modals when screen loses focus
  useFocusEffect(
    useCallback(() => {
      return () => {
        // Clean up any open modals when navigating away
        setIsCoursesModalVisible(false);
        setIsCalendarModalVisible(false);
        setIsNotificationsModalVisible(false);
        setIsStudyTimerModalVisible(false);
        setIsSettingsModalVisible(false);
      };
    }, [])
  );

  // Update the sidebarItems
  const sidebarItems = [
    {
      id: '1',
      title: 'My Courses',
      icon: <Book size={24} color={colors.text} />,
      onPress: openCoursesModal,
    },
    {
      id: '2',
      title: 'Settings',
      icon: <Settings size={24} color={colors.text} />,
      onPress: openSettingsModal,
    },
    {
      id: '3',
      title: 'Logout',
      icon: <LogOut size={24} color={colors.error} />,
      onPress: handleLogout,
    },
  ];

  // Sidebar management
  const openSidebar = useCallback(() => {
    setIsSidebarOpen(true);
  }, []);

  const closeSidebar = useCallback(() => {
    setIsSidebarOpen(false);
  }, []);

  // Helper functions for timer
  const startTimer = () => {
    setStudyTimerActive(true);
    const interval = setInterval(() => {
      setCurrentTimer(prev => {
        if (prev <= 1) {
          if (timerInterval) clearInterval(timerInterval);
          const nextIsBreak = !isBreak;
          setIsBreak(nextIsBreak);
          setCurrentTimer(nextIsBreak ? breakTime : studyTime);
          Alert.alert(
            nextIsBreak ? 'Break Time!' : 'Study Time!',
            nextIsBreak ? 'Take a short break!' : 'Time to focus!'
          );
          return nextIsBreak ? breakTime : studyTime;
        }
        return prev - 1;
      });
    }, 1000);
    setTimerInterval(interval);
  };

  const pauseTimer = () => {
    if (timerInterval) {
      clearInterval(timerInterval);
      setTimerInterval(null);
    }
    setStudyTimerActive(false);
  };

  const resetTimer = () => {
    pauseTimer();
    setCurrentTimer(isBreak ? breakTime : studyTime);
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Mark notification as read
  const markAsRead = (id: string): void => {
    setNotificationsList(prev => 
      prev.map(notification => 
        notification.id === id 
          ? { ...notification, read: true } 
          : notification
      )
    );
  };

  // Update settings when theme changes
  useEffect(() => {
    setSettings(prev => ({
      ...prev,
      darkMode: isDarkMode
    }));
  }, [isDarkMode]);

  // Toggle setting with theme support
  const toggleSetting = (key: keyof SettingsState): void => {
    if (key === 'darkMode') {
      toggleTheme();
    } else {
      setSettings(prevSettings => ({
        ...prevSettings,
        [key]: !prevSettings[key]
      }));
    }
  };

  // Get user data from auth
  const username = userProfile?.displayName || 'Alex Johnson';
  const userEmail = user?.email || 'alex.johnson@university.edu';
  const userRole = userProfile?.role || 'Computer Science • Year 3';
  const userImage = userProfile?.photoURL || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&h=256&q=80';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.cardBackground }]}>
        <View style={styles.profileSection}>
          <TouchableOpacity 
            onPress={openSidebar}
            activeOpacity={0.7}
          >
            <Menu size={24} color={colors.text} />
          </TouchableOpacity>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' }}
            style={styles.profileImage}
          />
          <View>
            <Text style={[styles.greeting, { color: colors.textSecondary }]}>Good morning,</Text>
            <Text style={[styles.name, { color: colors.text }]}>Alex Johnson</Text>
          </View>
        </View>
        <TouchableOpacity 
          style={[styles.pullDownButton, { backgroundColor: colors.lightGray }]}
          onPress={() => setIsPullDownMenuOpen(true)}
        >
          <ChevronDown size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Quick Access</Text>
        {quickAccessItems.map((item) => (
          <SwipeableCard
            key={item.id}
            title={item.title}
            subtitle={item.description}
            icon={item.icon}
            onPress={item.onPress}
          />
        ))}

        <View style={styles.calendarSection}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Upcoming Events</Text>
          <TouchableOpacity style={[styles.eventCard, { backgroundColor: colors.cardBackground }]}>
            <Calendar size={24} color={colors.primary} />
            <View style={styles.eventInfo}>
              <Text style={[styles.eventTitle, { color: colors.text }]}>Physics Midterm</Text>
              <Text style={[styles.eventTime, { color: colors.textSecondary }]}>Tomorrow, 10:00 AM</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.announcements}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Announcements</Text>
          <TouchableOpacity style={[styles.announcementCard, { backgroundColor: colors.cardBackground }]}>
            <Text style={[styles.announcementTitle, { color: colors.text }]}>Campus Maintenance Notice</Text>
            <Text style={[styles.announcementText, { color: colors.textSecondary }]}>
              Library will be closed for maintenance on Saturday, March 15th.
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Notifications Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isNotificationsModalVisible}
        onRequestClose={() => setIsNotificationsModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.cardBackground }]}>
            <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>Notifications</Text>
              <TouchableOpacity 
                style={[styles.modalCloseButton, { backgroundColor: colors.lightGray }]}
                onPress={() => setIsNotificationsModalVisible(false)}
              >
                <X size={24} color={colors.text} />
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.modalBody}>
              {notificationsList.length === 0 ? (
                <Text style={[styles.emptyMessage, { color: colors.textSecondary }]}>No notifications</Text>
              ) : (
                notificationsList.map(notification => (
                  <TouchableOpacity 
                    key={notification.id} 
                    style={[
                      styles.notificationItem,
                      { borderBottomColor: colors.border },
                      !notification.read && { backgroundColor: 'rgba(58, 110, 165, 0.05)' }
                    ]}
                    onPress={() => {
                      markAsRead(notification.id);
                      Alert.alert(notification.title, notification.message);
                    }}
                  >
                    <View style={styles.notificationContent}>
                      <Text style={[styles.notificationTitle, { color: colors.text }]}>{notification.title}</Text>
                      <Text style={[styles.notificationMessage, { color: colors.textSecondary }]}>{notification.message}</Text>
                      <Text style={[styles.notificationTime, { color: colors.textSecondary }]}>{notification.time}</Text>
                    </View>
                    {!notification.read && <View style={[styles.unreadIndicator, { backgroundColor: colors.primary }]} />}
                  </TouchableOpacity>
                ))
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Calendar Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isCalendarModalVisible}
        onRequestClose={() => setIsCalendarModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.cardBackground }]}>
            <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>Calendar</Text>
              <TouchableOpacity 
                style={[styles.modalCloseButton, { backgroundColor: colors.lightGray }]}
                onPress={() => setIsCalendarModalVisible(false)}
              >
                <X size={24} color={colors.text} />
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.modalBody}>
              {calendarEvents.map(event => (
                <View key={event.id} style={[styles.calendarEventItem, { backgroundColor: colors.cardBackground }]}>
                  <View style={styles.calendarEventHeader}>
                    <Calendar size={24} color={colors.primary} />
                    <Text style={[styles.calendarEventDate, { color: colors.primary }]}>{event.date}</Text>
                  </View>
                  <View style={styles.calendarEventDetails}>
                    <Text style={[styles.eventTitle, { color: colors.text }]}>{event.title}</Text>
                    <View style={styles.calendarEventMeta}>
                      <Text style={[styles.calendarEventTime, { color: colors.textSecondary }]}>{event.time}</Text>
                      <Text style={[styles.calendarEventLocation, { color: colors.textSecondary }]}>{event.location}</Text>
                    </View>
                  </View>
                </View>
              ))}
            </ScrollView>
            <TouchableOpacity 
              style={[styles.addButton, { backgroundColor: colors.primary }]}
              onPress={() => {
                Alert.alert("Add Event", "This feature is coming soon!");
              }}
            >
              <Text style={[styles.addButtonText, { color: "#FFFFFF" }]}>Add Event</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Study Timer Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isStudyTimerModalVisible}
        onRequestClose={() => {
          pauseTimer();
          setIsStudyTimerModalVisible(false);
        }}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.cardBackground }]}>
            <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>
                {isBreak ? 'Break Timer' : 'Study Timer'}
              </Text>
              <TouchableOpacity 
                style={[styles.modalCloseButton, { backgroundColor: colors.lightGray }]}
                onPress={() => {
                  pauseTimer();
                  setIsStudyTimerModalVisible(false);
                }}
              >
                <X size={24} color={colors.text} />
              </TouchableOpacity>
            </View>
            <View style={[styles.timerContainer, { padding: 24 }]}>
              <View style={[styles.timerCircle, { backgroundColor: colors.primary }]}>
                <Text style={[styles.timerText, { color: "#FFFFFF" }]}>{formatTime(currentTimer)}</Text>
                <Text style={[styles.timerMode, { color: "#FFFFFF" }]}>{isBreak ? 'Break' : 'Focus'}</Text>
              </View>
              <View style={styles.timerControls}>
                {!studyTimerActive ? (
                  <TouchableOpacity 
                    style={[styles.timerButton, { backgroundColor: colors.primary }]}
                    onPress={startTimer}
                  >
                    <Text style={[styles.timerButtonText, { color: "#FFFFFF" }]}>Start</Text>
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity 
                    style={[styles.timerButton, { backgroundColor: colors.primary }]}
                    onPress={pauseTimer}
                  >
                    <Text style={[styles.timerButtonText, { color: "#FFFFFF" }]}>Pause</Text>
                  </TouchableOpacity>
                )}
                <TouchableOpacity 
                  style={[styles.timerButton, { backgroundColor: colors.lightGray }]}
                  onPress={resetTimer}
                >
                  <Text style={[styles.resetButtonText, { color: colors.text }]}>Reset</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.timerSettings}>
                <View style={styles.timerSetting}>
                  <Text style={[styles.timerSettingLabel, { color: colors.text }]}>Study Time</Text>
                  <View style={styles.timerInputContainer}>
                    <TouchableOpacity 
                      style={[styles.timerInputButton, { backgroundColor: colors.lightGray }]}
                      onPress={() => {
                        if (studyTime > 5 * 60) {
                          const newTime = studyTime - 5 * 60;
                          setStudyTime(newTime);
                          if (!isBreak) setCurrentTimer(newTime);
                        }
                      }}
                    >
                      <Text style={[styles.timerInputButtonText, { color: colors.text }]}>-</Text>
                    </TouchableOpacity>
                    <Text style={[styles.timerInputValue, { color: colors.text }]}>{Math.floor(studyTime / 60)} min</Text>
                    <TouchableOpacity 
                      style={[styles.timerInputButton, { backgroundColor: colors.lightGray }]}
                      onPress={() => {
                        const newTime = studyTime + 5 * 60;
                        setStudyTime(newTime);
                        if (!isBreak) setCurrentTimer(newTime);
                      }}
                    >
                      <Text style={[styles.timerInputButtonText, { color: colors.text }]}>+</Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={styles.timerSetting}>
                  <Text style={[styles.timerSettingLabel, { color: colors.text }]}>Break Time</Text>
                  <View style={styles.timerInputContainer}>
                    <TouchableOpacity 
                      style={[styles.timerInputButton, { backgroundColor: colors.lightGray }]}
                      onPress={() => {
                        if (breakTime > 60) {
                          const newTime = breakTime - 60;
                          setBreakTime(newTime);
                          if (isBreak) setCurrentTimer(newTime);
                        }
                      }}
                    >
                      <Text style={[styles.timerInputButtonText, { color: colors.text }]}>-</Text>
                    </TouchableOpacity>
                    <Text style={[styles.timerInputValue, { color: colors.text }]}>{Math.floor(breakTime / 60)} min</Text>
                    <TouchableOpacity 
                      style={[styles.timerInputButton, { backgroundColor: colors.lightGray }]}
                      onPress={() => {
                        const newTime = breakTime + 60;
                        setBreakTime(newTime);
                        if (isBreak) setCurrentTimer(newTime);
                      }}
                    >
                      <Text style={[styles.timerInputButtonText, { color: colors.text }]}>+</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
      </Modal>

      {/* My Courses Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isCoursesModalVisible}
        onRequestClose={closeCoursesModal}
        statusBarTranslucent={true}
        hardwareAccelerated={true}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.cardBackground }]}>
            <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>My Courses</Text>
              <TouchableOpacity 
                style={[styles.modalCloseButton, { backgroundColor: colors.lightGray }]}
                onPress={closeCoursesModal}
                activeOpacity={0.6}
              >
                <X size={24} color={colors.text} />
              </TouchableOpacity>
            </View>
            <ScrollView 
              style={styles.modalBody}
              contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12 }}
              showsVerticalScrollIndicator={false}
            >
              {myCourses.map(course => (
                <TouchableOpacity 
                  key={course.id} 
                  style={[styles.courseItem, { backgroundColor: colors.cardBackground }]}
                  onPress={() => {
                    // First close the modal, then show the alert after a small delay
                    closeCoursesModal();
                    setTimeout(() => {
                      Alert.alert(
                        `${course.code}: ${course.title}`,
                        `Instructor: ${course.instructor}\nCurrent Grade: ${course.grade}`
                      );
                    }, 500);
                  }}
                  activeOpacity={0.7}
                >
                  <View style={styles.courseHeader}>
                    <View style={[styles.courseCodeContainer, { backgroundColor: colors.primary }]}>
                      <Text style={[styles.courseCode, { color: "#FFFFFF" }]}>{course.code}</Text>
                    </View>
                    <Text style={[styles.courseGrade, { color: colors.primary }]}>{course.grade}</Text>
                  </View>
                  <Text style={[styles.courseTitle, { color: colors.text }]}>{course.title}</Text>
                  <Text style={[styles.courseInstructor, { color: colors.textSecondary }]}>Instructor: {course.instructor}</Text>
                  <View style={[styles.progressContainer, { backgroundColor: colors.lightGray }]}>
                    <View style={[styles.progressBar, { width: `${course.progress}%`, backgroundColor: colors.primary }]} />
                    <Text style={[styles.progressText, { color: colors.text }]}>{course.progress}% Complete</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
            <TouchableOpacity 
              style={[styles.addButton, { backgroundColor: colors.primary }]}
              onPress={() => {
                closeCoursesModal();
                setTimeout(() => {
                  Alert.alert("Coming Soon", "Course registration will be available in the next update.");
                }, 400);
              }}
              activeOpacity={0.7}
            >
              <Text style={[styles.addButtonText, { color: "#FFFFFF" }]}>Register New Course</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Settings Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isSettingsModalVisible}
        onRequestClose={closeSettingsModal}
        statusBarTranslucent={true}
        hardwareAccelerated={true}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.cardBackground }]}>
            <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>Settings</Text>
              <TouchableOpacity 
                style={[styles.modalCloseButton, { backgroundColor: colors.lightGray }]}
                onPress={closeSettingsModal}
                activeOpacity={0.6}
              >
                <X size={24} color={colors.text} />
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.modalBody}>
              <TouchableOpacity 
                style={[styles.settingItem, { borderBottomColor: colors.border }]}
                onPress={() => toggleSetting('darkMode')}
              >
                <View style={styles.settingInfo}>
                  {settings.darkMode ? 
                    <Moon size={24} color={colors.primary} /> : 
                    <Sun size={24} color={colors.primary} />
                  }
                  <Text style={[styles.settingText, { color: colors.text }]}>Dark Mode</Text>
                </View>
                <View style={[
                  styles.settingToggle,
                  { backgroundColor: colors.lightGray },
                  settings.darkMode && styles.settingToggleActive
                ]}>
                  <View style={[
                    styles.settingToggleKnob,
                    settings.darkMode && styles.settingToggleKnobActive
                  ]} />
                </View>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.settingItem, { borderBottomColor: colors.border }]}
                onPress={() => toggleSetting('notifications')}
              >
                <View style={styles.settingInfo}>
                  <Bell size={24} color={colors.primary} />
                  <Text style={[styles.settingText, { color: colors.text }]}>Notifications</Text>
                </View>
                <View style={[
                  styles.settingToggle,
                  { backgroundColor: colors.lightGray },
                  settings.notifications && styles.settingToggleActive
                ]}>
                  <View style={[
                    styles.settingToggleKnob,
                    settings.notifications && styles.settingToggleKnobActive
                  ]} />
                </View>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.settingItem, { borderBottomColor: colors.border }]}
                onPress={() => toggleSetting('soundEffects')}
              >
                <View style={styles.settingInfo}>
                  <Bell size={24} color={colors.primary} />
                  <Text style={[styles.settingText, { color: colors.text }]}>Sound Effects</Text>
                </View>
                <View style={[
                  styles.settingToggle,
                  { backgroundColor: colors.lightGray },
                  settings.soundEffects && styles.settingToggleActive
                ]}>
                  <View style={[
                    styles.settingToggleKnob,
                    settings.soundEffects && styles.settingToggleKnobActive
                  ]} />
                </View>
              </TouchableOpacity>
              
              <View style={[styles.settingItem, { borderBottomColor: colors.border }]}>
                <View style={styles.settingInfo}>
                  <Settings size={24} color={colors.primary} />
                  <Text style={[styles.settingText, { color: colors.text }]}>Language</Text>
                </View>
                <Text style={[styles.settingValue, { color: colors.textSecondary }]}>{settings.language}</Text>
              </View>
              
              <TouchableOpacity 
                style={[styles.settingActionButton, { borderBottomColor: colors.border }]}
                onPress={() => {
                  Alert.alert(
                    "Rate this App",
                    "Would you like to rate Campus Connect in the app store?",
                    [
                      { text: "Not Now" },
                      { text: "Rate", onPress: () => Alert.alert("Thank you!", "Your feedback helps us improve.") }
                    ]
                  );
                }}
              >
                <Text style={[styles.settingActionText, { color: colors.primary }]}>Rate this App</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.settingActionButton, { borderBottomColor: colors.border }]}
                onPress={() => {
                  Alert.alert(
                    "About",
                    "Campus Connect\nVersion 1.0.0\n\nDeveloped by AI Team"
                  );
                }}
              >
                <Text style={[styles.settingActionText, { color: colors.primary }]}>About</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>

      <PullDownMenu
        items={menuItems}
        isVisible={isPullDownMenuOpen}
        onClose={() => setIsPullDownMenuOpen(false)}
      />

      <Sidebar
        items={sidebarItems}
        isVisible={isSidebarOpen}
        onClose={closeSidebar}
        username={username}
        email={userEmail}
        role={userRole}
        profileImage={userImage}
        backgroundColor={colors.cardBackground}
        textColor={colors.text}
        secondaryTextColor={colors.textSecondary}
      />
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
    borderBottomColor: '#E2E8F0',
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginHorizontal: 12,
  },
  greeting: {
    fontSize: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  pullDownButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 12,
  },
  calendarSection: {
    marginTop: 16,
  },
  eventCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
  },
  eventInfo: {
    marginLeft: 12,
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  eventTime: {
    fontSize: 14,
    marginTop: 4,
  },
  announcements: {
    marginTop: 16,
    marginBottom: 24,
  },
  announcementCard: {
    padding: 16,
    borderRadius: 8,
  },
  announcementTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  announcementText: {
    fontSize: 14,
    lineHeight: 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    maxHeight: '80%',
    borderRadius: 12,
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalCloseButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBody: {
    padding: 16,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingText: {
    fontSize: 16,
    marginLeft: 12,
  },
  settingValue: {
    fontSize: 16,
  },
  settingToggle: {
    width: 50,
    height: 30,
    borderRadius: 15,
    padding: 2,
  },
  settingToggleActive: {
    backgroundColor: "#3A6EA5", // Primary color
  },
  settingToggleKnob: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#FFFFFF',
  },
  settingToggleKnobActive: {
    transform: [{ translateX: 20 }],
  },
  settingActionButton: {
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  settingActionText: {
    fontSize: 16,
  },
  notificationItem: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: 1,
    alignItems: 'center',
  },
  unreadNotification: {
    backgroundColor: 'rgba(0, 122, 255, 0.05)',
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.body,
    marginBottom: 4,
  },
  notificationMessage: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.caption,
    marginBottom: 4,
  },
  notificationTime: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.caption,
  },
  unreadIndicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginLeft: 8,
  },
  emptyMessage: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.body,
    textAlign: 'center',
    marginTop: 24,
  },
  timerContainer: {
    alignItems: 'center',
  },
  timerCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  timerText: {
    fontFamily: Typography.fontFamily.heading.semiBold,
    fontSize: 40,
  },
  timerMode: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.body,
    marginTop: 8,
  },
  timerControls: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    marginBottom: 24,
  },
  timerButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginHorizontal: 8,
  },
  timerButtonText: {
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.body,
  },
  resetButton: {},
  resetButtonText: {
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.body,
  },
  timerSettings: {
    width: '100%',
  },
  timerSetting: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  timerSettingLabel: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.body,
  },
  timerInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timerInputButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timerInputButtonText: {
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.body,
  },
  timerInputValue: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.body,
    paddingHorizontal: 12,
    minWidth: 60,
    textAlign: 'center',
  },
  courseItem: {
    borderRadius: 12,
    marginBottom: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  courseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  courseCodeContainer: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  courseCode: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.caption,
  },
  courseGrade: {
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.body,
  },
  courseTitle: {
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.body,
    marginBottom: 4,
  },
  courseInstructor: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.caption,
    marginBottom: 12,
  },
  progressContainer: {
    height: 24,
    borderRadius: 12,
    marginTop: 8,
    overflow: 'hidden',
    position: 'relative',
  },
  progressBar: {
    height: '100%',
    borderRadius: 12,
    position: 'absolute',
    left: 0,
    top: 0,
  },
  progressText: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.caption,
    textAlign: 'center',
    lineHeight: 24,
    zIndex: 1,
  },
  addButton: {
    padding: 12,
    borderRadius: 8,
    margin: 16,
    alignItems: 'center',
  },
  addButtonText: {
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.body,
  },
  // Calendar event styles
  calendarEventItem: {
    marginBottom: 16,
    borderRadius: 8,
    padding: 16,
  },
  calendarEventHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  calendarEventDate: {
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  calendarEventDetails: {
    marginLeft: 32,
  },
  calendarEventMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  calendarEventTime: {
    fontSize: 14,
    marginRight: 8,
  },
  calendarEventLocation: {
    fontSize: 14,
  },
});