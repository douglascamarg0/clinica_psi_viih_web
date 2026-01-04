import styled from 'styled-components';
import { theme } from '../../styles/theme';

export const StyledInput = styled.input`
  width: 100%;
  padding: 14px;
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radius};
  font-size: 1rem;
  transition: border 0.3s;

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(167, 199, 231, 0.3);
  }
`;