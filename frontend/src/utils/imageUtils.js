/**
 * Generate placeholder images for products
 * Uses a placeholder service to create product images
 */

const PLACEHOLDER_COLORS = {
  hijabs: {
    primary: '9b7d9f', // lavender
    secondary: 'd4a5d4', // light purple
  },
  abayas: {
    primary: '2d2d2d', // dark
    secondary: '001f3f', // navy
  },
  accessories: {
    primary: 'c49fb0', // rose
    secondary: 'ffd700', // gold
  },
};

/**
 * Get a placeholder image URL for a product
 * @param {string} productName - Name of the product
 * @param {string} category - Category of the product
 * @param {number} width - Image width (default: 500)
 * @param {number} height - Image height (default: 500)
 * @returns {string} Placeholder image URL
 */
export const getProductImage = (productName, category = 'hijabs', width = 500, height = 500) => {
  const colors = PLACEHOLDER_COLORS[category] || PLACEHOLDER_COLORS.hijabs;
  const bgColor = colors.primary;
  const textColor = 'ffffff';
  
  // Using placeholder service with category-specific colors
  return `https://via.placeholder.com/${width}x${height}/${bgColor}/${textColor}?text=${encodeURIComponent(productName)}`;
};

/**
 * Generate a gradient background for product cards
 * @param {string} category - Product category
 * @returns {string} Gradient CSS class
 */
export const getCategoryGradient = (category) => {
  const gradients = {
    hijabs: 'from-primary to-secondary',
    abayas: 'from-dark to-blue-900',
    accessories: 'from-rose to-accent',
  };
  return gradients[category] || gradients.hijabs;
};

/**
 * Get a random product image variant
 * @param {string} productName - Name of the product
 * @param {string} category - Category of the product
 * @returns {string} Image URL
 */
export const getRandomProductImage = (productName, category, variant = 1) => {
  const colors = PLACEHOLDER_COLORS[category] || PLACEHOLDER_COLORS.hijabs;
  const bgColor = variant === 2 ? colors.secondary : colors.primary;
  
  return `https://via.placeholder.com/500x500/${bgColor}/ffffff?text=${encodeURIComponent(productName)}`;
};

/**
 * Create an optimized image object with multiple sizes
 * @param {string} productName - Name of the product
 * @param {string} category - Category of the product
 * @returns {object} Image object with different sizes
 */
export const getResponsiveImages = (productName, category) => {
  return {
    thumbnail: getProductImage(productName, category, 200, 200),
    small: getProductImage(productName, category, 300, 300),
    medium: getProductImage(productName, category, 500, 500),
    large: getProductImage(productName, category, 800, 800),
  };
};
