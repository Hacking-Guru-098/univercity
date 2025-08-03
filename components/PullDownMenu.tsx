import React, { useCallback } from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  runOnJS,
  Easing,
  withTiming,
} from 'react-native-reanimated';
import Typography from '@/constants/Typography';
import { useTheme } from '@/lib/theme';

interface MenuItem {
  id: string;
  title: string;
  icon: React.ReactNode;
  onPress: () => void;
}

interface PullDownMenuProps {
  items: MenuItem[];
  isVisible: boolean;
  onClose: () => void;
  backgroundColor?: string;
  itemTextColor?: string;
}

export default function PullDownMenu({ 
  items, 
  isVisible, 
  onClose,
  backgroundColor,
  itemTextColor
}: PullDownMenuProps) {
  const { colors } = useTheme();
  const translateY = useSharedValue(isVisible ? 0 : -300);
  const opacity = useSharedValue(isVisible ? 1 : 0);
  const context = useSharedValue({ y: 0 });

  const bgColor = backgroundColor || colors.cardBackground;
  const textColor = itemTextColor || colors.text;

  const closeMenu = useCallback(() => {
    // Animate opacity first for a smoother transition
    opacity.value = withTiming(0, { duration: 200 });
    translateY.value = withSpring(-300, {
      damping: 20,
      stiffness: 200,
    }, () => {
      runOnJS(onClose)();
    });
  }, [onClose]);

  const gesture = Gesture.Pan()
    .onStart(() => {
      context.value = { y: translateY.value };
    })
    .onUpdate((event) => {
      translateY.value = Math.min(0, event.translationY + context.value.y);
      // Update opacity based on position
      const newOpacity = 1 - Math.min(1, Math.abs(translateY.value) / 150);
      opacity.value = newOpacity;
    })
    .onEnd((event) => {
      if (event.velocityY < -500 || translateY.value < -150) {
        runOnJS(closeMenu)();
      } else {
        translateY.value = withSpring(0, { damping: 20 });
        opacity.value = withTiming(1, { duration: 200 });
      }
    });

  const rStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  React.useEffect(() => {
    if (isVisible) {
      opacity.value = withTiming(1, { duration: 300 });
      translateY.value = withSpring(0, { damping: 20 });
    } else {
      opacity.value = withTiming(0, { duration: 200 });
      translateY.value = withSpring(-300, { damping: 20 });
    }
  }, [isVisible]);

  if (!isVisible && opacity.value === 0) {
    return null;
  }

  return (
    <>
      <TouchableOpacity 
        style={[
          styles.backdrop, 
          { 
            opacity: isVisible ? 1 : 0,
            pointerEvents: isVisible ? 'auto' : 'none'
          }
        ]} 
        activeOpacity={1} 
        onPress={closeMenu}
      />
      <GestureDetector gesture={gesture}>
        <Animated.View style={[styles.container, rStyle, { backgroundColor: bgColor }]}>
          <View style={[styles.handle, { backgroundColor: colors.mediumGray }]} />
          <Text style={[styles.menuTitle, { color: textColor }]}>Menu</Text>
          <View style={styles.content}>
            {items.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[styles.menuItem, { borderBottomColor: colors.border }]}
                onPress={() => {
                  item.onPress();
                  closeMenu();
                }}>
                {item.icon}
                <Text style={[styles.menuItemText, { color: textColor }]}>{item.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>
      </GestureDetector>
    </>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.4)',
    zIndex: 999,
  },
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    paddingBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
    zIndex: 1000,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginVertical: 12,
  },
  menuTitle: {
    fontFamily: Typography.fontFamily.heading.medium,
    fontSize: Typography.fontSize.h3,
    textAlign: 'center',
    marginBottom: 16,
  },
  content: {
    paddingHorizontal: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  menuItemText: {
    marginLeft: 16,
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.body,
  },
});