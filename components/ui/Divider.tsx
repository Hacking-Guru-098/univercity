import React from 'react';
import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { useTheme } from '@/lib/theme';
import Spacing from '@/constants/Spacing';

export type DividerOrientation = 'horizontal' | 'vertical';
export type DividerWeight = 'thin' | 'regular' | 'thick';
export type DividerVariant = 'solid' | 'dashed' | 'dotted';

interface DividerProps {
  orientation?: DividerOrientation;
  weight?: DividerWeight;
  variant?: DividerVariant;
  color?: string;
  length?: number | string;
  spacing?: number;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

const getWeightValue = (weight: DividerWeight): number => {
  switch (weight) {
    case 'thin':
      return 1;
    case 'regular':
      return 2;
    case 'thick':
      return 3;
    default:
      return 1;
  }
};

const Divider: React.FC<DividerProps> = ({
  orientation = 'horizontal',
  weight = 'regular',
  variant = 'solid',
  color,
  length,
  spacing = Spacing.md,
  style,
  testID,
}) => {
  const { colors } = useTheme();
  const dividerColor = color || colors.border;
  const weightValue = getWeightValue(weight);
  
  // Determine border style based on variant
  const borderStyle = variant === 'solid' 
    ? 'solid' 
    : variant === 'dashed' 
      ? 'dashed' 
      : 'dotted';
  
  const dividerStyles = [
    orientation === 'horizontal' 
      ? [
          styles.horizontal,
          {
            borderBottomWidth: weightValue,
            borderBottomColor: dividerColor,
            borderStyle,
            marginVertical: spacing,
            width: length || '100%',
          }
        ]
      : [
          styles.vertical,
          {
            borderRightWidth: weightValue,
            borderRightColor: dividerColor,
            borderStyle,
            marginHorizontal: spacing,
            height: length || '100%',
          }
        ],
    style,
  ];
  
  return <View style={dividerStyles} testID={testID} />;
};

const styles = StyleSheet.create({
  horizontal: {
    alignSelf: 'stretch',
  },
  vertical: {
    alignSelf: 'stretch',
  },
});

export default Divider; 