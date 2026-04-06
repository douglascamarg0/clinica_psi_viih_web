export const lightTheme = {
    colors: {
        primary: '#A7C7E7',
        secondary: '#4DB6AC',
        accent: '#F8B8C5',
        background: '#F5F7FA',
        white: '#FFFFFF',
        text: '#333333',
        gray: '#666666',
        success: '#E8F5E9',
        border: '#E0E0E0',
        light: '#F5F7FA',
        card: '#FFFFFF',
        input: '#FFFFFF',
    },
    fonts: { body: "'Poppins', sans-serif" },
    radius: '12px',
    shadow: '0 8px 25px rgba(0, 0, 0, 0.08)',
    isDark: false,
};

export const darkTheme = {
    colors: {
        primary: '#93B9E0', // Lighter blue for better contrast on dark bg
        secondary: '#5FCFC0', // Lighter teal for visibility
        accent: '#FFCAD4', // Lighter pink for contrast
        background: '#0F172A', // Very dark blue-gray
        white: '#1E293B', // Dark card background
        text: '#F1F5F9', // Very light gray, almost white
        gray: '#CBD5E1', // Much lighter gray for better readability
        success: '#10B981', // Bright green for success states
        border: '#334155', // Medium gray for borders
        light: '#1E293B', // Dark secondary background
        card: '#1E293B', // Card background
        input: '#334155', // Input background with good contrast
    },
    fonts: { body: "'Poppins', sans-serif" },
    radius: '12px',
    shadow: '0 8px 25px rgba(0, 0, 0, 0.4)',
    isDark: true,
};

export const theme = lightTheme; // Default export for backwards compatibility if needed temporarily