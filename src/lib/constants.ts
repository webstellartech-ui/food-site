// Parallax layer speed multipliers
export const PARALLAX_LAYERS = {
  background: 0.5,      // Marble texture, slowest
  mainContent: 1.0,     // Food plates, text (base speed)
  midground: 1.3,       // Utensils, small bowls
  foregroundLarge: 1.7, // Large vegetables, ingredients
  foregroundSmall: 2.2  // Scattered spices, herbs (fastest)
} as const;

export type ParallaxLayer = keyof typeof PARALLAX_LAYERS;

// Animation timing constants
export const TIMING = {
  entry: {
    mainPlates: 1.0,
    textBlocks: 0.8,
    largeIngredients: 1.0,
    smallSpices: 1.2
  },
  exit: {
    mainPlates: 0.6,
    textBlocks: 0.4,
    largeIngredients: 0.6,
    smallSpices: 0.7
  },
  stagger: {
    grouped: 0.1,        // 100ms between grouped items
    menuPlates: 0.15,    // 150ms cascade
    textLines: 0.05      // 50ms quick succession
  },
  transition: {
    overlap: 0.3,        // Overlap between sections
    total: 0.8          // Total transition time
  }
} as const;

// Easing curves
export const EASING = {
  entryBounce: [0.34, 1.56, 0.64, 1] as const,  // Slight bounce effect
  exitAccelerate: [0.4, 0, 1, 1] as const,       // Accelerate out
  smooth: [0.4, 0, 0.2, 1] as const              // Standard smooth
};

// Rotation rules by ingredient type
export const ROTATION_RULES = {
  round: { min: 60, max: 120 },      // Onions, lemons, tomatoes
  elongated: { min: 45, max: 90 },   // Chopsticks, forks, vegetables
  flat: { min: 0, max: 15 },         // Plates, bowls
  particles: { min: 15, max: 45 }    // Peppercorns, seeds
} as const;

// Direction vectors for entry/exit animations
export const DIRECTIONS = {
  'top-left': { x: -150, y: -150 },
  'top-right': { x: 150, y: -150 },
  'bottom-left': { x: -150, y: 150 },
  'bottom-right': { x: 150, y: 150 },
  'left': { x: -150, y: 0 },
  'right': { x: 150, y: 0 },
  'top': { x: 0, y: -150 },
  'bottom': { x: 0, y: 150 }
} as const;

export type Direction = keyof typeof DIRECTIONS;

// Colors
export const COLORS = {
  primary: '#FF5722',      // Orange CTA buttons
  text: '#2C2C2C',         // Dark gray for text
  textLight: '#666666',    // Light gray
  background: '#F5F5F5',   // Light off-white
  white: '#FFFFFF',        // Pure white for cards/plates
  accent: '#4CAF50',       // Green for herbs/vegetables
  marble: '#FAFAFA'        // Marble background
} as const;

// Breakpoints
export const BREAKPOINTS = {
  mobile: 640,
  tablet: 1024,
  desktop: 1280
} as const;
