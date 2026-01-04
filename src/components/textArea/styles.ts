// src/components/Textarea/styles.ts
import styled from 'styled-components';
import { theme } from '../../styles/theme';

export const StyledTextarea = styled.textarea<{ $hasError?: boolean }>`
  width: 100%;
  padding: 15px;
  border: 1.5px solid ${props => props.$hasError ? '#e74c3c' : theme.colors.border};
  border-radius: ${theme.radius};
  font-size: 1rem;
  height: 140px;
  resize: vertical;
  background: white;
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: ${props => props.$hasError ? '#e74c3c' : theme.colors.primary};
    box-shadow: 0 0 0 3px ${props => props.$hasError ? 'rgba(231, 76, 60, 0.2)' : 'rgba(167, 199, 231, 0.3)'};
  }

  &::placeholder {
    color: #aaa;
  }
`;