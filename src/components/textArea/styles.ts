// src/components/Textarea/styles.ts
import styled from 'styled-components';

export const StyledTextarea = styled.textarea<{ $hasError?: boolean }>`
  width: 100%;
  padding: 15px;
  border: 1.5px solid ${props => props.$hasError ? '#e74c3c' : props.theme.colors.border};
  border-radius: ${(props) => props.theme.radius};
  font-size: 1rem;
  height: 140px;
  resize: vertical;
  background: ${(props) => props.theme.colors.input || props.theme.colors.card};
  color: ${(props) => props.theme.colors.text};
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: ${props => props.$hasError ? '#e74c3c' : props.theme.colors.primary};
    box-shadow: 0 0 0 3px ${props => props.$hasError ? 'rgba(231, 76, 60, 0.2)' : `${props.theme.colors.primary}33`};
  }

  &::placeholder {
    color: ${(props) => props.theme.colors.gray};
    opacity: 0.7;
  }
`;