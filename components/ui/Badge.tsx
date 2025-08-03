import React from 'react';
import { View, StyleSheet, StyleProp, ViewStyle, TouchableOpacity } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useTheme } from '@/lib/theme';
import Text from './Text';
import Spacing from '@/constants/Spacing';

export type BadgeVariant = 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info' | 'default';
export type BadgeSize = 'small' | 'medium' | 'large';

type BadgeProps = {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  outline?: boolean;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  disabled?: boolean;
  testID?: string;
};

const getVariantColors = (variant: BadgeVariant, outline: boolean, colors: any) => {
  const variantMap: Record<BadgeVariant, { background: string; text: string; border: string }> = {
    primary: {
      background: outline ? 'transparent' : colors.primary,
      text: outline ? colors.primary : '#FFFFFF',
      border: colors.primary,
    },
    secondary: {
      background: outline ? 'transparent' : colors.secondary,
      text: outline ? colors.secondary : '#FFFFFF',
      border: colors.secondary,
    },
    success: {
      background: outline ? 'transparent' : colors.success,
      text: outline ? colors.success : '#FFFFFF',
      border: colors.success,
    },
    error: {
      background: outline ? 'transparent' : colors.error,
      text: outline ? colors.error : '#FFFFFF',
      border: colors.error,
    },
    warning: {
      background: outline ? 'transparent' : colors.warning,
      text: outline ? colors.warning : '#FFFFFF',
      border: colors.warning,
    },
    info: {
      background: outline ? 'transparent' : colors.primary,
      text: outline ? colors.primary : '#FFFFFF',
      border: colors.primary,
    },
    default: {
      background: outline ? 'transparent' : colors.lightGray,
      text: outline ? colors.textSecondary : colors.textSecondary,
      border: colors.border,
    },
  };

  return variantMap[variant];
};

const getSizeStyles = (size: BadgeSize) => {
  const sizeMap: Record<BadgeSize, { paddingHorizontal: number; paddingVertical: number, variant: 'tiny' | 'caption' | 'small' }> = {
    small: {
      paddingHorizontal: Spacing.xs,
      paddingVertical: Spacing.tiny,
      variant: 'tiny',
    },
    medium: {
      paddingHorizontal: Spacing.sm,
      paddingVertical: Spacing.xs,
      variant: 'caption',
    },
    large: {
      paddingHorizontal: Spacing.md,
      paddingVertical: Spacing.sm,
      variant: 'small',
    },
  };

  return sizeMap[size];
};

const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'medium',
  outline = false,
  style,
  onPress,
  disabled = false,
  testID,
}) => {
  const { colors } = useTheme();
  const variantColors = getVariantColors(variant, outline, colors);
  const sizeStyles = getSizeStyles(size);
  const isInteractive = !!onPress && !disabled;

  const badgeStyles = [
    styles.badge,
    {
      backgroundColor: variantColors.background,
      borderColor: variantColors.border,
      borderWidth: outline ? 1 : 0,
      paddingHorizontal: sizeStyles.paddingHorizontal,
      paddingVertical: sizeStyles.paddingVertical,
      opacity: disabled ? 0.6 : 1,
    },
    style,
  ];

  const content = (
    <>
      {typeof children === 'string' ? (
        <Text
          variant={sizeStyles.variant}
          weight="medium"
          color={variantColors.text}
          style={styles.text}
        >
          {children}
        </Text>
      ) : (
        children
      )}
    </>
  );

  if (isInteractive) {
    return (
      <TouchableOpacity 
        style={badgeStyles} 
        onPress={onPress}
        disabled={disabled}
        activeOpacity={0.7}
        testID={testID}
      >
        {content}
      </TouchableOpacity>
    );
  }

  return (
    <Animated.View 
      style={badgeStyles} 
      entering={FadeIn.duration(300)}
      testID={testID}
    >
      {content}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  badge: {
    borderRadius: Spacing.borderRadius.full,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    textAlign: 'center',
  },
});

export default Badge; 