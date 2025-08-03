import React, { useEffect, useRef, useCallback } from 'react';
import { StyleSheet, View, TouchableOpacity, StyleProp, ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming, withSpring, withDelay, runOnJS, Easing } from 'react-native-reanimated';
import { X, AlertCircle, CheckCircle, Info, AlertTriangle } from 'lucide-react-native';
import { useTheme } from '@/lib/theme';
import Text from './Text';
import Spacing from '@/constants/Spacing';

export type ToastType = 'success' | 'error' | 'info' | 'warning';
export type ToastPosition = 'top' | 'bottom';

interface ToastProps {
  visible: boolean;
  type?: ToastType;
  message: string;
  duration?: number;
  position?: ToastPosition;
  onClose: () => void;
  onAction?: () => void;
  actionLabel?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

const getToastTypeData = (type: ToastType, colors: any) => {
  const typeMap: Record<ToastType, { icon: React.ReactNode; color: string; backgroundColor: string }> = {
    success: {
      icon: <CheckCircle size={20} color={colors.success} />,
      color: colors.success,
      backgroundColor: colors.isDarkMode ? '#1A3427' : '#E6F6EE',
    },
    error: {
      icon: <AlertCircle size={20} color={colors.error} />,
      color: colors.error,
      backgroundColor: colors.isDarkMode ? '#3A1A1A' : '#FEECEC',
    },
    warning: {
      icon: <AlertTriangle size={20} color={colors.warning} />,
      color: colors.warning,
      backgroundColor: colors.isDarkMode ? '#3A2E15' : '#FEF6E6',
    },
    info: {
      icon: <Info size={20} color={colors.primary} />,
      color: colors.primary,
      backgroundColor: colors.isDarkMode ? '#1A2D3A' : '#E6F0F9',
    },
  };

  return typeMap[type];
};

const Toast: React.FC<ToastProps> = ({
  visible,
  type = 'info',
  message,
  duration = 3000,
  position = 'top',
  onClose,
  onAction,
  actionLabel,
  style,
  testID,
}) => {
  const { colors, isDarkMode } = useTheme();
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(position === 'top' ? -100 : 100);
  const timer = useRef<NodeJS.Timeout | null>(null);
  
  const { icon, color, backgroundColor } = getToastTypeData(type, colors);
  
  const startTimer = useCallback(() => {
    if (duration > 0) {
      timer.current = setTimeout(() => {
        closeToast();
      }, duration);
    }
  }, [duration]);
  
  const closeToast = useCallback(() => {
    opacity.value = withTiming(0, { duration: 300 });
    translateY.value = withTiming(
      position === 'top' ? -100 : 100, 
      { duration: 300 },
      (finished) => {
        if (finished) {
          runOnJS(onClose)();
        }
      }
    );
  }, [position, onClose]);
  
  const clearTimer = useCallback(() => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
  }, []);
  
  useEffect(() => {
    if (visible) {
      clearTimer();
      opacity.value = withTiming(1, { duration: 300 });
      translateY.value = withSpring(0, { damping: 15 });
      startTimer();
    } else {
      closeToast();
    }
    
    return () => {
      clearTimer();
    };
  }, [visible, startTimer, clearTimer]);
  
  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [{ translateY: translateY.value }],
    };
  });
  
  const positionStyle = position === 'top' 
    ? styles.topPosition 
    : styles.bottomPosition;
  
  return (
    <Animated.View 
      style={[
        styles.container, 
        positionStyle, 
        { backgroundColor },
        animatedStyle,
        style,
      ]} 
      testID={testID}
    >
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          {icon}
        </View>
        
        <Text style={styles.message} variant="small" weight="medium" color={colors.text}>
          {message}
        </Text>
        
        {actionLabel && onAction && (
          <TouchableOpacity 
            style={styles.actionButton} 
            onPress={() => {
              onAction();
              clearTimer();
            }}
          >
            <Text 
              variant="small" 
              weight="semiBold" 
              color={color} 
              style={styles.actionLabel}
            >
              {actionLabel}
            </Text>
          </TouchableOpacity>
        )}
        
        <TouchableOpacity style={styles.closeButton} onPress={closeToast}>
          <X size={16} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
};

// Create a ToastContainer component to manage multiple toasts
export interface ToastData {
  id: string;
  type?: ToastType;
  message: string;
  duration?: number;
  actionLabel?: string;
  onAction?: () => void;
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: Spacing.md,
    right: Spacing.md,
    borderRadius: Spacing.borderRadius.medium,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    zIndex: 9999,
  },
  topPosition: {
    top: Spacing.lg,
  },
  bottomPosition: {
    bottom: Spacing.lg,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
  },
  iconContainer: {
    marginRight: Spacing.sm,
  },
  message: {
    flex: 1,
  },
  actionButton: {
    marginLeft: Spacing.sm,
    padding: Spacing.xs,
  },
  actionLabel: {
    textTransform: 'uppercase',
  },
  closeButton: {
    marginLeft: Spacing.xs,
    padding: Spacing.tiny,
  },
});

export default Toast; 