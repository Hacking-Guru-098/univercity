const baseColors = {
  primary: '#3A6EA5',
  secondary: '#FF8C42',
  accent: '#6EE7B7',
  
  // Alert colors
  success: '#10B981',
  warning: '#FBBF24',
  error: '#EF4444',
};

const Colors = {
  light: {
    ...baseColors,
    // Neutrals for light mode
    white: '#FFFFFF',
    lightGray: '#F5F7FA',
    mediumGray: '#94A3B8',
    darkGray: '#334155',
    background: '#F5F7FA',
    cardBackground: '#FFFFFF',
    text: '#334155',
    textSecondary: '#94A3B8',
    border: '#E2E8F0',
  },
  dark: {
    ...baseColors,
    // Neutrals for dark mode
    white: '#1A1A1A',  // Dark background instead of white
    lightGray: '#2A2A2A',
    mediumGray: '#666666',
    darkGray: '#E2E8F0',
    background: '#121212', // Very dark gray almost black
    cardBackground: '#1E1E1E', // Dark gray for cards
    text: '#F5F7FA', // Light gray for text
    textSecondary: '#94A3B8', // Medium gray for secondary text
    border: '#333333',
  },
};

export default Colors;