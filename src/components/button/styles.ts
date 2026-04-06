import styled from 'styled-components';

type Variant = 'primary' | 'secondary' | 'accent' | 'outline' | 'danger';

interface ButtonProps {
  $variant?: Variant;
  $fullWidth?: boolean;
}

interface SpinnerWrapperProps {
  $fullPage?: boolean;
  $overlay?: boolean;
}

export const SpinnerWrapper = styled.div<SpinnerWrapperProps>`
  display: flex;
  justify-content: center;
  align-items: center;
  
  ${(props) =>
    props.$fullPage &&
    `
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    z-index: 9999;
  `}

  ${(props) =>
    props.$overlay &&
    `
    background-color: rgba(255, 255, 255, 0.7);
  `}
`;

export const StyledButton = styled.button<ButtonProps>`
  background: ${(props) => {
    switch (props.$variant) {
      case 'secondary': return props.theme.colors.secondary;
      case 'accent': return props.theme.colors.accent;
      case 'outline': return 'transparent';
      case 'danger': return '#e53935';
      default: return props.theme.colors.primary;
    }
  }};
  
  color: ${(props) => {
    switch (props.$variant) {
      case 'accent': return '#333';
      case 'outline': return props.theme.colors.primary;
      default: return 'white';
    }
  }};

  border: ${(props) => props.$variant === 'outline' ? `2px solid ${props.theme.colors.primary}` : 'none'};
  padding: 12px 24px;
  border-radius: ${(props) => props.theme.radius};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  width: ${({ $fullWidth }) => $fullWidth ? '100%' : 'auto'};
  font-size: 1rem;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${(props) => props.theme.shadow};
    filter: brightness(1.1);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;