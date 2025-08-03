import React from 'react';
import { Text as RNText, TextProps as RNTextProps, StyleSheet } from 'react-native';
import Typography, { textStyle } from '@/constants/Typography';
import { useTheme } from '@/lib/theme';

export type TextVariant = 
  | 'display' 
  | 'h1' 
  | 'h2' 
  | 'h3' 
  | 'h4' 
  | 'body'
  | 'small'
  | 'caption'
  | 'tiny';

export type TextWeight = 'regular' | 'medium' | 'semiBold' | 'bold';

interface TextProps extends RNTextProps {
  variant?: TextVariant;
  weight?: TextWeight;
  color?: string;
  centered?: boolean;
  italic?: boolean;
  lineHeight?: 'tight' | 'normal' | 'loose';
  family?: 'heading' | 'body';
}

export const Text: React.FC<TextProps> = ({
  variant = 'body',
  weight = 'regular',
  color,
  centered = false,
  italic = false,
  lineHeight = 'normal',
  family = variant === 'body' || variant === 'small' || variant === 'caption' || variant === 'tiny' ? 'body' : 'heading',
  style,
  children,
  ...props
}) => {
  const { colors } = useTheme();
  
  // Default color based on theme if not specified
  const textColor = color || colors.text;

  return (
    <RNText
      style={[
        textStyle(variant, family, weight, lineHeight),
        {
          color: textColor,
          textAlign: centered ? 'center' : undefined,
          fontStyle: italic ? 'italic' : 'normal',
        },
        style,
      ]}
      {...props}
    >
      {children}
    </RNText>
  );
};

export default Text; 