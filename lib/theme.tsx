import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { useColorScheme, Appearance, AppState, AppStateStatus, Animated, Platform } from 'react-native';
import Colors from '@/constants/Colors';

// Define theme types
export type ThemeType = 'light' | 'dark' | 'system';

// Define theme context value type
interface ThemeContextType {
  theme: ThemeType;
  isDarkMode: boolean;
  toggleTheme: () => void;
  setTheme: (theme: ThemeType) => void;
  colors: typeof Colors.light | typeof Colors.dark;
  currentDisplayTheme: 'light' | 'dark';
}

// Create the context with a default value
const ThemeContext = createContext<ThemeContextType>({
  theme: 'system',
  isDarkMode: false,
  toggleTheme: () => {},
  setTheme: () => {},
  colors: Colors.light,
  currentDisplayTheme: 'light',
});

// Create a provider component
export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Use device color scheme as initial value
  const deviceColorScheme = useColorScheme() || 'light';
  const [theme, setThemeState] = useState<ThemeType>('system');
  const [currentDisplayTheme, setCurrentDisplayTheme] = useState<'light' | 'dark'>(deviceColorScheme === 'dark' ? 'dark' : 'light');
  const [isInitialized, setIsInitialized] = useState(true);
  
  // Monitor app state changes to update theme if device settings change
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState: AppStateStatus) => {
      if (nextAppState === 'active' && theme === 'system') {
        const newColorScheme = Appearance.getColorScheme() || 'light';
        setCurrentDisplayTheme(newColorScheme === 'dark' ? 'dark' : 'light');
      }
    });

    // Monitor for device theme changes
    const colorSchemeChangeListener = Appearance.addChangeListener(({ colorScheme }) => {
      if (theme === 'system' && colorScheme) {
        setCurrentDisplayTheme(colorScheme === 'dark' ? 'dark' : 'light');
      }
    });

    return () => {
      subscription.remove();
      colorSchemeChangeListener.remove();
    };
  }, [theme, isInitialized]);

  // Update current display theme whenever theme or device color scheme changes
  useEffect(() => {
    if (theme === 'system') {
      setCurrentDisplayTheme(deviceColorScheme === 'dark' ? 'dark' : 'light');
    } else {
      setCurrentDisplayTheme(theme as 'light' | 'dark');
    }
  }, [theme, deviceColorScheme, isInitialized]);

  // Set theme with proper state management
  const setTheme = (newTheme: ThemeType) => {
    setThemeState(newTheme);
  };

  // Toggle between light and dark themes, preserving system preference
  const toggleTheme = () => {
    if (theme === 'system') {
      setTheme(currentDisplayTheme === 'dark' ? 'light' : 'dark');
    } else {
      setTheme(theme === 'light' ? 'dark' : 'light');
    }
  };

  // Determine if current theme is dark
  const isDarkMode = currentDisplayTheme === 'dark';
  
  // Get the correct colors based on the theme
  const colors = isDarkMode ? Colors.dark : Colors.light;

  // Value to be provided to consumers
  const contextValue: ThemeContextType = {
    theme,
    isDarkMode,
    toggleTheme,
    setTheme,
    colors,
    currentDisplayTheme,
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook to use the theme context
export const useTheme = () => useContext(ThemeContext);

// Custom hook to create animated transitions for theme changes
export const useThemeAnimation = (initialValue = 0, duration = 300) => {
  const { isDarkMode } = useTheme();
  const animation = useRef(new Animated.Value(initialValue)).current;
  
  useEffect(() => {
    Animated.timing(animation, {
      toValue: isDarkMode ? 1 : 0,
      duration,
      useNativeDriver: false,
    }).start();
  }, [isDarkMode, animation, duration]);
  
  return animation;
};

// Custom hook to create animated color transitions for theme changes
export const useAnimatedColor = (lightColor: string, darkColor: string, duration = 300) => {
  const animation = useThemeAnimation(0, duration);
  
  return animation.interpolate({
    inputRange: [0, 1],
    outputRange: [lightColor, darkColor],
  });
};

// Export the provider and hook
export default ThemeContext; 