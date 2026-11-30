export const wheelTaxonomy = {
  structure: [
    '5 Spoke',
    '6 Spoke',
    '7 Spoke',
    'Multi-Spoke',
    'Split-Spoke',
    'Mesh',
    'Y-Spoke',
    'V-Spoke',
    'Cross-Spoke',
    'Directional',
    'Turbine',
    'Aero / Disc',
    'Modular',
    'Beadlock',
  ],
  style: [
    'Classic',
    'Sport',
    'Luxury',
    'Motorsport',
    'Stance',
    'Off-Road',
    'Minimalist',
    'Aggressive',
    'Retro',
    'Futuristic',
  ],
  application: [
    'Daily Driving',
    'Street Performance',
    'Track & Racing',
    'Luxury & Executive',
    'SUV & 4x4',
    'Off-Road',
    'Show Car',
    'Classic Restoration',
  ],
  visualFeatures: [
    'Deep Concave',
    'Concave',
    'Flat Face',
    'Convex',
    'Deep Dish',
    'Step Lip',
    'Reverse Lip',
    'Open Face',
    'Closed Face',
    'Directional',
  ],
  construction: ['Monoblock', 'Two-Piece', 'Three-Piece'],
} as const;

export type WheelFilterKey = keyof typeof wheelTaxonomy;
export type WheelFilters = Record<WheelFilterKey, string>;

export const emptyWheelFilters: WheelFilters = {
  structure: '',
  style: '',
  application: '',
  visualFeatures: '',
  construction: '',
};
