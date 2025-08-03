import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
  StyleProp,
  Animated,
} from 'react-native';
import { useTheme } from '@/lib/theme';
import Spacing from '@/constants/Spacing';
import { useThemeAnimation } from '@/lib/theme';

export type CardVariant = 'filled' | 'outlined' | 'elevated';

interface CardProps {
  children: React.ReactNode;
  variant?: CardVariant;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  disabled?: boolean;
  testID?: string;
}

const Card: React.FC<CardProps> = ({
  children,
  variant = 'filled',
  onPress,
  style,
  contentStyle,
  disabled = false,
  testID,
}) => {
  const { colors } = useTheme();
  const animation = useThemeAnimation();
  
  // Get background color based on variant and theme
  const getBackgroundColor = () => {
    switch (variant) {
      case 'filled':
        return colors.cardBackground;
      case 'outlined':
        return 'transparent';
      case 'elevated':
        return colors.cardBackground;
      default:
        return colors.cardBackground;
    }
  };
  
  // Get border properties based on variant
  const getBorderColor = () => {
    return variant === 'outlined' ? colors.border : 'transparent';
  };
  
  // Get shadow properties based on variant
  const getShadowStyle = (): ViewStyle => {
    if (variant !== 'elevated') return {};
    
    return {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    };
  };
  
  // Animated background color for smooth theme transitions
  const animatedBackgroundColor = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [getBackgroundColor(), getBackgroundColor()],
  });
  
  // Animated border color for smooth theme transitions
  const animatedBorderColor = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [getBorderColor(), getBorderColor()],
  });
  
  // Determine if card should be touchable
  const isInteractive = !!onPress && !disabled;
  
  // Render the card content
  const renderContent = () => (
    <Animated.View
      style={[
        styles.container,
        {
          backgroundColor: animatedBackgroundColor,
          borderColor: animatedBorderColor,
        },
        getShadowStyle(),
        variant === 'outlined' && styles.outlined,
        style,
      ]}
      testID={testID}
    >
      <View style={[styles.content, contentStyle]}>{children}</View>
    </Animated.View>
  );
  
  // If interactive, wrap in TouchableOpacity
  return isInteractive ? (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={disabled}
      style={styles.touchable}
    >
      {renderContent()}
    </TouchableOpacity>
  ) : (
    renderContent()
  );
};

const styles = StyleSheet.create({
  touchable: {
    borderRadius: Spacing.borderRadius.medium,
  },
  container: {
    borderRadius: Spacing.borderRadius.medium,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  outlined: {
    borderWidth: 1,
  },
  content: {
    padding: Spacing.components.card.padding,
  },
});

export default Card; 