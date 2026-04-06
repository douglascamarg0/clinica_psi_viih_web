/**
 * Mobile Responsiveness Helper Script
 * 
 * This file contains common mobile breakpoint patterns to be applied
 * across all styled-components in the application.
 * 
 * Usage: Import these helpers in your styles.ts files
 */

// Common mobile breakpoints
export const breakpoints = {
    mobile: '768px',
    tablet: '1024px',
    desktop: '1440px',
};

// Media query helpers
export const media = {
    mobile: `@media (max-width: ${breakpoints.mobile})`,
    tablet: `@media (min-width: ${breakpoints.mobile}) and (max-width: ${breakpoints.tablet})`,
    desktop: `@media (min-width: ${breakpoints.tablet})`,
};

// Common mobile styles to apply
export const mobileStyles = {
    // Container padding
    containerPadding: `
    @media (max-width: ${breakpoints.mobile}) {
      padding: 20px 16px;
    }
  `,

    // Grid to single column
    gridSingleColumn: `
    @media (max-width: ${breakpoints.mobile}) {
      grid-template-columns: 1fr;
      gap: 20px;
    }
  `,

    // Reduce title size
    titleMobile: `
    @media (max-width: ${breakpoints.mobile}) {
      font-size: 1.8rem;
    }
  `,

    // Reduce subtitle size
    subtitleMobile: `
    @media (max-width: ${breakpoints.mobile}) {
      font-size: 1.1rem;
    }
  `,

    // Full width on mobile
    fullWidthMobile: `
    @media (max-width: ${breakpoints.mobile}) {
      width: 100%;
      max-width: 100%;
    }
  `,

    // Reduce margin on mobile
    marginMobile: `
    @media (max-width: ${breakpoints.mobile}) {
      margin: 20px auto;
    }
  `,
};

/**
 * Common patterns to apply to existing styled components:
 * 
 * 1. Container: Add padding reduction
 * 2. Grid: Change to single column
 * 3. Title/Heading: Reduce font size
 * 4. Form: Full width with reduced padding
 * 5. Card: Stack vertically
 * 6. Table: Already handled by Table component
 */
