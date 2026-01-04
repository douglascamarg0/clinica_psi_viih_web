import styled from 'styled-components';
import { theme } from '../../styles/theme';

type Variant = 'primary' | 'secondary' | 'accent' | 'outline';

interface ButtonProps {
  variant?: Variant;
  fullWidth?: boolean;
}

const variants = {
  primary: { bg: theme.colors.primary, color: 'white' },
  secondary: { bg: theme.colors.secondary, color: 'white' },
  accent: { bg: theme.colors.accent, color: '#333' },
  outline: { bg: 'transparent', color: theme.colors.primary, border: `2px solid ${theme.colors.primary}` },
};

export const StyledButton = styled.button<ButtonProps>`
  background: ${({ variant = 'primary' }) => variants[variant].bg};
  color: ${({ variant = 'primary' }) => variants[variant].color};
  border: ${({ variant }) => (variant === 'outline' ? variants.outline.border : 'none')};
  padding: 12px 24px;
  border-radius: ${theme.radius};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  width: ${({ fullWidth }) => fullWidth ? '100%' : 'auto'};
  font-size: 1rem;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${theme.shadow};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;