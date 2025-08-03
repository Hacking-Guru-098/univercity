import React, { useEffect, useState, useCallback, memo } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Dimensions, Image, Platform } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  runOnJS,
} from 'react-native-reanimated';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Typography from '@/constants/Typography';
import { useTheme } from '@/lib/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SIDEBAR_WIDTH = SCREEN_WIDTH * 0.75;

interface SidebarItem {
  id: string;
  title: string;
  icon: React.ReactNode;
  onPress: () => void;
}

interface MenuItemProps {
  item: SidebarItem;
  onItemClick: (onPress: () => void) => void;
  textColor: string;
  borderColor: string;
}

// Extract MenuItem to separate component to avoid render issues
const MenuItem = memo(({ item, onItemClick, textColor, borderColor }: MenuItemProps) => (
  <TouchableOpacity
    key={item.id}
    style={[styles.menuItem, { borderBottomColor: borderColor }]}
    activeOpacity={0.6}
    onPress={() => onItemClick(item.onPress)}>
    {React.isValidElement(item.icon) ? 
      item.icon : 
      <View style={styles.iconPlaceholder} />
    }
    <Text style={[styles.menuItemText, { color: textColor }]}>{item.title}</Text>
  </TouchableOpacity>
));

interface SidebarProps {
  items: SidebarItem[];
  isVisible: boolean;
  onClose: () => void;
  username?: string;
  email?: string;
  role?: string;
  profileImage?: string;
  backgroundColor?: string;
  textColor?: string;
  secondaryTextColor?: string;
}

export default function Sidebar({ 
  items, 
  isVisible, 
  onClose,
  username = "Alex Johnson",
  email = "alex.johnson@email.edu",
  role = "Computer Science • Year 3",
  profileImage = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
  backgroundColor,
  textColor,
  secondaryTextColor,
}: SidebarProps) {
  const { colors } = useTheme();
  const [isMounted, setIsMounted] = useState(false);
  const translateX = useSharedValue(isVisible ? 0 : -SIDEBAR_WIDTH);
  
  const bgColor = backgroundColor || colors.cardBackground;
  const primaryText = textColor || colors.text;
  const secondaryText = secondaryTextColor || colors.textSecondary;
  
  // Memoized function to handle item clicks
  const handleItemClick = useCallback((onItemPress: () => void) => {
    // Close the sidebar first
    onClose();
    
    // Delay the action to allow the sidebar to close
    setTimeout(() => {
      onItemPress();
    }, Platform.OS === 'ios' ? 300 : 500);
  }, [onClose]);

  // Memoized pan gesture
  const gesture = useCallback(
    Gesture.Pan()
      .onUpdate((event) => {
        translateX.value = Math.min(0, Math.max(-SIDEBAR_WIDTH, event.translationX));
      })
      .onEnd((event) => {
        if (event.velocityX < -500 || translateX.value < -SIDEBAR_WIDTH / 2) {
          translateX.value = withSpring(-SIDEBAR_WIDTH, {}, () => {
            runOnJS(onClose)();
          });
        } else {
          translateX.value = withSpring(0);
        }
      }),
    [translateX, onClose]
  );

  const rStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  // Handle visibility changes
  useEffect(() => {
    if (isVisible) {
      setIsMounted(true);
      translateX.value = withSpring(0);
    } else {
      translateX.value = withSpring(-SIDEBAR_WIDTH, {}, () => {
        runOnJS(setIsMounted)(false);
      });
    }
  }, [isVisible, translateX]);

  // Don't render anything if not visible and not mounted
  if (!isVisible && !isMounted) {
    return null;
  }

  return (
    <>
      <TouchableOpacity
        style={[
          styles.overlay, 
          { 
            opacity: isVisible ? 1 : 0,
            pointerEvents: isVisible ? 'auto' : 'none'
          }
        ]}
        activeOpacity={1}
        onPress={onClose}
      />
      <GestureDetector gesture={gesture}>
        <Animated.View style={[styles.container, rStyle, { backgroundColor: bgColor }]}>
          <View style={[styles.header, { borderBottomColor: colors.border }]}>
            <View style={styles.profileSection}>
              <Image
                source={{ uri: profileImage }}
                style={styles.profileImage}
              />
              <View style={styles.profileInfo}>
                <Text style={[styles.profileName, { color: primaryText }]}>{username}</Text>
                <Text style={[styles.profileRole, { color: colors.primary }]}>{role}</Text>
                <Text style={[styles.profileEmail, { color: secondaryText }]}>{email}</Text>
              </View>
            </View>
          </View>
          <View style={styles.content}>
            {items.map((item) => (
              <MenuItem 
                key={item.id}
                item={item}
                onItemClick={handleItemClick}
                textColor={primaryText}
                borderColor={colors.border}
              />
            ))}
          </View>
        </Animated.View>
      </GestureDetector>
    </>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 998,
  },
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: SIDEBAR_WIDTH,
    height: '100%',
    zIndex: 999,
  },
  header: {
    padding: 24,
    borderBottomWidth: 1,
  },
  profileSection: {
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 16,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 16,
  },
  profileInfo: {
    alignItems: 'center',
  },
  profileName: {
    fontFamily: Typography.fontFamily.heading.semiBold,
    fontSize: Typography.fontSize.body,
    marginBottom: 4,
  },
  profileRole: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.caption,
    marginBottom: 4,
  },
  profileEmail: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.caption,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  iconPlaceholder: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginRight: 16,
  },
  menuItemText: {
    marginLeft: 16,
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.body,
  },
});