import React from 'react';
import { 
  TouchableOpacity, 
  StyleSheet, 
  View, 
  ActivityIndicator, 
  TouchableOpacityProps,
  ViewStyle,
  StyleProp,
  TextStyle,
  Animated,
  Platform,
} from 'react-native';
import { useTheme } from '@/lib/theme';
import Spacing from '@/constants/Spacing';
import Text from './Text';
import { useThemeAnimation } from '@/lib/theme';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'small' | 'medium' | 'large';

interface ButtonProps extends TouchableOpacityProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  title: string;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  textColor?: string;
  backgroundColor?: string;
  borderColor?: string;
  disabled?: boolean;
  disabledStyle?: StyleProp<ViewStyle>;
  disabledTextStyle?: StyleProp<TextStyle>;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'medium',
  title,
  loading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  style,
  textStyle,
  textColor,
  backgroundColor,
  borderColor,
  disabled = false,
  disabledStyle,
  disabledTextStyle,
  onPress,
  ...props
}) => {
  const { colors } = useTheme();
  const animation = useThemeAnimation();
  
  // Determine button styling based on variant
  const getBackgroundColor = () => {
    if (disabled) return colors.lightGray;
    if (backgroundColor) return backgroundColor;
    
    switch (variant) {
      case 'primary':
        return colors.primary;
      case 'secondary':
        return colors.secondary;
      case 'outline':
      case 'ghost':
        return 'transparent';
      default:
        return colors.primary;
    }
  };
  
  const getBorderColor = () => {
    if (disabled) return colors.lightGray;
    if (borderColor) return borderColor;
    
    switch (variant) {
      case 'outline':
        return colors.primary;
      default:
        return 'transparent';
    }
  };
  
  const getTextColor = () => {
    if (disabled) return colors.mediumGray;
    if (textColor) return textColor;
    
    switch (variant) {
      case 'primary':
      case 'secondary':
        return '#FFFFFF';
      case 'outline':
      case 'ghost':
        return colors.primary;
      default:
        return '#FFFFFF';
    }
  };
  
  // Determine padding based on size
  const getPadding = () => {
    switch (size) {
      case 'small':
        return Spacing.xs;
      case 'medium':
        return Spacing.components.button.paddingVertical;
      case 'large':
        return Spacing.md;
      default:
        return Spacing.components.button.paddingVertical;
    }
  };
  
  // Determine text variant based on size
  const getTextVariant = () => {
    switch (size) {
      case 'small':
        return 'small';
      case 'medium':
        return 'body';
      case 'large':
        return 'body';
      default:
        return 'body';
    }
  };
  
  // Handle press with haptic feedback
  const handlePress = (e) => {
    if (!disabled && !loading && onPress) {
      // Add haptic feedback if available
      if (Platform.OS === 'ios' || Platform.OS === 'android') {
        // This would use a haptic feedback library in a real implementation
        // For example: Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
      onPress(e);
    }
  };
  
  // Animated background color for dark/light mode transitions
  const animatedBackgroundColor = variant === 'primary' || variant === 'secondary' 
    ? getBackgroundColor() 
    : animation.interpolate({
        inputRange: [0, 1],
        outputRange: [getBackgroundColor(), getBackgroundColor()]
      });
      
  // Animated border color for dark/light mode transitions
  const animatedBorderColor = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [getBorderColor(), getBorderColor()]
  });
  
  return (
    <Animated.View style={[
      styles.container, 
      { borderColor: animatedBorderColor },
      variant === 'outline' && styles.outlineButton,
      fullWidth && styles.fullWidth,
      disabled && styles.disabledButton,
      disabled && disabledStyle,
      style,
    ]}>
      <TouchableOpacity
        activeOpacity={0.7}
        disabled={disabled || loading}
        onPress={handlePress}
        style={[
          styles.button,
          { 
            backgroundColor: animatedBackgroundColor,
            paddingVertical: getPadding(),
            paddingHorizontal: getPadding() * 2,
          },
          variant === 'ghost' && styles.ghostButton,
          fullWidth && styles.fullWidth,
        ]}
        {...props}
      >
        {loading ? (
          <ActivityIndicator 
            size="small" 
            color={getTextColor()} 
          />
        ) : (
          <View style={styles.content}>
            {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}
            <Text 
              variant={getTextVariant()}
              weight={variant === 'ghost' ? 'regular' : 'medium'}
              color={getTextColor()}
              style={[
                styles.text,
                disabled && styles.disabledText,
                disabled && disabledTextStyle,
                textStyle
              ]}
            >
              {title}
            </Text>
            {rightIcon && <View style={styles.rightIcon}>{rightIcon}</View>}
          </View>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: Spacing.borderRadius.medium,
    borderWidth: 1,
    borderColor: 'transparent',
    overflow: 'hidden',
  },
  button: {
    borderRadius: Spacing.borderRadius.medium,
    justifyContent: 'center',
    alignItems: 'center',
  },
  outlineButton: {
    borderWidth: 1,
  },
  ghostButton: {
    backgroundColor: 'transparent',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    textAlign: 'center',
  },
  leftIcon: {
    marginRight: Spacing.xs,
  },
  rightIcon: {
    marginLeft: Spacing.xs,
  },
  fullWidth: {
    width: '100%',
  },
  disabledButton: {
    opacity: 0.7,
  },
  disabledText: {
    opacity: 0.9,
  },
});

export default Button; 