import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Modal, Animated, Dimensions, Alert, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Settings, CreditCard as Edit2, BookOpen, Award, Clock, LogOut, User, Bell, Moon, HelpCircle, Lock, ChevronRight, Check, X } from 'lucide-react-native';
import { router } from 'expo-router';
import { useTheme } from '@/lib/theme';
import { useAuth } from '@/lib/auth';
import Typography from '@/constants/Typography';

const stats = [
  { id: 1, title: 'Courses', value: '6', icon: BookOpen },
  { id: 2, title: 'Credits', value: '18', icon: Award },
  { id: 3, title: 'Study Hours', value: '124', icon: Clock },
];

// Menu items for slide menu
const menuItems = [
  { id: 1, title: 'Personal Information', route: null },
  { id: 2, title: 'Academic Records', route: null },
  { id: 3, title: 'Course Registration', route: null },
  { id: 4, title: 'Payment History', route: null },
  { id: 5, title: 'Student Resources', route: null },
];

const { width } = Dimensions.get('window');

export default function ProfileScreen() {
  const { colors, isDarkMode, toggleTheme } = useTheme();
  const { logout, user, userProfile } = useAuth();
  
  // Settings menu options with dynamic colors
  const settingsOptions = [
    { id: 1, title: 'Edit Profile', icon: User, color: colors.primary },
    { id: 2, title: 'Notifications', icon: Bell, color: colors.secondary },
    { id: 3, title: 'Dark Mode', icon: Moon, color: isDarkMode ? colors.accent : '#6B7280' },
    { id: 4, title: 'Privacy & Security', icon: Lock, color: colors.success },
    { id: 5, title: 'Help & Support', icon: HelpCircle, color: '#8B5CF6' },
    { id: 6, title: 'Logout', icon: LogOut, color: colors.error },
  ];

  // User profile state - use data from auth if available
  const [profileData, setProfileData] = useState({
    name: userProfile?.displayName || 'Alex Johnson',
    role: userProfile?.role || 'Computer Science • Year 3',
    email: user?.email || 'alex.johnson@university.edu',
    image: userProfile?.photoURL || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&h=256&q=80'
  });
  
  // Update profile data when user data changes
  useEffect(() => {
    if (user && userProfile) {
      setProfileData({
        name: userProfile.displayName || profileData.name,
        role: userProfile.role || profileData.role,
        email: user.email || profileData.email,
        image: userProfile.photoURL || profileData.image
      });
    }
  }, [user, userProfile]);
  
  // Edit profile state
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [editedName, setEditedName] = useState(profileData.name);
  const [editedRole, setEditedRole] = useState(profileData.role);
  const [editedEmail, setEditedEmail] = useState(profileData.email);
  
  // Menu and settings state
  const [isSettingsVisible, setIsSettingsVisible] = useState(false);
  const [isMenuVisible, setIsMenuVisible] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  
  // Animation state
  const slideAnim = useRef(new Animated.Value(-width)).current;
  const settingsDropdownAnim = useRef(new Animated.Value(0)).current;
  
  // Settings dropdown visibility with animation
  useEffect(() => {
    if (isSettingsVisible) {
      Animated.timing(settingsDropdownAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(settingsDropdownAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [isSettingsVisible]);

  // Toggle settings dropdown
  const toggleSettings = () => {
    setIsSettingsVisible(!isSettingsVisible);
  };

  // Handle clicking outside the settings dropdown to close it
  const handleOutsideClick = () => {
    if (isSettingsVisible) {
      setIsSettingsVisible(false);
    }
  };

  // Save profile changes
  const saveProfileChanges = () => {
    setProfileData({
      ...profileData,
      name: editedName,
      role: editedRole,
      email: editedEmail
    });
    setIsEditModalVisible(false);
    Alert.alert("Success", "Profile updated successfully!");
  };

  // Handle settings option press
  const handleSettingsOption = (option) => {
    setIsSettingsVisible(false);
    
    switch (option.title) {
      case 'Edit Profile':
        setEditedName(profileData.name);
        setEditedRole(profileData.role);
        setEditedEmail(profileData.email);
        setIsEditModalVisible(true);
        break;
      case 'Notifications':
        setNotificationsEnabled(!notificationsEnabled);
        Alert.alert(
          "Notifications", 
          notificationsEnabled ? "Notifications disabled" : "Notifications enabled"
        );
        break;
      case 'Dark Mode':
        toggleTheme();
        break;
      case 'Privacy & Security':
        Alert.alert(
          "Privacy & Security",
          "Manage your privacy settings and security preferences.",
          [
            { text: "OK" }
          ]
        );
        break;
      case 'Help & Support':
        Alert.alert(
          "Help & Support",
          "Contact support or view help documentation.",
          [
            { text: "Contact Support", onPress: () => Alert.alert("Support", "Support ticket created!") },
            { text: "View Help", onPress: () => Alert.alert("Help", "Viewing help documentation") },
            { text: "Cancel", style: "cancel" }
          ]
        );
        break;
      case 'Logout':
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
        break;
      default:
        Alert.alert("Settings", `${option.title} selected`);
    }
  };

  // Toggle slide menu
  const toggleMenu = () => {
    if (isMenuVisible) {
      // Close menu
      Animated.timing(slideAnim, {
        toValue: -width,
        duration: 300,
        useNativeDriver: true,
      }).start(() => setIsMenuVisible(false));
    } else {
      // Open menu
      setIsMenuVisible(true);
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  };

  // Handle menu item press
  const handleMenuItem = (item) => {
    toggleMenu();
    Alert.alert("Menu", `${item.title} selected`);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <TouchableOpacity 
        activeOpacity={0.7} 
        style={[styles.hamburgerButton, { backgroundColor: colors.cardBackground }]} 
        onPress={toggleMenu}
      >
        <View style={styles.hamburgerIcon}>
          <View style={[styles.hamburgerLine, { backgroundColor: colors.text }]} />
          <View style={[styles.hamburgerLine, { backgroundColor: colors.text }]} />
          <View style={[styles.hamburgerLine, { backgroundColor: colors.text }]} />
        </View>
      </TouchableOpacity>

      {/* Settings Button */}
      <TouchableOpacity 
        activeOpacity={0.7} 
        style={[styles.settingsButton, { backgroundColor: colors.cardBackground }]} 
        onPress={toggleSettings}
      >
        <Settings size={20} color={colors.text} />
      </TouchableOpacity>

      {/* Settings Dropdown */}
      {isSettingsVisible && (
        <Animated.View 
          style={[
            styles.settingsDropdown, 
            { 
              opacity: settingsDropdownAnim,
              transform: [{ translateY: settingsDropdownAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [-20, 0]
              })}],
              backgroundColor: colors.cardBackground,
              borderColor: colors.border
            }
          ]}
        >
          {settingsOptions.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={styles.settingsOption}
              onPress={() => handleSettingsOption(option)}
            >
              <View style={styles.settingsOptionIcon}>
                <option.icon size={20} color={option.color} />
              </View>
              <Text style={[styles.settingsOptionText, { color: colors.text }]}>{option.title}</Text>
              {option.title === 'Notifications' && (
                <View style={styles.toggleContainer}>
                  {notificationsEnabled ? 
                    <View style={[styles.toggleCircle, { backgroundColor: colors.success }]}>
                      <Check size={16} color="#fff" />
                    </View> :
                    <View style={[styles.toggleCircle, { backgroundColor: colors.mediumGray }]}>
                      <X size={16} color="#fff" />
                    </View>
                  }
                </View>
              )}
              {option.title === 'Dark Mode' && (
                <View style={styles.toggleContainer}>
                  {isDarkMode ? 
                    <View style={[styles.toggleCircle, { backgroundColor: colors.success }]}>
                      <Check size={16} color="#fff" />
                    </View> :
                    <View style={[styles.toggleCircle, { backgroundColor: colors.mediumGray }]}>
                      <X size={16} color="#fff" />
                    </View>
                  }
                </View>
              )}
              {(option.title !== 'Notifications' && option.title !== 'Dark Mode') && (
                <ChevronRight size={20} color={colors.mediumGray} />
              )}
            </TouchableOpacity>
          ))}
        </Animated.View>
      )}
      
      {/* Profile Content */}
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.profileHeader, { backgroundColor: colors.cardBackground }]}>
          <Image source={{ uri: profileData.image }} style={styles.profileImage} />
          <View style={styles.profileInfo}>
            <Text style={[styles.name, { color: colors.text }]}>{profileData.name}</Text>
            <Text style={[styles.role, { color: colors.textSecondary }]}>{profileData.role}</Text>
            <Text style={[styles.email, { color: colors.textSecondary }]}>{profileData.email}</Text>
          </View>
          <TouchableOpacity 
            style={[styles.editButton, { backgroundColor: colors.primary }]} 
            onPress={() => handleSettingsOption({ title: 'Edit Profile' })}
          >
            <Edit2 size={16} color="#ffffff" />
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={[styles.statsContainer, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
          {stats.map((stat) => (
            <View key={stat.id} style={styles.stat}>
              <View style={[styles.statIconContainer, { backgroundColor: colors.lightGray }]}>
                <stat.icon size={20} color={colors.primary} />
              </View>
              <Text style={[styles.statValue, { color: colors.text }]}>{stat.value}</Text>
              <Text style={[styles.statTitle, { color: colors.textSecondary }]}>{stat.title}</Text>
            </View>
          ))}
        </View>

        {/* Additional Content can be added here */}
        <View style={[styles.sectionContainer, { backgroundColor: colors.cardBackground }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>My Courses</Text>
          <View style={[styles.courseItem, { borderBottomColor: colors.border }]}>
            <Text style={[styles.courseTitle, { color: colors.text }]}>CS301: Advanced Algorithms</Text>
            <Text style={[styles.courseGrade, { color: colors.primary }]}>A-</Text>
          </View>
          <View style={[styles.courseItem, { borderBottomColor: colors.border }]}>
            <Text style={[styles.courseTitle, { color: colors.text }]}>CS315: Database Management</Text>
            <Text style={[styles.courseGrade, { color: colors.primary }]}>B+</Text>
          </View>
          <View style={[styles.courseItem, { borderBottomColor: colors.border }]}>
            <Text style={[styles.courseTitle, { color: colors.text }]}>CS350: Operating Systems</Text>
            <Text style={[styles.courseGrade, { color: colors.primary }]}>A</Text>
          </View>
        </View>

        <View style={[styles.sectionContainer, { backgroundColor: colors.cardBackground }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Activities</Text>
          <View style={[styles.activityItem, { borderBottomColor: colors.border }]}>
            <Text style={[styles.activityTitle, { color: colors.text }]}>Assignment Submitted</Text>
            <Text style={[styles.activitySubtitle, { color: colors.textSecondary }]}>CS301 - Algorithm Analysis</Text>
            <Text style={[styles.activityTime, { color: colors.textSecondary }]}>Today, 2:30 PM</Text>
          </View>
          <View style={[styles.activityItem, { borderBottomColor: colors.border }]}>
            <Text style={[styles.activityTitle, { color: colors.text }]}>Quiz Completed</Text>
            <Text style={[styles.activitySubtitle, { color: colors.textSecondary }]}>CS315 - Database Design</Text>
            <Text style={[styles.activityTime, { color: colors.textSecondary }]}>Yesterday, 11:15 AM</Text>
          </View>
        </View>
      </ScrollView>

      {/* Slide Menu */}
      {isMenuVisible && (
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={toggleMenu}
        />
      )}
      
      <Animated.View
        style={[
          styles.slideMenu,
          {
            transform: [{ translateX: slideAnim }],
            backgroundColor: colors.cardBackground
          }
        ]}
      >
        <View style={[styles.slideMenuHeader, { borderBottomColor: colors.border }]}>
          <Image source={{ uri: profileData.image }} style={styles.slideMenuImage} />
          <Text style={[styles.slideMenuName, { color: colors.text }]}>{profileData.name}</Text>
          <Text style={[styles.slideMenuEmail, { color: colors.textSecondary }]}>{profileData.email}</Text>
        </View>
        
        <ScrollView style={styles.slideMenuContent}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.slideMenuItem, { borderBottomColor: colors.border }]}
              onPress={() => handleMenuItem(item)}
            >
              <Text style={[styles.slideMenuItemText, { color: colors.text }]}>{item.title}</Text>
              <ChevronRight size={20} color={colors.mediumGray} />
            </TouchableOpacity>
          ))}
        </ScrollView>
      </Animated.View>

      {/* Edit Profile Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isEditModalVisible}
        onRequestClose={() => setIsEditModalVisible(false)}
      >
        <View style={styles.centeredView}>
          <View style={[styles.modalView, { backgroundColor: colors.cardBackground }]}>
            <Text style={[styles.modalTitle, { color: colors.text }]}>Edit Profile</Text>
            
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: colors.textSecondary }]}>Name</Text>
              <TextInput
                style={[styles.textInput, { color: colors.text, backgroundColor: colors.lightGray, borderColor: colors.border }]}
                value={editedName}
                onChangeText={setEditedName}
                placeholder="Enter your name"
                placeholderTextColor={colors.textSecondary}
              />
            </View>
            
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: colors.textSecondary }]}>Role/Program</Text>
              <TextInput
                style={[styles.textInput, { color: colors.text, backgroundColor: colors.lightGray, borderColor: colors.border }]}
                value={editedRole}
                onChangeText={setEditedRole}
                placeholder="Enter your role/program"
                placeholderTextColor={colors.textSecondary}
              />
            </View>
            
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: colors.textSecondary }]}>Email</Text>
              <TextInput
                style={[styles.textInput, { color: colors.text, backgroundColor: colors.lightGray, borderColor: colors.border }]}
                value={editedEmail}
                onChangeText={setEditedEmail}
                placeholder="Enter your email"
                placeholderTextColor={colors.textSecondary}
                keyboardType="email-address"
              />
            </View>
            
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton, { backgroundColor: colors.lightGray }]}
                onPress={() => setIsEditModalVisible(false)}
              >
                <Text style={[styles.modalButtonText, { color: colors.text }]}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.modalButton, styles.saveButton, { backgroundColor: colors.primary }]}
                onPress={saveProfileChanges}
              >
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Background overlay for settings dropdown */}
      {isSettingsVisible && (
        <TouchableOpacity
          style={styles.settingsOverlay}
          activeOpacity={1}
          onPress={handleOutsideClick}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  hamburgerButton: {
    position: 'absolute',
    top: 16,
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  hamburgerIcon: {
    width: 24,
    height: 24,
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  hamburgerLine: {
    width: '100%',
    height: 2,
    borderRadius: 1,
  },
  settingsButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingsDropdown: {
    position: 'absolute',
    top: 70,
    right: 16,
    borderRadius: 12,
    width: 250,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    zIndex: 100,
  },
  settingsOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
  },
  settingsOptionIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingsOptionText: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.body,
    flex: 1,
  },
  toggleContainer: {
    width: 40,
    height: 24,
    borderRadius: 12,
    padding: 2,
  },
  toggleCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: 24,
  },
  profileHeader: {
    position: 'relative',
    marginBottom: 16,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  profileInfo: {
    flex: 1,
    marginLeft: 16,
  },
  name: {
    fontFamily: Typography.fontFamily.heading.bold,
    fontSize: Typography.fontSize.h2,
    marginBottom: 4,
  },
  role: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.body,
    marginBottom: 24,
  },
  email: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.caption,
  },
  editButton: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    padding: 8,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingHorizontal: 16,
  },
  stat: {
    alignItems: 'center',
  },
  statIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontFamily: Typography.fontFamily.heading.bold,
    fontSize: 24,
    marginVertical: 8,
  },
  statTitle: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.caption,
  },
  sectionContainer: {
    padding: 16,
    marginTop: 8,
  },
  sectionTitle: {
    fontFamily: Typography.fontFamily.heading.medium,
    fontSize: Typography.fontSize.h3,
    marginBottom: 16,
  },
  courseItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
  },
  courseTitle: {
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.body,
  },
  courseGrade: {
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.body,
  },
  activityItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
  },
  activityTitle: {
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.body,
  },
  activitySubtitle: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.caption,
  },
  activityTime: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.caption,
  },
  overlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 99,
  },
  slideMenu: {
    position: 'absolute',
    width: '80%',
    height: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 5, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  slideMenuHeader: {
    padding: 24,
    alignItems: 'center',
  },
  slideMenuImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 12,
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  slideMenuName: {
    fontFamily: Typography.fontFamily.heading.semiBold,
    fontSize: Typography.fontSize.h3,
    marginBottom: 4,
  },
  slideMenuEmail: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.caption,
  },
  slideMenuContent: {
    padding: 16,
  },
  slideMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  slideMenuItemText: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.body,
    flex: 1,
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalView: {
    borderRadius: 12,
    width: '90%',
    maxWidth: 400,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  modalTitle: {
    fontFamily: Typography.fontFamily.heading.semiBold,
    fontSize: Typography.fontSize.h3,
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.caption,
    marginBottom: 4,
  },
  textInput: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.body,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalButton: {
    padding: 12,
    borderRadius: 8,
  },
  cancelButton: {
  },
  saveButton: {
  },
  saveButtonText: {
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.body,
    color: '#FFFFFF',
  },
  settingsOverlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 98,
  },
  modalButtonText: {
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.body,
  },
});