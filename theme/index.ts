export const ICON_SIZE = {
  sm: 16,
  md: 20,
  lg: 24,
} as const;

export const ICON_STROKE = 1.75;

export const GLASS = {
  intensity: 40,
  // The app uses dark surfaces, so keep the blur tint dark.
  tint: 'dark' as const,
  backgroundColor: 'rgba(255,255,255,0.18)',
  borderColor: 'rgba(255,255,255,0.35)',
  borderWidth: 1,
  radius: 20,
};
