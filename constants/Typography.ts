const Typography = {
  fontFamily: {
    // Headings
    heading: {
      regular: 'InterRegular',
      medium: 'InterMedium',
      semiBold: 'InterSemiBold',
      bold: 'InterBold',
    },
    // Body text
    body: {
      regular: 'InterRegular',
      medium: 'InterMedium',
      semiBold: 'InterSemiBold',
      bold: 'InterBold',
    },
  },
  fontSize: {
    tiny: 10,
    caption: 12,
    small: 14,
    body: 16,
    h4: 18,
    h3: 20,
    h2: 24,
    h1: 28,
    display: 34,
  },
  lineHeight: {
    tight: 1.2, // For headings
    normal: 1.5, // For body text
    loose: 1.8, // For readable paragraphs
  },
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
  },
  fontWeight: {
    regular: '400',
    medium: '500',
    semiBold: '600',
    bold: '700',
  },
};

// Helper functions for text styling
export const textStyle = (
  size: keyof typeof Typography.fontSize,
  family: 'heading' | 'body' = 'body',
  weight: keyof typeof Typography.fontFamily.body = 'regular',
  lineHeightType: keyof typeof Typography.lineHeight = 'normal',
) => {
  return {
    fontFamily: Typography.fontFamily[family][weight],
    fontSize: Typography.fontSize[size],
    lineHeight: Typography.fontSize[size] * Typography.lineHeight[lineHeightType],
  };
};

export default Typography;