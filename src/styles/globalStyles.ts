import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');

  * { 
    margin: 0; 
    padding: 0; 
    box-sizing: border-box; 
  }

  html {
    /* Prevent font scaling in landscape on iOS */
    -webkit-text-size-adjust: 100%;
    /* Enable smooth scrolling */
    scroll-behavior: smooth;
  }
  
  body { 
    font-family: ${props => props.theme.fonts.body}; 
    background: ${props => props.theme.colors.background}; 
    color: ${props => props.theme.colors.text}; 
    line-height: 1.6;
    transition: background 0.2s ease-in, color 0.2s ease-in;
    /* Prevent horizontal scroll */
    overflow-x: hidden;
    /* Better font rendering */
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  /* Dark theme color fixes - substitute hardcoded colors with theme colors */
  body[data-theme="dark"] {
    /* These CSS variables help fix hardcoded colors in inline styles */
    --text-gray: #CBD5E1;
    --text-muted: #94A3B8;
    --bg-muted: #1E293B;
  }

  /* Replace common hardcoded grays in dark mode */
  body[data-theme="dark"] [style*="color: #666"],
  body[data-theme="dark"] [style*="color:#666"],
  body[data-theme="dark"] [style*="color: #6b7280"],
  body[data-theme="dark"] [style*="color:#6b7280"],
  body[data-theme="dark"] [style*="color: #64748b"],
  body[data-theme="dark"] [style*="color:#64748b"],
  body[data-theme="dark"] [style*="color: #9ca3af"],
  body[data-theme="dark"] [style*="color:#9ca3af"] {
    color: var(--text-gray) !important;
  }

  body[data-theme="dark"] [style*="color: #999"],
  body[data-theme="dark"] [style*="color:#999"] {
    color: var(--text-muted) !important;
  }

  /* Fix background colors */
  body[data-theme="dark"] [style*="background: #f5f5f5"],
  body[data-theme="dark"] [style*="background:#f5f5f5"] {
    background: var(--bg-muted) !important;
  }

  button, input, textarea, select { 
    font-family: inherit; 
    /* Improve touch targets on mobile */
    min-height: 44px;
  }

  a { 
    text-decoration: none; 
    color: inherit; 
  }

  /* Responsive images */
  img {
    max-width: 100%;
    height: auto;
  }

  /* Remove tap highlight on mobile */
  * {
    -webkit-tap-highlight-color: transparent;
  }

  /* Mobile-first responsive breakpoints */
  /* Mobile: 320px - 767px (default) */
  /* Tablet: 768px - 1023px */
  /* Desktop: 1024px+ */
`;

// Export breakpoint constants for use in styled-components
export const breakpoints = {
  mobile: '768px',
  tablet: '1024px',
  desktop: '1440px',
};

// Helper functions for media queries
export const media = {
  mobile: `@media (max-width: ${breakpoints.mobile})`,
  tablet: `@media (min-width: ${breakpoints.mobile}) and (max-width: ${breakpoints.tablet})`,
  desktop: `@media (min-width: ${breakpoints.tablet})`,
  largeDesktop: `@media (min-width: ${breakpoints.desktop})`,
};
