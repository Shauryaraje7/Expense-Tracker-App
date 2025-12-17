export const Colors = {
    // Base background
    background: '#0F172A', // Deep slate/navy

    // Surfaces (Cards, Modals)
    surface: '#1E293B',
    surfaceLight: '#334155',

    // Primary Accents
    primary: '#6366F1', // Indigo 500
    primaryDark: '#4F46E5', // Indigo 600
    primaryLight: '#818CF8', // Indigo 400

    // Secondary Accents
    secondary: '#14B8A6', // Teal 500
    accent: '#F43F5E', // Rose 500 (for notifications or hot actions)

    // Text
    textPrimary: '#F8FAFC', // Slate 50
    textSecondary: '#94A3B8', // Slate 400
    textTertiary: '#64748B', // Slate 500

    // Functional
    success: '#10B981', // Emerald 500
    warning: '#F59E0B', // Amber 500
    error: '#EF4444', // Red 500

    // Basic
    white: '#FFFFFF',
    black: '#000000',
    transparent: 'transparent',

    // Gradients (Start/End pairs)
    gradients: {
        primary: ['#6366F1', '#4F46E5'] as const, // Indigo gradient
        surface: ['#1E293B', '#0F172A'] as const, // Dark surface gradient
        card: ['#334155', '#1E293B'] as const, // Card gradient
    },

    // Overlays
    overlay: 'rgba(15, 23, 42, 0.8)',
};
