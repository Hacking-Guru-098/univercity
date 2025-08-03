import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, ViewStyle, StyleProp } from 'react-native';
import { useTheme } from '@/lib/theme';
import Spacing from '@/constants/Spacing';

type SkeletonVariant = 'text' | 'circle' | 'rectangle' | 'card';
type SkeletonSize = 'small' | 'medium' | 'large' | 'full';

interface SkeletonProps {
  variant?: SkeletonVariant;
  size?: SkeletonSize;
  width?: number | string;
  height?: number | string;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
  animated?: boolean;
  animationDuration?: number;
}

const Skeleton: React.FC<SkeletonProps> = ({
  variant = 'rectangle',
  size = 'medium',
  width,
  height,
  borderRadius,
  style,
  animated = true,
  animationDuration = 1500,
}) => {
  const { colors, isDarkMode } = useTheme();
  const opacity = useRef(new Animated.Value(0.5)).current;

  // Animation loop
  useEffect(() => {
    if (animated) {
      const loop = Animated.loop(
        Animated.sequence([
          Animated.timing(opacity, {
            toValue: 0.8,
            duration: animationDuration / 2,
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 0.5,
            duration: animationDuration / 2,
            useNativeDriver: true,
          }),
        ])
      );
      loop.start();
      
      return () => {
        loop.stop();
      };
    }
  }, [animated, opacity, animationDuration]);

  // Get dimensions based on variant and size
  const getDimensions = (): { width: number | string; height: number | string; borderRadius?: number } => {
    // Use custom dimensions if provided
    if (width !== undefined && height !== undefined) {
      return { 
        width, 
        height, 
        borderRadius: borderRadius || getDefaultBorderRadius() 
      };
    }

    // Default dimensions based on variant and size
    switch (variant) {
      case 'text':
        return {
          width: getTextWidth(),
          height: getTextHeight(),
          borderRadius: Spacing.borderRadius.small,
        };
      case 'circle':
        return {
          width: getCircleSize(),
          height: getCircleSize(),
          borderRadius: 999, // Effectively makes it a circle
        };
      case 'card':
        return {
          width: '100%',
          height: getCardHeight(),
          borderRadius: Spacing.borderRadius.medium,
        };
      case 'rectangle':
      default:
        return {
          width: getRectangleWidth(),
          height: getRectangleHeight(),
          borderRadius: Spacing.borderRadius.small,
        };
    }
  };

  // Helper methods for dimensions
  const getTextWidth = (): string | number => {
    switch (size) {
      case 'small':
        return '30%';
      case 'medium':
        return '50%';
      case 'large':
        return '70%';
      case 'full':
        return '100%';
      default:
        return '50%';
    }
  };

  const getTextHeight = (): number => {
    switch (size) {
      case 'small':
        return 12;
      case 'medium':
        return 16;
      case 'large':
        return 20;
      case 'full':
        return 24;
      default:
        return 16;
    }
  };

  const getCircleSize = (): number => {
    switch (size) {
      case 'small':
        return 24;
      case 'medium':
        return 40;
      case 'large':
        return 60;
      case 'full':
        return 80;
      default:
        return 40;
    }
  };

  const getRectangleWidth = (): string => {
    switch (size) {
      case 'small':
        return '30%';
      case 'medium':
        return '50%';
      case 'large':
        return '70%';
      case 'full':
        return '100%';
      default:
        return '50%';
    }
  };

  const getRectangleHeight = (): number => {
    switch (size) {
      case 'small':
        return 40;
      case 'medium':
        return 80;
      case 'large':
        return 120;
      case 'full':
        return 160;
      default:
        return 80;
    }
  };

  const getCardHeight = (): number => {
    switch (size) {
      case 'small':
        return 80;
      case 'medium':
        return 120;
      case 'large':
        return 180;
      case 'full':
        return 240;
      default:
        return 120;
    }
  };

  const getDefaultBorderRadius = (): number => {
    switch (variant) {
      case 'text':
        return Spacing.borderRadius.small;
      case 'circle':
        return 999;
      case 'card':
        return Spacing.borderRadius.medium;
      case 'rectangle':
      default:
        return Spacing.borderRadius.small;
    }
  };

  const dimensions = getDimensions();

  return (
    <Animated.View
      style={[
        styles.skeleton,
        {
          width: dimensions.width,
          height: dimensions.height,
          borderRadius: dimensions.borderRadius,
          backgroundColor: isDarkMode ? colors.darkGray : colors.lightGray,
          opacity,
        },
        style,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  skeleton: {
    overflow: 'hidden',
  },
});

export default Skeleton;

// Convenience components
export const TextSkeleton: React.FC<Omit<SkeletonProps, 'variant'>> = (props) => (
  <Skeleton variant="text" {...props} />
);

export const CircleSkeleton: React.FC<Omit<SkeletonProps, 'variant'>> = (props) => (
  <Skeleton variant="circle" {...props} />
);

export const RectangleSkeleton: React.FC<Omit<SkeletonProps, 'variant'>> = (props) => (
  <Skeleton variant="rectangle" {...props} />
);

export const CardSkeleton: React.FC<Omit<SkeletonProps, 'variant'>> = (props) => (
  <Skeleton variant="card" {...props} />
); 