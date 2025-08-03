/**
 * Consistent spacing system for the application
 */
const Spacing = {
  // Sizing scale
  tiny: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  
  // Screen padding
  screenPadding: {
    horizontal: 16,
    vertical: 16,
  },
  
  // Border radius
  borderRadius: {
    none: 0,
    small: 4,
    medium: 8,
    large: 12,
    xl: 16,
    xxl: 24,
    full: 9999, // Very large value for fully rounded elements
  },
  
  // Shadows
  shadow: {
    small: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
    },
    medium: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 4,
      elevation: 3,
    },
    large: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
      elevation: 5,
    },
  },
  
  // Layout 
  layout: {
    contentMaxWidth: 1200, // Maximum width of content on large screens
    containerPadding: 16,   // Standard container padding
    columnGap: 16,         // Gap between columns in grid layouts
    rowGap: 16,            // Gap between rows in grid layouts
  },
  
  // Component specific spacing
  components: {
    card: {
      padding: 16,
      gap: 12,
      borderRadius: 12,
    },
    button: {
      paddingVertical: 12,
      paddingHorizontal: 16,
      gap: 8,
    },
    input: {
      height: 48,
      padding: 12,
      borderRadius: 8,
    },
    modal: {
      padding: 24,
      borderRadius: 16,
    },
  },
};

export default Spacing; 