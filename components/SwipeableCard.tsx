import React, { useState, useCallback, useRef } from 'react';
import { 
  StyleSheet, 
  Dimensions, 
  View, 
  TouchableOpacity, 
  Platform, 
  AccessibilityInfo,
  Vibration,
} from 'react-native';
import Animated, { 
  useAnimatedStyle, 
  useSharedValue, 
  withSpring, 
  withTiming, 
  runOnJS, 
  useAnimatedReaction,
  interpolate,
  Extrapolate,
  Layout,
  FadeIn,
  FadeOut,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { Check, ChevronRight } from 'lucide-react-native';
import Spacing from '@/constants/Spacing';
import { useTheme } from '@/lib/theme';
import Text from './ui/Text';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.3;
const SWIPE_SUCCESS_DURATION = 150; // ms for haptic feedback

interface SwipeableCardProps {
  title: string;
  subtitle?: string;
  dueDate?: string;
  course?: string;
  progress?: number;
  progressColor?: string;
  backgroundColor?: string;
  textColor?: string;
  secondaryTextColor?: string;
  icon?: React.ReactNode;
  onPress: () => void;
  onComplete?: () => void;
  testID?: string;
}

export default function SwipeableCard({ 
  title, 
  subtitle, 
  dueDate, 
  course, 
  progress, 
  progressColor,
  backgroundColor,
  textColor,
  secondaryTextColor,
  icon,
  onPress,
  onComplete,
  testID,
}: SwipeableCardProps) {
  const { colors, isDarkMode } = useTheme();
  const translateX = useSharedValue(0);
  const cardHeight = useSharedValue('auto');
  const opacity = useSharedValue(1);
  const scale = useSharedValue(1);
  const context = useSharedValue({ x: 0 });
  const [removed, setRemoved] = useState(false);
  const isScreenReaderEnabled = useRef(false);

  // Check if screen reader is enabled
  React.useEffect(() => {
    AccessibilityInfo.isScreenReaderEnabled().then((enabled) => {
      isScreenReaderEnabled.current = enabled;
    });
  }, []);

  const cardBg = backgroundColor || colors.cardBackground;
  const primaryText = textColor || colors.text;
  const secondaryText = secondaryTextColor || colors.textSecondary;
  const accentColor = progressColor || colors.primary;

  // Function to trigger haptic feedback
  const triggerHaptic = useCallback(() => {
    if (Platform.OS === 'ios') {
      // iOS haptic feedback would be implemented here
      // with a library like expo-haptics
    } else {
      // Simple vibration pattern for Android
      Vibration.vibrate(SWIPE_SUCCESS_DURATION);
    }
  }, []);

  const removeCard = useCallback(() => {
    if (onComplete) {
      // Trigger haptic feedback when card is removed
      triggerHaptic();
      onComplete();
    }
    setRemoved(true);
  }, [onComplete, triggerHaptic]);

  // Monitor translateX and trigger removal when card is off-screen
  useAnimatedReaction(
    () => {
      return Math.abs(translateX.value) >= SCREEN_WIDTH;
    },
    (isOffScreen) => {
      if (isOffScreen) {
        // First animate height to 0
        opacity.value = withTiming(0, { duration: 200 });
        cardHeight.value = withTiming(0, { duration: 300 }, () => {
          // Then mark card as removed
          runOnJS(removeCard)();
        });
      }
    }
  );

  // Don't enable gesture if screen reader is active
  const gesture = Gesture.Pan()
    .enabled(!isScreenReaderEnabled.current)
    .onStart(() => {
      context.value = { x: translateX.value };
      // Slightly reduce scale when card is being dragged
      scale.value = withTiming(0.98, { duration: 100 });
    })
    .onUpdate((event) => {
      translateX.value = event.translationX + context.value.x;
    })
    .onEnd(() => {
      if (Math.abs(translateX.value) > SWIPE_THRESHOLD) {
        translateX.value = withSpring(
          translateX.value > 0 ? SCREEN_WIDTH : -SCREEN_WIDTH,
          { damping: 20 }
        );
      } else {
        translateX.value = withSpring(0);
      }
      // Restore scale when gesture ends
      scale.value = withTiming(1, { duration: 200 });
    });

  const cardAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { scale: scale.value }
    ],
    opacity: opacity.value,
    height: cardHeight.value,
    marginVertical: cardHeight.value === 0 ? 0 : Spacing.xs,
    // Subtle shadow based on swipe progress (shadows grow as card is swiped)
    shadowOpacity: interpolate(
      Math.abs(translateX.value),
      [0, SWIPE_THRESHOLD],
      [0.1, 0.2],
      Extrapolate.CLAMP
    ),
  }));

  // Background indicators that show behind the card as it's swiped
  const leftIndicatorStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      translateX.value,
      [0, SWIPE_THRESHOLD],
      [0, 1],
      Extrapolate.CLAMP
    );
    
    return {
      opacity,
      transform: [
        { 
          scale: interpolate(
            translateX.value,
            [0, SWIPE_THRESHOLD],
            [0.8, 1],
            Extrapolate.CLAMP
          )
        }
      ],
    };
  });

  const rightIndicatorStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      translateX.value,
      [-SWIPE_THRESHOLD, 0],
      [1, 0],
      Extrapolate.CLAMP
    );
    
    return {
      opacity,
      transform: [
        { 
          scale: interpolate(
            translateX.value,
            [-SWIPE_THRESHOLD, 0],
            [1, 0.8],
            Extrapolate.CLAMP
          )
        }
      ],
    };
  });

  if (removed) return null;

  return (
    <View style={styles.cardContainer} testID={testID}>
      {/* Complete indicator (right side) */}
      <Animated.View style={[styles.indicator, styles.rightIndicator, leftIndicatorStyle]}>
        <Check size={24} color="#fff" />
      </Animated.View>
      
      {/* Delete indicator (left side) */}
      <Animated.View style={[styles.indicator, styles.leftIndicator, rightIndicatorStyle]}>
        <Check size={24} color="#fff" />
      </Animated.View>
      
      <GestureDetector gesture={gesture}>
        <Animated.View 
          entering={FadeIn.duration(300)}
          exiting={FadeOut.duration(300)}
          layout={Layout.springify()}
          style={[
            styles.card, 
            cardAnimatedStyle, 
            { 
              backgroundColor: cardBg, 
              borderColor: isDarkMode ? 'transparent' : colors.border,
            }
          ]} 
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel={`${title}${subtitle ? `, ${subtitle}` : ''}${progress ? `, ${progress}% complete` : ''}`}
          accessibilityHint="Swipe right to mark as complete, swipe left to delete, or tap to view details"
        >
          <TouchableOpacity 
            style={styles.content} 
            onPress={onPress}
            activeOpacity={0.7}
          >
            <View style={styles.mainContent}>
              {icon && <View style={styles.iconContainer}>{icon}</View>}
              
              <View style={styles.textContainer}>
                <Text 
                  variant="body" 
                  weight="medium" 
                  color={primaryText} 
                  style={styles.title}
                >
                  {title}
                </Text>
                
                {subtitle && (
                  <Text 
                    variant="caption" 
                    weight="regular" 
                    color={secondaryText} 
                    style={styles.subtitle}
                  >
                    {subtitle}
                  </Text>
                )}
              </View>
              
              <ChevronRight size={20} color={secondaryText} />
            </View>
            
            {(dueDate || course) && (
              <View style={styles.metaInfo}>
                {dueDate && (
                  <View style={[styles.tag, { backgroundColor: colors.background }]}>
                    <Text variant="tiny" weight="medium" color={secondaryText}>
                      {dueDate}
                    </Text>
                  </View>
                )}
                
                {course && (
                  <View style={[styles.tag, { backgroundColor: colors.background }]}>
                    <Text variant="tiny" weight="medium" color={secondaryText}>
                      {course}
                    </Text>
                  </View>
                )}
              </View>
            )}
            
            {typeof progress === 'number' && (
              <View style={styles.progressContainer}>
                <View style={[styles.progressBar, { backgroundColor: colors.background }]}>
                  <View 
                    style={[
                      styles.progressFill, 
                      { 
                        width: `${progress}%`,
                        backgroundColor: accentColor 
                      }
                    ]} 
                  />
                </View>
                
                <Text 
                  variant="tiny" 
                  weight="medium" 
                  color={secondaryText} 
                  style={styles.progressText}
                >
                  {progress}%
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </Animated.View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    position: 'relative',
    marginHorizontal: Spacing.md,
  },
  card: {
    borderRadius: Spacing.borderRadius.medium,
    marginVertical: Spacing.xs,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  content: {
    padding: Spacing.md,
  },
  mainContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  iconContainer: {
    marginRight: Spacing.sm,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    marginBottom: 2,
  },
  subtitle: {
    marginBottom: 0,
  },
  metaInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginBottom: Spacing.xs,
    marginTop: 2,
  },
  tag: {
    paddingHorizontal: Spacing.xs,
    paddingVertical: Spacing.tiny,
    borderRadius: Spacing.borderRadius.small,
    marginRight: Spacing.xs,
    marginBottom: Spacing.tiny,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBar: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
    marginRight: Spacing.xs,
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  progressText: {
    width: 35,
    textAlign: 'right',
  },
  indicator: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    top: '50%',
    marginTop: -20,
    zIndex: -1,
  },
  leftIndicator: {
    left: Spacing.md,
    backgroundColor: 'red',
  },
  rightIndicator: {
    right: Spacing.md,
    backgroundColor: 'green',
  },
});