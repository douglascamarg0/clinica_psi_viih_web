import styled from 'styled-components';

export const StyledSelect = styled.select<{ $hasError?: boolean }>`
  width: 100%;
  padding: 12px;
  background-color: ${(props) => props.theme.colors.input || props.theme.colors.card};
  border: 1px solid ${props => props.$hasError ? '#e53935' : props.theme.colors.border};
  border-radius: ${(props) => props.theme.radius};
  font-size: 1rem;
  color: ${(props) => props.theme.colors.text};
  outline: none;
  transition: all 0.2s;
  cursor: pointer;

  &:focus {
    border-color: ${(props) => props.theme.colors.primary};
    box-shadow: 0 0 0 3px ${(props) => props.theme.colors.primary}33;
  }

  option {
    background: ${(props) => props.theme.colors.card};
    color: ${(props) => props.theme.colors.text};
  }
`;
